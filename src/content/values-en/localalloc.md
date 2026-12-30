---
title: "LocalAlloc values"
api: "LocalAlloc"
slug_ref: "localalloc"
---

All the values used on this page are collected here — no need to look anywhere else.

## uFlags — all LMEM_* flags

| Name | Hex | Meaning |
|---|---|---|
| `LMEM_FIXED` | `0x0000` | Fixed memory that does not move |
| `LMEM_MOVEABLE` | `0x0002` | Moveable memory |
| `LMEM_NOCOMPACT` | `0x0010` | Do not compact memory |
| `LMEM_NODISCARD` | `0x0020` | Do not discard |
| `LMEM_ZEROINIT` | `0x0040` | Fill with 0 |
| `LMEM_MODIFY` | `0x0080` | Modify a handle |
| `LMEM_DISCARDABLE` | `0x0F00` | Discardable |
| `LMEM_VALID_FLAGS` | `0x0F72` | Mask of all usable flags |
| `LMEM_INVALID_HANDLE` | `0x8000` | Invalid handle (return value) |
| `LHND` | `0x0042` | LMEM_MOVEABLE \| LMEM_ZEROINIT |
| `LPTR` | `0x0040` | LMEM_FIXED \| LMEM_ZEROINIT |
| `NONZEROLHND` | `0x0002` | LMEM_MOVEABLE only |
| `NONZEROLPTR` | `0x0000` | LMEM_FIXED only |
