---
name: FormatMessageW
dll: kernel32.dll
header: winbase.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Error code နံပါတ်ကို လူဖတ်လို့ရတဲ့ စာသား ပြောင်းပေးတာ။
  ဥပမာ 5 ဆိုရင် “Access is denied.” လို့ ရတယ်။ A version က
  FormatMessageA။
why_use: >-
  GetLastError() က နံပါတ်ပဲ ပေးတယ်။ User ကို ပြဖို့၊ log ရေးဖို့ဆို
  စာသားလိုတယ် — ဒီ API က Windows ထဲက error စာသားတွေကို ယူပေးတယ်။
related: [GetLastError, SetLastError]
pitfalls:
  - "FORMAT_MESSAGE_ALLOCATE_BUFFER သုံးရင် buffer ကို Windows က ခွဲပေးတယ်၊ သုံးပြီးရင် LocalFree() နဲ့ ကိုယ်တိုင် ပြန်လွှတ်ရတယ်။ မလွှတ်ရင် memory leak။"
  - "ALLOCATE_BUFFER မှာ lpBuffer ကို (LPWSTR*) လို့ cast ပြီး လိပ်စာရဲ့ လိပ်စာ ပေးရတယ်။ ဒါ အမှားအများဆုံး နေရာ။"
  - "ရလာတဲ့ စာသားအဆုံးမှာ newline (\\r\\n) ပါလာတတ်တယ်။ Print ရင် မျဉ်းအပို ပေါ်နိုင်တယ်။"
keywords: [format message, FormatMessageA, error စာသား, error message]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD FormatMessageW(
  DWORD   dwFlags,
  LPCVOID lpSource,
  DWORD   dwMessageId,
  DWORD   dwLanguageId,
  LPWSTR  lpBuffer,
  DWORD   nSize,
  va_list *Arguments
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | ဘယ်လိုရှာမလဲ။ ပုံမှန် `FORMAT_MESSAGE_FROM_SYSTEM \| FORMAT_MESSAGE_IGNORE_INSERTS`၊ buffer ကို Windows ခွဲပေးစေချင်ရင် `FORMAT_MESSAGE_ALLOCATE_BUFFER` ပါ ထည့် |
| lpSource | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCVOID | `FROM_SYSTEM` သုံးရင် `NULL` |
| dwMessageId | <span class="sal sal-in">[in]</span> | DWORD | Error code နံပါတ်၊ ပုံမှန် `GetLastError()` ကရတာ |
| dwLanguageId | <span class="sal sal-in">[in]</span> | DWORD | ဘာသာစကား။ `0` ဆိုရင် system ရဲ့ ပုံမှန်ဘာသာ |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPWSTR | စာသား လက်ခံမယ့် buffer။ `ALLOCATE_BUFFER` ဆိုရင် `(LPWSTR)&buf` လို့ လိပ်စာရဲ့ လိပ်စာ ပေးရတယ် |
| nSize | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ်အစား (စာလုံး)။ `ALLOCATE_BUFFER` ဆိုရင် အနည်းဆုံး အရွယ်အစား၊ ပုံမှန် `0` |
| Arguments | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | va_list* | စာသားထဲ ဖြည့်စရာ တန်ဖိုးတွေ။ `IGNORE_INSERTS` သုံးရင် `NULL` |

## Values

**[dwFlags Values →](/gwapi/api/formatmessagew/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPCVOID` | ဖတ်ဖို့ပဲ ပေးတဲ့ data buffer ရဲ့ လိပ်စာ။ API က မပြောင်းဘူး |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

ကူးထည့်လိုက်တဲ့ စာလုံးအရေအတွက် (အဆုံးသတ် `\0` မပါ) ပြန်တယ်။ ကျရင် `0` + `GetLastError()` — ဥပမာ code က Windows မှာ မရှိရင် `ERROR_MR_MID_NOT_FOUND` (317)။

## Example

```c
DWORD err = GetLastError();
LPWSTR msg = NULL;
DWORD n = FormatMessageW(
    FORMAT_MESSAGE_FROM_SYSTEM | FORMAT_MESSAGE_IGNORE_INSERTS |
    FORMAT_MESSAGE_ALLOCATE_BUFFER,
    NULL, err, 0, (LPWSTR)&msg, 0, NULL);
if (n) {
    wprintf(L"error %lu: %s", err, msg);
    LocalFree(msg);   /* ALLOCATE_BUFFER သုံးထားလို့ ပြန်လွှတ် */
}
```
