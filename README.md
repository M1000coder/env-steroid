# Env Steroid

**Catch the duplicate key and the missing variable before deploy day.**

> Proof: .env validation, duplicate/missing detection, conversion to JSON/YAML/Docker with secrets masked.
> **Try it: open `index.html`, paste your .env, fix what it flags.**

## Problem
Parse and validate .env files, spot duplicates and missing keys, convert formats with secret masking. Developers often paste sensitive input into online tools or juggle cheat sheets.

## Result
A .env parser/validator (duplicates, missing required keys, invalid lines, weak secrets) converting to JSON, YAML, Dockerfile and Compose formats, with optional secret masking.

Everything runs locally in one autonomous `index.html` file — no network, no account, no tracking. Your input stays in your browser (local storage only) and can be exported/imported as JSON.

## Try
1. Open `index.html` in any modern browser (double-click works).
2. Click **Load sample** to see it work instantly.
3. Edit the fields — results update live. Export JSON to keep or share your setup.

Run the logic tests with Node:

```bash
node tests/test.js
```
