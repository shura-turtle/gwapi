---
name: WinHttpCheckPlatform
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Checks whether WinHTTP is supported on this Windows — a legacy OS check.
why_use: >-
  All modern Windows support it, so it is rarely needed in practice.
related: [WinHttpOpen]
pitfalls:
  - "TRUE does not mean the network works — it only checks platform support."
keywords: [winhttp, platform စစ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpCheckPlatform(void);
```

## Terms

| Term | Explanation |
|---|---|
| `BOOL` | True/false value. `TRUE` (non-zero) = success, `FALSE` (0) = failure |

## Return value

`TRUE` if supported, `FALSE` if not.

## Example

```c
if (!WinHttpCheckPlatform()) { /* no WinHTTP */ }
```
