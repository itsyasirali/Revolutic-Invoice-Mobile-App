/** Id of a reference that may be populated as an object or kept as a plain id */
const refId = (ref: unknown): string | number | undefined => {
  if (ref && typeof ref === 'object') return (ref as { id?: string | number }).id;
  if (typeof ref === 'string' || typeof ref === 'number') return ref;
  return undefined;
};

export default refId;
