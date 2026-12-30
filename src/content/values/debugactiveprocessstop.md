---
title: "DebugActiveProcessStop တန်ဖိုးများ"
api: "DebugActiveProcessStop"
slug_ref: "debugactiveprocessstop"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## DEBUG_EVENT.dwDebugEventCode — အဖြစ်အပျက် အမျိုးအစား အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `EXCEPTION_DEBUG_EVENT` | `0x1 (1)` | Exception ဖြစ်ပြီ |
| `CREATE_THREAD_DEBUG_EVENT` | `0x2 (2)` | Thread အသစ် |
| `CREATE_PROCESS_DEBUG_EVENT` | `0x3 (3)` | Process အသစ် |
| `EXIT_THREAD_DEBUG_EVENT` | `0x4 (4)` | Thread ပြီးပြီ |
| `EXIT_PROCESS_DEBUG_EVENT` | `0x5 (5)` | Process ပြီးပြီ |
| `LOAD_DLL_DEBUG_EVENT` | `0x6 (6)` | DLL load လုပ်ပြီ |
| `UNLOAD_DLL_DEBUG_EVENT` | `0x7 (7)` | DLL unload လုပ်ပြီ |
| `OUTPUT_DEBUG_STRING_EVENT` | `0x8 (8)` | OutputDebugString စာသား |
| `RIP_EVENT` | `0x9 (9)` | RIP (system debug) အဖြစ်အပျက် |

## ContinueDebugEvent dwContinueStatus

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `DBG_CONTINUE` | `0x00010002` | Exception ကို ကိုင်တွယ်ပြီးပြီ၊ ဆက်သွား |
| `DBG_EXCEPTION_NOT_HANDLED` | `0x80010001` | မကိုင်တွယ်ဘူး — program ရဲ့ handler ဆီ ပို့ |
| `DBG_REPLY_LATER` | `0x40010001` | နောက်မှ ပြန်ဖြေမယ် |
| `DBG_TERMINATE_PROCESS` | `0x40010004` | Process ရပ်ပစ် |
| `DBG_TERMINATE_THREAD` | `0x40010003` | Thread ရပ်ပစ် |
| `DBG_CONTROL_C` | `0x40010005` | Ctrl+C |
| `DBG_CONTROL_BREAK` | `0x40010008` | Ctrl+Break |
| `DBG_COMMAND_EXCEPTION` | `0x40010009` | Command exception |

## EXCEPTION_RECORD.ExceptionCode အဓိကများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `EXCEPTION_ACCESS_VIOLATION` | `0xC0000005` | Memory ထိခွင့်မရှိတဲ့နေရာ ထိတယ် |
| `EXCEPTION_DATATYPE_MISALIGNMENT` | `0x80000002` | Alignment မမှန်ဘူး |
| `EXCEPTION_BREAKPOINT` | `0x80000003` | Breakpoint (int3) |
| `EXCEPTION_SINGLE_STEP` | `0x80000004` | Single step / hardware breakpoint |
| `EXCEPTION_ARRAY_BOUNDS_EXCEEDED` | `0xC000008C` | Array ကျော်သွားပြီ |
| `EXCEPTION_FLT_DENORMAL_OPERAND` | `0xC000008D` | Float denormal |
| `EXCEPTION_FLT_DIVIDE_BY_ZERO` | `0xC000008E` | Float ကို 0 နဲ့ စားတယ် |
| `EXCEPTION_FLT_INEXACT_RESULT` | `0xC000008F` | Float အဖြေ အတိအကျ မရ |
| `EXCEPTION_FLT_INVALID_OPERATION` | `0xC0000090` | Float မမှန်တဲ့ လုပ်ဆောင်ချက် |
| `EXCEPTION_FLT_OVERFLOW` | `0xC0000091` | Float overflow |
| `EXCEPTION_FLT_STACK_CHECK` | `0xC0000092` | Float stack စစ် |
| `EXCEPTION_FLT_UNDERFLOW` | `0xC0000093` | Float underflow |
| `EXCEPTION_INT_DIVIDE_BY_ZERO` | `0xC0000094` | Integer ကို 0 နဲ့ စားတယ် |
| `EXCEPTION_INT_OVERFLOW` | `0xC0000095` | Integer overflow |
| `EXCEPTION_PRIV_INSTRUCTION` | `0xC0000096` | Privilege လိုတဲ့ instruction |
| `EXCEPTION_IN_PAGE_ERROR` | `0xC0000006` | Page ဖတ်တာ ကျတယ် |
| `EXCEPTION_ILLEGAL_INSTRUCTION` | `0xC000001D` | မမှန်တဲ့ instruction |
| `EXCEPTION_NONCONTINUABLE_EXCEPTION` | `0xC0000025` | ဆက်သွားလို့မရတဲ့ exception |
| `EXCEPTION_STACK_OVERFLOW` | `0xC00000FD` | Stack ပြည့်သွားပြီ |
| `EXCEPTION_INVALID_DISPOSITION` | `0xC0000026` | Disposition မမှန်ဘူး |
| `EXCEPTION_GUARD_PAGE` | `0x80000001` | Guard page ထိတယ် |
| `EXCEPTION_INVALID_HANDLE` | `0xC0000008` | Handle မမှန်ဘူး |
| `CONTROL_C_EXIT` | `0xC000013A` | Ctrl+C နဲ့ ထွက်တယ် |
