const PHONE_MAX_DIGITS = 15; // same limit as the API

/** Keeps digits, '+', spaces and dashes, and stops at the maximum number of digits, as the user types */
const sanitizePhoneInput = (value: string): string => {
  let digits = 0;
  return value
    .replace(/[^0-9+\s-]/g, '')
    .split('')
    .filter((char) => !/[0-9]/.test(char) || ++digits <= PHONE_MAX_DIGITS)
    .join('')
    .slice(0, PHONE_MAX_DIGITS + 5);
};

export default sanitizePhoneInput;
