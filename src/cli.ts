#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { add, done, list } from "./pend.js";

const USAGE = 'Uso: pend add "texto" | pend list | pend done <n>';

function file(): string {
  try {
    const root = execFileSync("git", ["rev-parse", "--show-toplevel"], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return join(root, "PENDENCIAS.md");
  } catch {
    throw new Error("Rode dentro de um repositório git.");
  }
}

function read(path: string): string {
  try {
    return readFileSync(path, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return "";
    throw error;
  }
}

function run([command, ...args]: string[]): void {
  const help = (arg?: string) => arg === "--help" || arg === "-h";
  if (help(command) || help(args[0])) {
    console.log(USAGE);
  } else if (command === "add") {
    const path = file();
    writeFileSync(path, add(read(path), args.join(" ")));
  } else if (command === "list" && args.length === 0) {
    const items = list(read(file()));
    if (items.length === 0) console.log("Nada pendente.");
    items.forEach((item, i) => console.log(`${i + 1}. ${item}`));
  } else if (command === "done" && /^[1-9]\d*$/.test(args.join(" "))) {
    const path = file();
    writeFileSync(path, done(read(path), Number(args[0])));
  } else {
    throw new Error(USAGE);
  }
}

try {
  run(process.argv.slice(2));
} catch (error) {
  console.error((error as Error).message);
  process.exitCode = 1;
}
