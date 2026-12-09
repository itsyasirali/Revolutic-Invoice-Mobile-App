/** HTTP status of an API error response, if there was one */
const getErrorStatus = (err: unknown) => (err as { response?: { status?: number } } | null)?.response?.status;

export default getErrorStatus;
