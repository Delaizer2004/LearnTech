export const getLocalized = (data: any, lang: 'ua' | 'en', field: string) => {
  if (!data) return '';
  
  if (lang === 'en') {
    const enValue = data[`${field}En`];
    if (enValue) return enValue;
  }
  
  return data[field];
};