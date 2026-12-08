import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { add, done, list } from "./pend.js";

test("US-01: add appends and keeps what was there", () => {
  assert.equal(add("", "a"), "- [ ] a\n");
  assert.equal(add("# Título", " b\nc "), "# Título\n- [ ] b c\n");
  assert.equal(add("x\r\n", "a"), "x\r\n- [ ] a\r\n");
  assert.throws(() => add("", "  "));
});

test("US-02: list shows only open items", () => {
  assert.deepEqual(list("# T\r\n- [x] a\r\n- [ ] b\r\n"), ["b"]);
  assert.deepEqual(list(""), []);
});

test("US-03: done changes only the chosen line", () => {
  const content = "# T\r\n- [x] a\r\n- [ ] b\r\n\r\ntexto\r\n- [ ] c";
  assert.equal(done(content, 2), content.replace("- [ ] c", "- [x] c"));
  for (const n of [0, 3, 1.5, NaN]) assert.throws(() => done(content, n));
});

test("journey: add, list, done in a temporary repo", (t) => {
  const repo = mkdtempSync(join(tmpdir(), "pend-"));
  t.after(() => rmSync(repo, { recursive: true, force: true }));
  const cli = fileURLToPath(new URL("./cli.js", import.meta.url));
  const at = (dir: string, args: string[]) =>
    spawnSync(process.execPath, [cli, ...args], {
      cwd: join(repo, dir),
      encoding: "utf8",
      env: { ...process.env, GIT_CEILING_DIRECTORIES: tmpdir() },
    });
  const pend = Object.assign((...args: string[]) => at(".", args), {
    in: (dir: string, ...args: string[]) => at(dir, args),
  });

  assert.equal(pend("list").status, 1);
  execFileSync("git", ["init", "-q"], { cwd: repo });
  assert.equal(pend("list").stdout, "Nada pendente.\n");
  assert.equal(pend("add", "primeira").status, 0);
  assert.equal(pend("list").stdout, "1. primeira\n");
  assert.equal(pend("done", "9").status, 1);
  assert.equal(pend("add", "--help").status, 0);
  for (const n of ["0x1", "1e0", "abc", ""]) {
    assert.match(pend("done", n).stderr, /^Uso:/);
  }
  mkdirSync(join(repo, "sub"));
  assert.equal(pend.in("sub", "list").stdout, "1. primeira\n");
  assert.equal(pend("done", "1").status, 0);
  assert.equal(
    readFileSync(join(repo, "PENDENCIAS.md"), "utf8"),
    "- [x] primeira\n",
  );
});
