import React from 'react'
import { Languages } from 'lucide-react'
import { useI18n, Language } from '../contexts/I18nContext'

const LanguageSelector: React.FC = () => {
  const { language, setLanguage, t } = useI18n()

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage)
  }

  return (
    <div className="card">
      <div className="flex items-center gap-3 mb-4">
        <Languages className="h-5 w-5 text-gray-600 dark:text-gray-400" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
          {t('language.switchLanguage')}
        </h3>
      </div>
      
      <div className="space-y-3">
        <div className="flex flex-col gap-2">
          <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <input
              type="radio"
              name="language"
              value="zh"
              checked={language === 'zh'}
              onChange={() => handleLanguageChange('zh')}
              className="text-primary-600 focus:ring-primary-500"
            />
            <span className="text-gray-900 dark:text-white font-medium">
              {t('language.chinese')}
            </span>
          </label>
          
          <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <input
              type="radio"
              name="language"
              value="en"
              checked={language === 'en'}
              onChange={() => handleLanguageChange('en')}
              className="text-primary-600 focus:ring-primary-500"
            />
            <span className="text-gray-900 dark:text-white font-medium">
              {t('language.english')}
            </span>
          </label>
        </div>
      </div>
    </div>
  )
}

export default LanguageSelector