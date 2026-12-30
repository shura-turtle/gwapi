---
title: "NtSetContextThread တန်ဖိုးများ"
api: "NtSetContextThread"
slug_ref: "ntsetcontextthread"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## CONTEXT.ContextFlags — CONTEXT_* အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `CONTEXT_AMD64` | `0x00100000` | 64-bit AMD64 context (အခြေခံ) |
| `CONTEXT_CONTROL` | `0x00100001` | RIP/RSP/segment/flags စတဲ့ control register တွေ |
| `CONTEXT_INTEGER` | `0x00100002` | RAX/RBX/RCX စတဲ့ integer register တွေ |
| `CONTEXT_SEGMENTS` | `0x00100004` | Segment register တွေ |
| `CONTEXT_FLOATING_POINT` | `0x00100008` | Floating point / XMM register တွေ |
| `CONTEXT_DEBUG_REGISTERS` | `0x00100010` | Debug register Dr0-Dr7 (hardware breakpoint) |
| `CONTEXT_FULL` | `0x0010000F` | CONTROL \| INTEGER \| FLOATING_POINT |
| `CONTEXT_ALL` | `0x0010001F` | အကုန် (FULL + SEGMENTS + DEBUG) |
| `CONTEXT_XSTATE` | `0x00100040` | XSAVE extended state |
| `CONTEXT_i386` | `0x00010000` | 32-bit x86 context (အခြေခံ) |
| `CONTEXT_CONTROL (x86)` | `0x00010001` | EIP/ESP စတဲ့ control register |
| `CONTEXT_INTEGER (x86)` | `0x00010002` | EAX/EBX စတဲ့ integer register |
| `CONTEXT_SEGMENTS (x86)` | `0x00010004` | Segment register |
| `CONTEXT_FLOATING_POINT (x86)` | `0x00010008` | Floating point register |
| `CONTEXT_DEBUG_REGISTERS (x86)` | `0x00010010` | Debug register |
| `CONTEXT_EXTENDED_REGISTERS (x86)` | `0x00010020` | Extended register (MMX/SSE) |
| `CONTEXT_FULL (x86)` | `0x00010007` | CONTROL \| INTEGER \| SEGMENTS |
| `CONTEXT_ALL (x86)` | `0x0001003F` | အကုန် |

လိုတဲ့ အပိုင်းကိုပဲ တောင်းရတယ်။ ဥပမာ RIP/RSP ပဲဆို `CONTEXT_CONTROL`။
