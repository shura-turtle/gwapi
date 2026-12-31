---
name: SetLastError
dll: kernel32.dll
header: errhandlingapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် thread ရဲ့ last error code ကို ကိုယ်တိုင် သတ်မှတ်တာ။
  နောက်က GetLastError() ခေါ်တဲ့သူက ဒီတန်ဖိုးကို မြင်ရမယ်။
why_use: >-
  ကိုယ်ရေးတဲ့ function/library က ကျတဲ့အခါ ခေါ်တဲ့သူကို အကြောင်းရင်း
  ပြောပြဖို့ သုံးတယ် — Windows API တွေ လုပ်သလိုပဲ။ Cleanup code က
  error ကို ဖျက်မသွားအောင် သိမ်းထားပြီး ပြန်တင်တဲ့အခါလည်း သုံးတယ်။
related: [GetLastError, FormatMessageW]
pitfalls:
  - "ကိုယ့် function အောင်မြင်တဲ့အခါ last error ကို 0 လုပ်ပေးချင်ရင် ကိုယ်တိုင် SetLastError(0) ခေါ်ရတယ်။ အလိုလို မရှင်းဘူး။"
  - "Thread-local မို့ ကိုယ့် thread မှာပဲ သက်ရောက်တယ်။ တခြား thread ကို error ပို့လို့ မရဘူး။"
keywords: [set last error, error code သတ်မှတ်, အမှား]
last_updated: "2026-12-30"
---

## Prototype

```c
VOID SetLastError(
  DWORD dwErrCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwErrCode | <span class="sal sal-in">[in]</span> | DWORD | သတ်မှတ်ချင်တဲ့ error code။ ပုံမှန် `ERROR_...` ကိန်းသေတွေ သုံးတယ် |

## Values

**[အသုံးများတဲ့ error code များ Values →](/gwapi/api/setlasterror/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

ဘာမှ ပြန်မပေးဘူး (`VOID`)။ ကျတယ်ဆိုတာ မရှိဘူး။

## Example

```c
BOOL MyOpen(const WCHAR *path) {
    if (!path) {
        SetLastError(ERROR_INVALID_PARAMETER);
        return FALSE;   /* ခေါ်တဲ့သူက GetLastError() နဲ့ စစ်လို့ရ */
    }
    /* ... */
    return TRUE;
}
```
