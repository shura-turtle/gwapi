---
title: "GetFullPathNameW Values"
api: "GetFullPathNameW"
slug_ref: "getfullpathnamew"
---

All the values used on this page are collected here — no need to look elsewhere.

## Return value — returned length

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Failure — check GetLastError() |
| `buffer ထက် ကြီးတဲ့ တန်ဖိုး` | `—` | Buffer too small — call again with that size |
| `MAX_PATH` | `260` | Usual path-length limit, in characters |
