'use client'

type ProcessingStep = 'STT' | 'Rewrite' | 'VoiceGen' | 'Finalizing'

interface ProcessingStateProps {
  currentStep: ProcessingStep
  progress: number
}

const steps: { key: ProcessingStep; label: string }[] = [
  { key: 'STT', label: 'Transcribing audio...' },
  { key: 'Rewrite', label: 'Rewriting script...' },
  { key: 'VoiceGen', label: 'Generating voice...' },
  { key: 'Finalizing', label: 'Finalizing...' },
]

export default function ProcessingState({ currentStep, progress }: ProcessingStateProps) {
  const currentStepIndex = steps.findIndex(s => s.key === currentStep)

  return (
    <div className="w-full space-y-8 py-12">
      {/* Animated Loader */}
      <div className="flex justify-center">
        <div className="relative w-16 h-16">
          <div className="absolute inset-0 border-4 border-blue-200 dark:border-blue-800 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-blue-600 dark:border-blue-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>

      {/* Status Text */}
      <div className="text-center">
        <p className="text-xl font-medium text-gray-900 dark:text-white mb-2">
          Cleaning your narration…
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {progress}% complete
        </p>
      </div>

      {/* Step Indicators */}
      <div className="space-y-4">
        {steps.map((step, index) => {
          const isCompleted = index < currentStepIndex
          const isCurrent = index === currentStepIndex
          const isPending = index > currentStepIndex

          return (
            <div key={step.key} className="flex items-center space-x-4">
              {/* Step Circle */}
              <div className="flex-shrink-0">
                {isCompleted ? (
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                ) : isCurrent ? (
                  <div className="w-8 h-8 rounded-full bg-blue-600 dark:bg-blue-500 flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-white animate-pulse"></div>
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-600"></div>
                )}
              </div>

              {/* Step Label */}
              <div className="flex-1">
                <p className={`text-sm ${
                  isCurrent 
                    ? 'text-blue-600 dark:text-blue-400 font-medium' 
                    : isCompleted
                    ? 'text-gray-700 dark:text-gray-300'
                    : 'text-gray-400 dark:text-gray-500'
                }`}>
                  {step.label}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

