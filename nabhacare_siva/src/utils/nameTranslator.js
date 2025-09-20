/**
 * Name Translation Utility
 * Translates user names based on the current language
 */

export const translateName = (name, t) => {
  if (!name) return t('common.user');
  
  // Try to get the translated name from the names section
  const translatedName = t(`names.${name}`, { defaultValue: name });
  
  // If the translation key doesn't exist, return the original name
  return translatedName;
};

export const getTranslatedName = (name, language, translations) => {
  if (!name) return translations[language]?.common?.user || 'User';
  
  // Get the translated name from the specific language
  const languageTranslations = translations[language];
  if (languageTranslations?.names?.[name]) {
    return languageTranslations.names[name];
  }
  
  // If no translation exists, return the original name
  return name;
};

