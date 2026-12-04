import isHex from './isHex';

const pickColor = (value: unknown, fallback: string): string => (isHex(value) ? value : fallback);

export default pickColor;
