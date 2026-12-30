---
title: "CryptStringToBinaryW values"
api: "CryptStringToBinaryW"
slug_ref: "cryptstringtobinaryw"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFlags — all CRYPT_STRING_*

| Name | Hex | Meaning |
|---|---|---|
| `CRYPT_STRING_BASE64HEADER` | `0x00000000` | Base64 + header (-----BEGIN-----) |
| `CRYPT_STRING_BASE64` | `0x00000001` | Base64 only |
| `CRYPT_STRING_BINARY` | `0x00000002` | Binary |
| `CRYPT_STRING_BASE64REQUESTHEADER` | `0x00000003` | Base64 request header |
| `CRYPT_STRING_HEX` | `0x00000004` | Hex text |
| `CRYPT_STRING_HEXASCII` | `0x00000005` | Hex + ASCII |
| `CRYPT_STRING_BASE64_ANY` | `0x00000006` | Any Base64 variant |
| `CRYPT_STRING_ANY` | `0x00000007` | Any format |
| `CRYPT_STRING_HEX_ANY` | `0x00000008` | Any Hex variant |
| `CRYPT_STRING_BASE64X509CRLHEADER` | `0x00000009` | Base64 X509 CRL header |
| `CRYPT_STRING_HEXADDR` | `0x0000000A` | Hex + address |
| `CRYPT_STRING_HEXASCIIADDR` | `0x0000000B` | Hex + ASCII + address |
| `CRYPT_STRING_HEXRAW` | `0x0000000C` | Hex raw |
| `CRYPT_STRING_STRICT` | `0x20000000` | Check strictly |
| `CRYPT_STRING_NOCRLF` | `0x40000000` | Do not add CRLF |
| `CRYPT_STRING_NOCR` | `0x80000000` | Do not add CR |
