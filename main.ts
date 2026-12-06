// Micro-loader: the solver lives Brotli-compressed in p.br next to this file;
// decompress it and run it. The solver is a self-contained function
// (fs, path, inputDir, outputDir) => { ... } that answers every cube in the
// set, budgeting its search by node counts only -- never the clock -- so two
// runs write identical bytes. Nothing here reads the clock or the
// environment for variation: the input/output directories come from the
// documented MAKEFUN_* variables, and p.br is read relative to this file.
import * as fs from 'node:fs';
import * as path from 'node:path';
import { brotliDecompressSync } from 'node:zlib';

const src = brotliDecompressSync(fs.readFileSync(new URL('./p.br', import.meta.url))).toString('utf8');
const run = eval(src);
run(fs, path, process.env.MAKEFUN_INPUT_DIR ?? '/input', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
