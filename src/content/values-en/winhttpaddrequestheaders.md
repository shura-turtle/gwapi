---
title: "WinHttpAddRequestHeaders Values"
api: "WinHttpAddRequestHeaders"
slug_ref: "winhttpaddrequestheaders"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwModifiers — WINHTTP_ADDREQ_FLAG_*

| Name | Hex | Meaning |
|---|---|---|
| `WINHTTP_ADDREQ_FLAG_ADD_IF_NEW` | `0x10000000` | Add only if the header does not exist |
| `WINHTTP_ADDREQ_FLAG_ADD` | `0x20000000` | Add the header |
| `WINHTTP_ADDREQ_FLAG_COALESCE_WITH_COMMA` | `0x40000000` | Coalesce with existing, comma-separated |
| `WINHTTP_ADDREQ_FLAG_COALESCE_WITH_SEMICOLON` | `0x01000000` | Coalesce with existing, semicolon-separated |
| `WINHTTP_ADDREQ_FLAG_COALESCE` | `0x40000000` | Same as COALESCE_WITH_COMMA |
| `WINHTTP_ADDREQ_FLAG_REPLACE` | `0x80000000` | Replace existing (no value deletes it) |
