---
name: FindNextFileW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  FindFirstFileW နဲ့ စထားတဲ့ ဖိုင်စာရင်းမှာ နောက်တစ်ဖိုင် ဆက်ယူတာ။
  တစ်ခါခေါ်ရင် တစ်ဖိုင်၊ ကုန်သွားရင် FALSE ပြန်တယ်။
why_use: >-
  Folder ထဲက ဖိုင်အားလုံးကို loop ပတ်ပြီး စာရင်းလုပ်ဖို့။
  FindFirstFileW နဲ့ အမြဲတွဲသုံးရတယ်။
related: [FindFirstFileW, GetFileAttributesW, CloseHandle]
pitfalls:
  - "ဖိုင်ကုန်လို့ ကျတာက error မဟုတ်ဘူး — GetLastError() က ERROR_NO_MORE_FILES (18) ဆိုရင် ပုံမှန်အဆုံး။"
  - "Loop ပြီးရင် FindClose နဲ့ ပိတ်ရတယ်၊ CloseHandle မဟုတ်ဘူး။"
  - "'.' နဲ့ '..' entry တွေ ကျော်ပစ်ဖို့ မမေ့နဲ့။"
keywords: [find next, ဖိုင်စာရင်း, loop, FindNextFileA, ERROR_NO_MORE_FILES]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL FindNextFileW(
  HANDLE             hFindFile,
  LPWIN32_FIND_DATAW lpFindFileData
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hFindFile | HANDLE | FindFirstFileW ကရတဲ့ ရှာဖွေမှုရဲ့ လက်မှတ်နံပါတ် (handle) |
| lpFindFileData | LPWIN32_FIND_DATAW | နောက်ဖိုင်ရဲ့ နာမည်၊ အရွယ်အစား၊ attribute တွေ ပြန်ထည့်ပေးတယ် |

## တန်ဖိုးများ

**[FILE_ATTRIBUTE_* တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/findnextfilew/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hFindFile`** — ဖိုင်ရှာဖွေမှု ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: FindFirstFileW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

နောက်ဖိုင်ရှိရင် `TRUE`။ ကုန်သွားရင် `FALSE` + `ERROR_NO_MORE_FILES` (18) — ဒါက ပုံမှန်အဆုံးသတ်ပဲ။

## Example

```c
WIN32_FIND_DATAW fd;
HANDLE h = FindFirstFileW(L"C:\\data\\*", &fd);
if (h == INVALID_HANDLE_VALUE) return 1;
do {
    if (wcscmp(fd.cFileName, L".") && wcscmp(fd.cFileName, L".."))
        printf("%ls\n", fd.cFileName);
} while (FindNextFileW(h, &fd));
FindClose(h);
```
