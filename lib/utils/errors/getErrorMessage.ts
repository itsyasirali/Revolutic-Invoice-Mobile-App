type ApiErrorLike = { response?: { data?: { message?: unknown } }; message?: unknown };

/** Message from an API error response, else the given fallback */
const getErrorMessage = (err: unknown, fallback: string) => {
  const apiMessage = (err as ApiErrorLike | null)?.response?.data?.message;
  return typeof apiMessage === 'string' && apiMessage ? apiMessage : fallback;
};

export default getErrorMessage;
