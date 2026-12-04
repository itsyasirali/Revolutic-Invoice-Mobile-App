import num from './num';

const fixed = (value: unknown): string => num(value).toFixed(2);

export default fixed;
