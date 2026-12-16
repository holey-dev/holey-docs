// Browser stand-ins for the node built-ins that postcss-holey only needs to write a manifest file.
export const mkdirSync = () => {};
export const writeFileSync = () => {};
export const dirname = (p) => p;
export const relative = (_from, to) => to;
export default {};
