export const checkMaxLength = (text, maxLength) => text.length <= maxLength;

export const isPalindrome = (text) => {
  const normalized = text.toLowerCase().replace(/\s/g, '');
  return normalized === normalized.split('').reverse().join('');
};

export const extractNumber = (value) => {
  const digits = String(value).replace(/\D/g, '');
  return digits ? Number(digits) : NaN;
};
