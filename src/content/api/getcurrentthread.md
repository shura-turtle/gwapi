---
name: GetCurrentThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် thread ကိုယ်တိုင်ရဲ့ pseudo-handle ပြန်ပေးတာ — (HANDLE)-2။
  GetCurrentProcess ရဲ့ thread version ပဲ။
why_use: >-
  ကိုယ့် thread ကိုပဲ ထိတဲ့ API တွေမှာ သုံးတယ်။
  ဥပမာ SetThreadPriority(GetCurrentThread(), ...)။
related: [GetCurrentProcess, GetCurrentThreadId, SetThreadPriority]
pitfalls:
  - "Pseudo-handle မို့ CloseHandle ပိတ်စရာ မလိုဘူး။ တခြား thread/process ကို ပေးလို့လည်း မရဘူး။"
keywords: [current thread, pseudo handle]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE GetCurrentThread(void);
```

## Parameter များ

Parameter မရှိဘူး။

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Return value

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `Pseudo handle` | `(HANDLE)-2` | ကိုယ့် thread ရဲ့ pseudo handle — CloseHandle မလုပ်ရဘူး |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |

## Return value

အမြဲ `(HANDLE)-2` ပြန်တယ်။ ကျတယ်ဆိုတာ မရှိဘူး။

## Example

```c
SetThreadPriority(GetCurrentThread(), THREAD_PRIORITY_ABOVE_NORMAL);
```
