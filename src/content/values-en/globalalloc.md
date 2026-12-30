---
title: "GlobalAlloc values"
api: "GlobalAlloc"
slug_ref: "globalalloc"
---

All the values used on this page are collected here — no need to look anywhere else.

## uFlags — all GMEM_* flags

| Name | Hex | Meaning |
|---|---|---|
| `GMEM_FIXED` | `0x0000` | Fixed memory that does not move |
| `GMEM_MOVEABLE` | `0x0002` | Moveable memory (returns a handle) |
| `GMEM_NOCOMPACT` | `0x0010` | Do not compact memory |
| `GMEM_NODISCARD` | `0x0020` | Do not discard |
| `GMEM_ZEROINIT` | `0x0040` | Fill with 0 |
| `GMEM_MODIFY` | `0x0080` | Modify a handle (GlobalReAlloc) |
| `GMEM_DISCARDABLE` | `0x0100` | Discardable |
| `GMEM_NOT_BANKED` | `0x1000` | Not banked |
| `GMEM_SHARE / GMEM_DDESHARE` | `0x2000` | Shareable (DDE/clipboard) |
| `GMEM_NOTIFY` | `0x4000` | Notify when discarded |
| `GMEM_LOWER` | `0x1000` | Same as GMEM_NOT_BANKED |
| `GHND` | `0x0042` | GMEM_MOVEABLE \| GMEM_ZEROINIT |
| `GPTR` | `0x0040` | GMEM_FIXED \| GMEM_ZEROINIT |
