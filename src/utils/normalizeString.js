// Utility to normalize Vietnamese strings (ASCII-safe)
export function normalizeString(str = '') {
  return String(str)
    .normalize('NFD')                 // decompose accents
    .replace(/[\u0300-\u036f]/g, '')  // remove diacritics
    .replace(/đ/g, 'd')               // Vietnamese đ
    .replace(/Đ/g, 'D')               // Vietnamese Đ
    .toLowerCase()
    .trim();
}
