---
name: SetEnvironmentVariableW
dll: kernel32.dll
header: processenv.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Environment variable တစ်ခု သတ်မှတ်တာ၊ ဒါမှမဟုတ် ဖျက်တာ။
  A version က SetEnvironmentVariableA။
why_use: >-
  ကိုယ်ဖွင့်မယ့် child process ကို setting လှမ်းပေးဖို့၊ ကိုယ့် program
  အတွင်း flag သတ်မှတ်ဖို့ သုံးတယ်။
related: [GetEnvironmentVariableW, ExpandEnvironmentStringsW, CreateProcessW]
pitfalls:
  - "ကိုယ့် process နဲ့ နောက်မှ ဖွင့်မယ့် child process တွေကိုပဲ သက်ရောက်တယ်။ Parent process၊ တခြား program၊ system တစ်ခုလုံးကို မပြောင်းဘူး။ အမြဲတမ်း ပြောင်းချင်ရင် registry မှာ ပြင်ရတယ်။"
  - "lpValue ကို NULL ပေးရင် variable ဖျက်တယ်။ စာသားအလွတ် \"\" ပေးတာနဲ့ မတူဘူး။"
keywords: [set environment variable, SetEnvironmentVariableA, env သတ်မှတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetEnvironmentVariableW(
  LPCWSTR lpName,
  LPCWSTR lpValue
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpName | <span class="sal sal-in">[in]</span> | LPCWSTR | Variable နာမည်။ `=` စာလုံး ပါလို့ မရဘူး |
| lpValue | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | တန်ဖိုးအသစ်။ `NULL` ဆိုရင် variable ကို ဖျက်တယ် |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()` — ဥပမာ နာမည်မှာ `=` ပါရင် `ERROR_INVALID_PARAMETER` (87)။

## Example

```c
SetEnvironmentVariableW(L"MYAPP_MODE", L"debug");

WCHAR buf[64];
DWORD n = GetEnvironmentVariableW(L"MYAPP_MODE", buf, 64);
if (n && n < 64) wprintf(L"mode=%s\n", buf);

SetEnvironmentVariableW(L"MYAPP_MODE", NULL);  /* ဖျက် */
```
