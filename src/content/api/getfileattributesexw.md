---
name: GetFileAttributesExW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖိုင်/folder တစ်ခုရဲ့ attribute, အရွယ်အစား၊ ဖန်တီး/ပြင်/ဖွင့်တဲ့ အချိန်တွေကို handle မဖွင့်ဘဲ လမ်းကြောင်းပေးရုံနဲ့ မေးတာ။
why_use: >-
  ဖိုင်ရှိမရှိနဲ့ အချက်အလက်ကို တစ်ခါတည်း စစ်ချင်တဲ့အခါ GetFileAttributesW ထက် ပိုစုံတယ်။
related: [GetFileAttributesW, SetFileAttributesW, FindFirstFileW]
pitfalls:
  - "lpFileInformation က WIN32_FILE_ATTRIBUTE_DATA အရွယ်အစား ရှိရမယ် — သေးရင် memory ပျက်မယ်။"
  - "ဖိုင်မရှိတာနဲ့ access denied ကို GetLastError() နဲ့ ခွဲရတယ် — FALSE ပဲကြည့်ရင် ရောသွားမယ်။"
keywords: [attributes, file size, timestamp, GetFileAttributesExA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetFileAttributesExW(
  LPCWSTR                 lpFileName,
  GET_FILEEX_INFO_LEVELS  fInfoLevelId,
  LPVOID                  lpFileInformation
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | စစ်ချင်တဲ့ ဖိုင်/folder လမ်းကြောင်း |
| fInfoLevelId | <span class="sal sal-in">[in]</span> | GET_FILEEX_INFO_LEVELS | ဘယ်အချက်အလက် လိုချင်လဲ — ပုံမှန် `GetFileExInfoStandard` |
| lpFileInformation | <span class="sal sal-out">[out]</span> | LPVOID | အဖြေထည့်ပေးမယ့် `WIN32_FILE_ATTRIBUTE_DATA` ရဲ့ လိပ်စာ |

## Values

**[fInfoLevelId, dwFileAttributes Values →](/gwapi/api/getfileattributesexw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `GET_FILEEX_INFO_LEVELS` | ဘယ်အချက်အလက် တောင်းလဲ ရွေးတဲ့ enum တန်ဖိုး |
| `LPVOID` | ဘယ် type မှန်း မသတ်မှတ်ထားတဲ့ လိပ်စာ — ကိုယ်ပေးတဲ့ struct/data ကို ညွှန်တယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WIN32_FILE_ATTRIBUTE_DATA d;
if (GetFileAttributesExW(L"C:\\data\\save.dat", GetFileExInfoStandard, &d))
    printf("size low: %lu\n", d.nFileSizeLow);
```

## Malicious usage

**Attacker view** — Malware က ပစ်မှတ်ဖိုင် ရှိမရှိ၊ အရွယ်အစားနဲ့ အချိန်တွေကို စစ်ပြီး sandbox/VM ဟုတ်မဟုတ် ခန့်မှန်းတာ၊ timestomping မလုပ်ခင် မူရင်းအချိန် မှတ်ထားတာမျိုးမှာ သုံးတယ်။

**Defender view** — မသက်ဆိုင်တဲ့ ဖိုင်အများကြီးကို တိုတောင်းတဲ့အချိန်အတွင်း စစ်နေတဲ့ process ပါ။

Defense — ဖိုင်အချိန်တစ်ခုတည်းကို ယုံကြည်မှုအထောက်အထား မလုပ်ဘဲ hash နဲ့ signature ကို စစ်ပါ။
