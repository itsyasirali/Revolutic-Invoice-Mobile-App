/** Formats while typing: "+92 300 1234567" or "0300 1234567"; other numbers keep their digits */
const formatPhone = (value: string): string => {
  const plus = value.trim().startsWith("+") ? "+" : "";
  const digits = value.replace(/\D/g, "").slice(0, 15);
  if (plus && digits.startsWith("92")) {
    return ["+92", digits.slice(2, 5), digits.slice(5)].filter(Boolean).join(" ");
  }
  if (!plus && digits.startsWith("0")) {
    return [digits.slice(0, 4), digits.slice(4)].filter(Boolean).join(" ");
  }
  return plus + digits;
};

export default formatPhone;
