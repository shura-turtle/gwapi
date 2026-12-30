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

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

ဖိုင်ရဲ့ attribute ပြောင်းတဲ့ API ကို ဖိုင်ကို hidden/system လုပ်ပြီး မျက်စိရှေ့က ဖုံးကွယ်တဲ့ နေရာမှာ သုံးတယ် (Hidden Files and Directories, T1564.001)၊ read-only ဖြစ်နေတဲ့ ဖိုင်ကို ရေးလို့ရအောင် attribute ဖြုတ်ပြီးမှ encrypt/delete လုပ်တာမျိုးလည်း ရှိတယ်။ မှတ်ချက် — ဖိုင်ရဲ့ အချိန်တံဆိပ် (timestamp) ကို ပြင်ပြီး အဟောင်းလို ဟန်ဆောင်တဲ့ timestomping (T1070.006) ကတော့ ဒီ API မဟုတ်ဘဲ SetFileTime လို API နဲ့ လုပ်တာပါ၊ ဒါပေမယ့် နှစ်ခုလုံး ဖုံးကွယ်တဲ့ ရည်ရွယ်ချက်တူပြီး တွဲသုံးလေ့ရှိတယ်။

ကာကွယ်သူကြည့်ရမှာ — Sysmon Event 2 (FileCreateTime, timestomping ကို ဖမ်းဖို့)၊ hidden attribute နဲ့ ပေါ်လာတဲ့ executable ဖိုင်အသစ်တွေ (Sysmon 11) ပါ။

ကာကွယ်ရန် — hidden/system ဖိုင်တွေ ပြသဖို့ Explorer setting ဖွင့်ထားပြီး Sysmon Event 2 ကို စောင့်ကြည့်ပါ။
