---
name: GetFileAttributesW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖိုင်/folder တစ်ခုရဲ့ attribute တွေ မေးတာ — folder လား၊ read-only လား၊
  hidden လား ဆိုတာ သိရတယ်။ ဖိုင်ရှိမရှိ စစ်ဖို့လည်း သုံးကြတယ်။
why_use: >-
  ဖိုင်ရှိမရှိ အမြန်စစ်တာ၊ folder ဟုတ်မဟုတ် ခွဲတာ။
  Handle ဖွင့်စရာမလိုဘဲ လမ်းကြောင်းပေးရုံနဲ့ ရတယ်။
related: [SetFileAttributesW, FindFirstFileW, CreateFileW]
pitfalls:
  - "ကျရင် INVALID_FILE_ATTRIBUTES (0xFFFFFFFF) ပြန်တယ် — 0 မဟုတ်ဘူး။"
  - "ဖိုင်ရှိမရှိ စစ်ဖို့ဆို ဒါထက် CreateFileW / GetFileAttributesExW က ပိုသေချာတတ်တယ် — access denied နဲ့ မရှိတာကို ရောနိုင်လို့။"
keywords: [attributes, ရှိမရှိ, folder လား, read-only, hidden, GetFileAttributesA]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetFileAttributesW(
  LPCWSTR lpFileName
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | စစ်ချင်တဲ့ ဖိုင်/folder လမ်းကြောင်း |

## Values

**[FILE_ATTRIBUTE_* Values →](/gwapi/api/getfileattributesw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| **Flags** | ရွေးချယ်စရာတွေကို bit တစ်ခုချင်းနဲ့ ဖွင့်/ပိတ် သတ်မှတ်တာ။ `|` (OR) နဲ့ ပေါင်းပေးရတယ်၊ ဥပမာ `GENERIC_READ | GENERIC_WRITE` |

## Return value

Attribute flag တွေ `|` တွဲပြန်တယ်။ အဓိက flag တွေ —

| Flag | အဓိပ္ပာယ် |
|---|---|
| `FILE_ATTRIBUTE_DIRECTORY` (0x10) | Folder ဖြစ်တယ် |
| `FILE_ATTRIBUTE_READONLY` (0x1) | Read-only — ပြင်/ဖျက်လို့မရဘူး |
| `FILE_ATTRIBUTE_HIDDEN` (0x2) | Hidden ဖိုင် |
| `FILE_ATTRIBUTE_SYSTEM` (0x4) | System ဖိုင် |
| `FILE_ATTRIBUTE_ARCHIVE` (0x20) | Archive bit — backup အတွက် |

ကျရင် `INVALID_FILE_ATTRIBUTES` + `GetLastError()`။

## Example

```c
DWORD a = GetFileAttributesW(L"C:\\data");
if (a == INVALID_FILE_ATTRIBUTES)
    printf("not found: %lu\n", GetLastError());
else if (a & FILE_ATTRIBUTE_DIRECTORY)
    printf("folder\n");
```
