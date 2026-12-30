---
name: SetFileAttributesW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖိုင်ရဲ့ attribute တွေ ပြောင်းတာ — read-only လုပ်တာ၊ hidden လုပ်တာ၊
  ဒါမှမဟုတ် အဲဒါတွေ ပြန်ဖြုတ်တာ။
why_use: >-
  ဖိုင်ကို မတော်တဆ မပြင်မိအောင် read-only ထားတာ၊
  ဖျက်ခါနီး read-only ဖြုတ်တာ။
related: [GetFileAttributesW, DeleteFileW, CreateFileW]
pitfalls:
  - "ပေးလိုက်တဲ့ flag တွေက အစားထိုးတာ — ရှိပြီးသား attribute မပျောက်ချင်ရင် အရင်ဖတ်ပြီး | တွဲပေးရတယ်။"
  - "FILE_ATTRIBUTE_DIRECTORY ကို ဒီ API နဲ့ ထည့်/ဖြုတ် လုပ်လို့မရဘူး။"
  - "အားလုံးဖြုတ်ချင်ရင် FILE_ATTRIBUTE_NORMAL ပေး — တခြား flag နဲ့ တွဲသုံးလို့မရဘူး။"
keywords: [set attributes, read-only, hidden, SetFileAttributesA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetFileAttributesW(
  LPCWSTR lpFileName,
  DWORD   dwFileAttributes
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpFileName | LPCWSTR | ဖိုင်/folder လမ်းကြောင်း |
| dwFileAttributes | DWORD | ထားချင်တဲ့ attribute flag တွေ။ ဥပမာ `FILE_ATTRIBUTE_READONLY` |

## တန်ဖိုးများ

**[FILE_ATTRIBUTE_* တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/setfileattributesw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Flags** | ရွေးချယ်စရာတွေကို bit တစ်ခုချင်းနဲ့ ဖွင့်/ပိတ် သတ်မှတ်တာ။ `|` (OR) နဲ့ ပေါင်းပေးရတယ်၊ ဥပမာ `GENERIC_READ | GENERIC_WRITE` |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
/* read-only လုပ် */
SetFileAttributesW(L"C:\\data\\note.txt", FILE_ATTRIBUTE_READONLY);

/* ပြန်ဖြုတ် */
SetFileAttributesW(L"C:\\data\\note.txt", FILE_ATTRIBUTE_NORMAL);
```
