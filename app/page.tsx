'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import UploadBox from '@/components/UploadBox'
import SettingsPanel, { ToneStyle, OutputLength } from '@/components/SettingsPanel'
import ProcessingState from '@/components/ProcessingState'
import ResultPlayer from '@/components/ResultPlayer'

type AppState = 'idle' | 'processing' | 'completed' | 'error'

export default function Home() {
  const [file, setFile] = useState<File | null>(null)
  const [toneStyle, setToneStyle] = useState<ToneStyle>('Neutral')
  const [outputLength, setOutputLength] = useState<OutputLength>('Original')
  const [keepOriginalVoice, setKeepOriginalVoice] = useState(false)
  const [appState, setAppState] = useState<AppState>('idle')
  const [jobId, setJobId] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState<'STT' | 'Rewrite' | 'VoiceGen' | 'Finalizing'>('STT')
  const [resultUrl, setResultUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handlePolish = async () => {
    if (!file) return

    setAppState('processing')
    setProgress(0)
    setError(null)
    setCurrentStep('STT')

    try {
      // Upload and start processing
      const formData = new FormData()
      formData.append('file', file)
      formData.append('toneStyle', toneStyle)
      formData.append('outputLength', outputLength)
      formData.append('keepOriginalVoice', String(keepOriginalVoice))

      const response = await fetch('/api/polish', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Failed to start processing')
      }

      const data = await response.json()
      setJobId(data.job_id)

      // Poll for status
      pollStatus(data.job_id)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
      setAppState('error')
    }
  }

  const pollStatus = async (id: string) => {
    const interval = setInterval(async () => {
      try {
        const response = await fetch(`/api/polish?jobId=${id}`)
        const status = await response.json()

        setProgress(status.progress || 0)

        // Update current step based on progress
        if (status.progress < 25) {
          setCurrentStep('STT')
        } else if (status.progress < 50) {
          setCurrentStep('Rewrite')
        } else if (status.progress < 75) {
          setCurrentStep('VoiceGen')
        } else {
          setCurrentStep('Finalizing')
        }

        if (status.status === 'done') {
          clearInterval(interval)
          setAppState('completed')
          // Fetch the result
          const resultResponse = await fetch(`http://127.0.0.1:8000/result?job_id=${id}`)
          if (resultResponse.ok) {
            const blob = await resultResponse.blob()
            const url = URL.createObjectURL(blob)
            setResultUrl(url)
          }
        } else if (status.status === 'error') {
          clearInterval(interval)
          setError(status.error || 'Processing failed')
          setAppState('error')
        }
      } catch (err) {
        clearInterval(interval)
        setError(err instanceof Error ? err.message : 'Failed to check status')
        setAppState('error')
      }
    }, 1000) // Poll every second
  }

  const handleRerun = () => {
    setAppState('idle')
    setResultUrl(null)
    setJobId(null)
    setProgress(0)
    setError(null)
    if (resultUrl) {
      URL.revokeObjectURL(resultUrl)
      setResultUrl(null)
    }
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {appState === 'idle' && (
          <div className="space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                Polish Your Audio
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Upload your audio and let AI clean it up
              </p>
            </div>

            <UploadBox onFileSelect={setFile} selectedFile={file} />

            <SettingsPanel
              toneStyle={toneStyle}
              outputLength={outputLength}
              keepOriginalVoice={keepOriginalVoice}
              onToneChange={setToneStyle}
              onLengthChange={setOutputLength}
              onVoiceToggle={setKeepOriginalVoice}
            />

            <button
              onClick={handlePolish}
              disabled={!file}
              className={`
                w-full px-6 py-4 rounded-lg font-semibold text-lg
                transition-all duration-200
                ${
                  file
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                }
              `}
            >
              Polish My Audio
            </button>
          </div>
        )}

        {appState === 'processing' && (
          <ProcessingState currentStep={currentStep} progress={progress} />
        )}

        {appState === 'completed' && resultUrl && (
          <ResultPlayer
            audioUrl={resultUrl}
            fileName={`polished-${file?.name || 'audio'}`}
            onRerun={handleRerun}
          />
        )}

        {appState === 'error' && (
          <div className="text-center space-y-4 py-12">
            <div className="text-red-500 text-xl">⚠️</div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
              Something went wrong
            </h3>
            <p className="text-gray-600 dark:text-gray-400">{error}</p>
            <button
              onClick={handleRerun}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              Try Again
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

