---
name: GetFileInformationByHandle
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖွင့်ထားတဲ့ ဖိုင် handle ကနေ ဖိုင်အချက်အလက် — အရွယ်အစား၊ အချိန်တွေ၊ attribute၊ file ID — တစ်ခါတည်း ယူပေးတာ။
why_use: >-
  နာမည်နဲ့ ရှာတာထက် handle ကနေ ယူတာက သေချာတယ် — ကိုယ်ဖွင့်ထားတဲ့ ဖိုင်အတိအကျရဲ့ အချက်အလက်ပဲ ရတယ်၊ ကြားမှာ ဖိုင်အစားထိုး ခံရတာ မရှိဘူး။ ဖိုင်နှစ်ခု တူမတူ file ID နဲ့ တိုက်စစ်ဖို့လည်း သုံးတယ်။
related: [SetFileInformationByHandle, GetFileSizeEx, GetFileAttributesW, CreateFileW, CloseHandle]
pitfalls:
  - "nFileIndexHigh/Low + dwVolumeSerialNumber ပေါင်းမှ ဖိုင်ကို ခွဲခြားနိုင်တယ်။ တစ်ခုတည်းနဲ့ မလုံလောက်ဘူး။"
  - "အချိန်တွေက UTC FILETIME။ ပြချင်ရင် local ပြောင်းဦး။"
  - "အမျိုးအစား အစုံလိုချင်ရင် GetFileInformationByHandleEx က ပိုစုံတယ် (stream, name, ID အရှည်)။"
keywords: [file info, အရွယ်အစား, file ID, BY_HANDLE]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetFileInformationByHandle(
  HANDLE                       hFile,
  LPBY_HANDLE_FILE_INFORMATION lpFileInformation
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | ဖွင့်ထားတဲ့ ဖိုင် handle |
| lpFileInformation | <span class="sal sal-out">[out]</span> | LPBY_HANDLE_FILE_INFORMATION | အဖြေ struct ရေးပေးမယ့် နေရာ |

## Values

**[BY_HANDLE_FILE_INFORMATION field များ, FILE_ATTRIBUTE_* အသုံးများတာများ Values →](/gwapi/api/getfileinformationbyhandle/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `FILETIME` | 1601-01-01 00:00 UTC ကနေ စတွက်တဲ့ 100-nanosecond (0.0000001 စက္ကန့်) အရေအတွက် 64-bit ကိန်း။ `dwLowDateTime` + `dwHighDateTime` နှစ်ပိုင်းခွဲထားတယ်။ လူဖတ်ဖို့ မဟုတ်၊ နှိုင်းယှဉ်/သိမ်းဖို့ ကောင်းတယ် |
| `BOOL` | `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ် |
| **Hard link** | ဖိုင်တစ်ခုတည်းကို နာမည်အများကြီးနဲ့ ညွှန်းထားတာ။ nNumberOfLinks က အဲဒီအရေအတွက် |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
BY_HANDLE_FILE_INFORMATION info;
if (GetFileInformationByHandle(hFile, &info)) {
    LARGE_INTEGER sz;
    sz.HighPart = info.nFileSizeHigh; sz.LowPart = info.nFileSizeLow;
    printf("size=%lld links=%lu\n", sz.QuadPart, info.nNumberOfLinks);
}
```
