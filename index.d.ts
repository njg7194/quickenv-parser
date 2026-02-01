export function parse(src: string | Buffer): Record<string, any>;
export function load(filePath?: string): Record<string, any>;
export function config(options?: { path?: string }): { parsed: Record<string, any> };
