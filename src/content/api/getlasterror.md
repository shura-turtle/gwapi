---
name: GetLastError
dll: kernel32.dll
header: errhandlingapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  နောက်ဆုံး ကျသွားတဲ့ Windows API က ဘာကြောင့် ကျလဲဆိုတဲ့ error code
  နံပါတ် ပြန်ပေးတာ။ ဥပမာ 5 = ERROR_ACCESS_DENIED (ခွင့်မပြု),
  2 = ERROR_FILE_NOT_FOUND (ဖိုင်မတွေ့)။
why_use: >-
  API တစ်ခုက NULL/FALSE ပြန်လာရင် အကြောင်းရင်း သိဖို့ ဒါကို ဖတ်ရတယ်။
  Error မဖတ်ဘဲ “ကျတယ်” ပဲ သိရင် ပြင်လို့ မရဘူး။
related: [SetLastError, FormatMessageW]
pitfalls:
  - "Thread တစ်ခုချင်းစီမှာ သူ့ last error သူ ရှိတယ် (thread-local)။ တခြား thread ရဲ့ error ကို ဒီကနေ မမြင်ရဘူး။"
  - "ကျတဲ့ API ခေါ်ပြီးရင် ချက်ချင်း ဖတ်။ ကြားထဲမှာ တခြား API (printf အပါအဝင်) ခေါ်မိရင် error code ပျက်သွားနိုင်တယ်။ အရင် variable ထဲ သိမ်းထား။"
  - "API အောင်မြင်သွားရင် last error ကို ရှင်းပေးမယ်လို့ အာမမခံဘူး။ API က ကျတယ်လို့ ပြောမှသာ ဒီတန်ဖိုးက အဓိပ္ပာယ်ရှိတယ်။"
keywords: [last error, error code, အမှား, error စစ်]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetLastError(void);
```

## Parameter များ

Parameter မရှိဘူး။

## တန်ဖိုးများ

**[အသုံးများတဲ့ error code များ တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/getlasterror/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |

## Return value

ဒီ thread ရဲ့ နောက်ဆုံး error code ကို ပြန်တယ်။ ကျတယ်ဆိုတာ မရှိဘူး။ Code ကို လူဖတ်လို့ရတဲ့ စာသား ပြောင်းချင်ရင် `FormatMessageW` သုံး။

## Example

```c
HANDLE h = CreateFileW(L"C:\\nope.txt", GENERIC_READ,
    FILE_SHARE_READ, NULL, OPEN_EXISTING,
    FILE_ATTRIBUTE_NORMAL, NULL);
if (h == INVALID_HANDLE_VALUE) {
    DWORD err = GetLastError();   /* ချက်ချင်း သိမ်း */
    printf("CreateFileW failed: %lu\n", err);
}
```
