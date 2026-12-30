---
name: CreateDirectoryW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Folder အသစ်တစ်ခု ဆောက်တာ။ တစ်ဆင့်ပဲ ဆောက်ပေးတယ် —
  လမ်းကြောင်းအလယ်က folder တွေ မရှိရင် ကျတယ်။
why_use: >-
  Program က data သိမ်းဖို့ folder လိုလာရင် အရင်ဆောက်ရတယ်။
  ဥပမာ log folder၊ save folder။
related: [RemoveDirectoryW, CreateFileW, FindFirstFileW, GetFileAttributesW]
pitfalls:
  - "C:\\a\\b\\c ဆောက်ချင်ပြီး a\\b မရှိရင် ကျတယ်။ တစ်ဆင့်ချင်း ဆောက်ရတယ် — ဒါမှမဟုတ် SHCreateDirectoryExW သုံး။"
  - "Folder ရှိပြီးသားဆို ERROR_ALREADY_EXISTS (183) ကျတယ်။ ဒါက တကယ်တော့ အဆင်ပြေတဲ့ အခြေအနေဖြစ်တတ်လို့ သီးသန့်ခွဲစစ်။"
keywords: [directory, folder, ဆောက်, mkdir, CreateDirectoryA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateDirectoryW(
  LPCWSTR               lpPathName,
  LPSECURITY_ATTRIBUTES lpSecurityAttributes
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpPathName | LPCWSTR | ဆောက်မယ့် folder လမ်းကြောင်း |
| lpSecurityAttributes | LPSECURITY_ATTRIBUTES | ပုံမှန်ဆို `NULL` |

## တန်ဖိုးများ

**[FILE_ATTRIBUTE_* တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/createdirectoryw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက်နဲ့ လက်မှတ်နံပါတ် (handle) ကို child process ဆက်ပေးမလား ဆိုတာ စုထားတဲ့ struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို `NULL` ပေးရုံနဲ့ ရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()` — ရှိပြီးသားဆို `ERROR_ALREADY_EXISTS` (183)။

## Example

```c
if (!CreateDirectoryW(L"C:\\data\\logs", NULL)) {
    if (GetLastError() != ERROR_ALREADY_EXISTS)
        printf("fail: %lu\n", GetLastError());
}
```
