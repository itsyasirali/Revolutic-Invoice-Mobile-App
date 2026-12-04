const isHex = (color: unknown): color is string =>
  typeof color === 'string' && color !== '#' && /^#([0-9A-F]{3}){1,2}$/i.test(color);

export default isHex;
