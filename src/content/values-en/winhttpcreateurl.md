---
title: "WinHttpCreateUrl Values"
api: "WinHttpCreateUrl"
slug_ref: "winhttpcreateurl"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFlags — ICU_*

| Name | Hex | Meaning |
|---|---|---|
| `ICU_ESCAPE` | `0x80000000` | Escape the URL |
| `ICU_NO_ENCODE` | `0x20000000` | Do not encode |
| `ICU_DECODE` | `0x10000000` | Decode %XX |
| `ICU_NO_META` | `0x08000000` | Do not convert meta characters |
| `ICU_ENCODE_SPACES_ONLY` | `0x04000000` | Encode spaces only |
| `ICU_BROWSER_MODE` | `0x02000000` | Browser mode |
| `ICU_ENCODE_PERCENT` | `0x00001000` | Encode % |
| `ICU_ESCAPE_AUTHORITY` | `0x00002000` | Escape the authority part |
| `ICU_REJECT_USERPWD` | `0x00004000` | Reject user:password in the URL |
