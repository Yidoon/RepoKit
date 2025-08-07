import React from 'react'
import { Settings as SettingsIcon, X } from 'lucide-react'
import { useI18n } from '../contexts/I18nContext'
import LanguageSelector from './LanguageSelector'
import ThemeSettings from './ThemeSettings'

interface SettingsProps {
  onClose?: () => void
}

const Settings: React.FC<SettingsProps> = ({ onClose }) => {
  const { t } = useI18n()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            {t('common.settings')}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {t('common.settingsDesc')}
          </p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 transition-colors"
            title={t('common.close')}
          >
            <X className="h-5 w-5 text-gray-600 dark:text-gray-300" />
          </button>
        )}
      </div>

      {/* Theme Settings */}
      <ThemeSettings />
      
      {/* Language Settings */}
      <LanguageSelector />
    </div>
  )
}

export default Settings