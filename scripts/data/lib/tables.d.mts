type Row = Record<string, string>;
export function readFileSync(path: string, encoding: 'utf8'): string;
export function writeFileSync(path: string, text: string): void;
export function existsSync(path: string): boolean;
export function readdirSync(path: string): string[];
export function readFile(path: string, encoding: 'utf8'): Promise<string>;
export function readFile(path: string): Promise<Uint8Array>;
export function writeFile(path: string, content: string | Uint8Array): Promise<void>;
export function readdir(path: string): Promise<string[]>;
export function readTable(path: string, wanted?: (line: string) => boolean): Row[];
export function writeTable(path: string, header: readonly string[], rows: readonly Row[]): void;
/** Puts everything that was written into model/. The last line of a script. */
export function save(): Promise<void>;
