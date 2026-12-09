/** The error's own message, else the given fallback */
const getErrorText = (err: unknown, fallback: string) => {
  const message = (err as { message?: unknown } | null)?.message;
  return typeof message === 'string' && message ? message : fallback;
};

export default getErrorText;
