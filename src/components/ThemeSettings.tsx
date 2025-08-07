import React from 'react'
import { Sun, Moon, Monitor } from 'lucide-react'
import { useTheme } from '../contexts/ThemeContext'
import { useI18n } from '../contexts/I18nContext'

const ThemeSettings: React.FC = () => {
  const { theme, setTheme, isDark } = useTheme()
  const { t } = useI18n()

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-4">
        {isDark ? (
          <Moon className="h-5 w-5 text-gray-600 dark:text-gray-400" />
        ) : (
          <Sun className="h-5 w-5 text-gray-600 dark:text-gray-400" />
        )}
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
          {t('theme.title')}
        </h3>
      </div>
      
      <div className="space-y-3">
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <input
              type="radio"
              name="theme"
              value="light"
              checked={theme === 'light'}
              onChange={() => setTheme('light')}
              className="text-primary-600 focus:ring-primary-500"
            />
            <Sun className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            <span className="text-gray-900 dark:text-white font-medium">
              {t('theme.light')}
            </span>
          </label>
          
          <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <input
              type="radio"
              name="theme"
              value="dark"
              checked={theme === 'dark'}
              onChange={() => setTheme('dark')}
              className="text-primary-600 focus:ring-primary-500"
            />
            <Moon className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            <span className="text-gray-900 dark:text-white font-medium">
              {t('theme.dark')}
            </span>
          </label>
          
          <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <input
              type="radio"
              name="theme"
              value="system"
              checked={theme === 'system'}
              onChange={() => setTheme('system')}
              className="text-primary-600 focus:ring-primary-500"
            />
            <Monitor className="h-4 w-4 text-gray-500 dark:text-gray-400" />
            <span className="text-gray-900 dark:text-white font-medium">
              {t('theme.system')}
            </span>
          </label>
        </div>
      </div>
    </div>
  )
}

export default ThemeSettings