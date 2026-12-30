---
title: "FormatMessageW values"
api: "FormatMessageW"
slug_ref: "formatmessagew"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFlags — all FORMAT_MESSAGE_* flags

| Name | Hex | Meaning |
|---|---|---|
| `FORMAT_MESSAGE_ALLOCATE_BUFFER` | `0x00000100` | Windows allocates the buffer (must be freed with LocalFree) |
| `FORMAT_MESSAGE_IGNORE_INSERTS` | `0x00000200` | Do not fill in %1 %2 |
| `FORMAT_MESSAGE_FROM_STRING` | `0x00000400` | Format from a string |
| `FORMAT_MESSAGE_FROM_HMODULE` | `0x00000800` | Take it from the message table in a DLL/module |
| `FORMAT_MESSAGE_FROM_SYSTEM` | `0x00001000` | Get the system error text (most commonly used) |
| `FORMAT_MESSAGE_ARGUMENT_ARRAY` | `0x00002000` | Arguments are given as an array |
| `FORMAT_MESSAGE_MAX_WIDTH_MASK` | `0x000000FF` | Line width mask (0 = no limit) |
