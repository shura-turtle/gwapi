---
title: "GetCurrentDirectoryW Values"
api: "GetCurrentDirectoryW"
slug_ref: "getcurrentdirectoryw"
---

All the values used on this page are collected here — no need to look elsewhere.

## Return value — returned length

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Failure — check GetLastError() |
| `MAX_PATH` | `260` | Usual buffer size |
| `buffer ထက် ကြီးတဲ့ တန်ဖိုး` | `—` | Required size — call again with it |
