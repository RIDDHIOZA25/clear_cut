'use client'

export type ToneStyle = 'Neutral' | 'Confident' | 'Energetic' | 'Calm'
export type OutputLength = 'Original' | '30s' | '60s' | '90s'

interface SettingsPanelProps {
  toneStyle: ToneStyle
  outputLength: OutputLength
  keepOriginalVoice: boolean
  onToneChange: (tone: ToneStyle) => void
  onLengthChange: (length: OutputLength) => void
  onVoiceToggle: (keep: boolean) => void
}

export default function SettingsPanel({
  toneStyle,
  outputLength,
  keepOriginalVoice,
  onToneChange,
  onLengthChange,
  onVoiceToggle,
}: SettingsPanelProps) {
  return (
    <div className="w-full space-y-6 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        Settings
      </h3>
      
      <div className="space-y-4">
        {/* Tone Style */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Tone Style
          </label>
          <select
            value={toneStyle}
            onChange={(e) => onToneChange(e.target.value as ToneStyle)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Neutral">Neutral</option>
            <option value="Confident">Confident</option>
            <option value="Energetic">Energetic</option>
            <option value="Calm">Calm</option>
          </select>
        </div>

        {/* Output Length */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Output Length
          </label>
          <select
            value={outputLength}
            onChange={(e) => onLengthChange(e.target.value as OutputLength)}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="Original">Original</option>
            <option value="30s">30s</option>
            <option value="60s">60s</option>
            <option value="90s">90s</option>
          </select>
        </div>

        {/* Voice Clone Toggle */}
        <div className="flex items-center justify-between pt-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Keep my original voice
            </label>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Clone your voice for the output
            </p>
          </div>
          <button
            type="button"
            onClick={() => onVoiceToggle(!keepOriginalVoice)}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full transition-colors
              ${keepOriginalVoice 
                ? 'bg-blue-600' 
                : 'bg-gray-300 dark:bg-gray-600'
              }
            `}
          >
            <span
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                ${keepOriginalVoice ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        </div>
      </div>
    </div>
  )
}

