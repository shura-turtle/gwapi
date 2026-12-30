---
title: "NtSetContextThread values"
api: "NtSetContextThread"
slug_ref: "ntsetcontextthread"
---

All the values used on this page are collected here — no need to look anywhere else.

## CONTEXT.ContextFlags — all CONTEXT_* values

| Name | Hex | Meaning |
|---|---|---|
| `CONTEXT_AMD64` | `0x00100000` | 64-bit AMD64 context (base) |
| `CONTEXT_CONTROL` | `0x00100001` | Control registers such as RIP/RSP/segment/flags |
| `CONTEXT_INTEGER` | `0x00100002` | Integer registers such as RAX/RBX/RCX |
| `CONTEXT_SEGMENTS` | `0x00100004` | Segment registers |
| `CONTEXT_FLOATING_POINT` | `0x00100008` | Floating point / XMM registers |
| `CONTEXT_DEBUG_REGISTERS` | `0x00100010` | Debug register Dr0-Dr7 (hardware breakpoint) |
| `CONTEXT_FULL` | `0x0010000F` | CONTROL \| INTEGER \| FLOATING_POINT |
| `CONTEXT_ALL` | `0x0010001F` | All (FULL + SEGMENTS + DEBUG) |
| `CONTEXT_XSTATE` | `0x00100040` | XSAVE extended state |
| `CONTEXT_i386` | `0x00010000` | 32-bit x86 context (base) |
| `CONTEXT_CONTROL (x86)` | `0x00010001` | Control registers such as EIP/ESP |
| `CONTEXT_INTEGER (x86)` | `0x00010002` | Integer registers such as EAX/EBX |
| `CONTEXT_SEGMENTS (x86)` | `0x00010004` | Segment register |
| `CONTEXT_FLOATING_POINT (x86)` | `0x00010008` | Floating point register |
| `CONTEXT_DEBUG_REGISTERS (x86)` | `0x00010010` | Debug register |
| `CONTEXT_EXTENDED_REGISTERS (x86)` | `0x00010020` | Extended register (MMX/SSE) |
| `CONTEXT_FULL (x86)` | `0x00010007` | CONTROL \| INTEGER \| SEGMENTS |
| `CONTEXT_ALL (x86)` | `0x0001003F` | All |

Request only the part you need. For example, for just RIP/RSP use `CONTEXT_CONTROL`.
