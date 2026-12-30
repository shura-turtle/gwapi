---
name: GetCurrentProcess
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် process ကိုယ်တိုင်ရဲ့ handle ပြန်ပေးတာ။ တကယ့် handle မဟုတ်ဘူး —
  (HANDLE)-1 ဆိုတဲ့ pseudo-handle ပါ။ ကိုယ့်ကိုယ်ကို ရည်ညွှန်းဖို့ သီးသန့်တန်ဖိုး။
why_use: >-
  ကိုယ့် process ကိုပဲ ထိတဲ့ API တွေမှာ handle လိုတဲ့အခါ သုံးတယ်။
  ဥပမာ DuplicateHandle, GetProcessTimes, token ဖွင့်တာ။
related: [GetCurrentProcessId, OpenProcess, GetCurrentThread]
pitfalls:
  - "Pseudo-handle ကို CloseHandle နဲ့ ပိတ်စရာ မလိုဘူး၊ ပိတ်လည်း ဘာမှမဖြစ်ဘူး။"
  - "ဒီ handle ကို တခြား process ကို ပေးလို့မရဘူး — ဟိုဘက်မှာ အဓိပ္ပာယ်မရှိဘူး။ တကယ့် handle လိုရင် DuplicateHandle နဲ့ ပြောင်းယူ။"
keywords: [current process, pseudo handle, ကိုယ့် process]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE GetCurrentProcess(void);
```

## Parameter များ

Parameter မရှိဘူး။

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Return value

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `Pseudo handle` | `(HANDLE)-1` | ကိုယ့် process ရဲ့ pseudo handle — CloseHandle မလုပ်ရဘူး |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |

## Return value

အမြဲ `(HANDLE)-1` ပြန်တယ်။ ကျတယ်ဆိုတာ မရှိဘူး၊ GetLastError စစ်စရာ မလိုဘူး။

## Example

```c
HANDLE me = GetCurrentProcess();
FILETIME c, e, k, u;
GetProcessTimes(me, &c, &e, &k, &u); /* ကိုယ့် CPU အချိန် */
```
