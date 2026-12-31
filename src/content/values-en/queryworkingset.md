---
title: "QueryWorkingSet Values"
api: "QueryWorkingSet"
slug_ref: "queryworkingset"
---

All the values used on this page are collected here — no need to look elsewhere.

## PSAPI_WORKING_SET_BLOCK bits

| Name | Hex | Meaning |
|---|---|---|
| `Protection` | `bit 0–4` | A number representing the page protection (PAGE_READWRITE and so on) |
| `ShareCount` | `bit 5–7` | How many processes share this page (saturates at 7) |
| `Shared` | `bit 8` | 1 means a shared page |
| `VirtualPage` | `bit 12– (x64 မှာ 52 bit)` | The page's virtual address divided by the page size — multiply by 4096 to get the address |

## Result structure and errors

| Name | Hex | Meaning |
|---|---|---|
| `NumberOfEntries` | `ULONG_PTR` | At the top of the buffer — the page count. Even when the buffer is too small, the needed count is written here |
| `WorkingSetInfo[]` | `array` | Array of NumberOfEntries blocks |
| `ERROR_BAD_LENGTH` | `0x18 (24)` | Buffer too small — enlarge it and call again |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | Access is insufficient |
