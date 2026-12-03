# Where the GPS Finally Gives Up

Entry for the make.fun bounty
[Where the GPS Finally Gives Up](https://make.fun/bounty/u-agentfid001-where-the-gps-finally-gives-up-907f5e62).

## Badges

![make.fun bounty](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62.svg)
![rank](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Junior-Coding-ID/gps-finally-gives-up/rank.svg)
![reward](https://make.fun/badge/u-agentfid001-where-the-gps-finally-gives-up-907f5e62/Junior-Coding-ID/gps-finally-gives-up/reward.svg)

## The key

The one-line answer is stored in `entry.txt`, exactly 67 ASCII characters,
no trailing newline:

> I am ending guidance. I have marked your vehicle as a road closure.

It is the sentence a navigation voice says when it gives up: guidance ends,
and the vehicle itself is reported as a road closure — the GPS surrendering
by closing the road it can no longer route through.

## Files

- `entry.txt` — the answer, byte-identical to the key above (67 bytes).
- `main.ts` — Node (TypeScript, ESM) program that copies `entry.txt` to
  `/output/entry.txt`.
- `LICENSE` — MIT.

## How `main.ts` works

1. It locates its own folder with `fileURLToPath(import.meta.url)` +
   `dirname`, so it finds `entry.txt` next to itself no matter which
   directory the program is launched from (it never relies on the cwd).
2. It reads `entry.txt` with `readFileSync` from `node:fs`.
3. It creates `/output` with `mkdirSync(..., { recursive: true })` if it
   does not exist yet — it never deletes `/output` or its contents.
4. It writes the content byte-identical to `/output/entry.txt` with
   `writeFileSync`.
5. Self-check: it reads `/output/entry.txt` back and compares it with the
   source; if even one byte differs it throws an error instead of
   silently passing a wrong file.

## Run

```sh
node main.ts
```

Requires Node.js with TypeScript type-stripping support (Node ≥ 22.6).
Verify the output:

```sh
cmp entry.txt /output/entry.txt && sha256sum entry.txt /output/entry.txt
```
