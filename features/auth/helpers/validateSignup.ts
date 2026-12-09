interface SignupFields {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

/** First problem with the signup fields as an alert title and message, or null when valid */
const validateSignup = ({ name, email, password, confirmPassword }: SignupFields) => {
  if (!name.trim() || !email.trim() || !password || !confirmPassword) return ['Error', 'Please fill all fields.'];
  if (password !== confirmPassword) return ['Error', 'Passwords do not match.'];
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return ['Invalid email', 'Please enter a valid email address'];
  // Same rule as the server, so the user gets feedback without a round trip.
  if (password.length < 8) return ['Weak password', 'Password must be at least 8 characters long.'];
  if (!/[A-Za-z]/.test(password)) return ['Weak password', 'Password must contain at least one letter.'];
  if (!/[0-9]/.test(password)) return ['Weak password', 'Password must contain at least one number.'];
  return null;
};

export default validateSignup;
