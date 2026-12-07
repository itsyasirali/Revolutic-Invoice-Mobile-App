/** Keeps digits and one decimal point with up to two decimals, as the user types */
const sanitizeAmount = (value: string): string => {
  const [whole, ...rest] = value.replace(/[^0-9.]/g, "").split(".");
  const integer = whole.slice(0, 8); // the price column holds up to 8 digits before the point
  return rest.length ? `${integer}.${rest.join("").slice(0, 2)}` : integer;
};

export default sanitizeAmount;
