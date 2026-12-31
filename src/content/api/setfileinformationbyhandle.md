---
name: SetFileInformationByHandle
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows Vista+
summary: >-
  ဖွင့်ထားတဲ့ ဖိုင် handle ကနေ ဖိုင်အချက်အလက် ပြင်ပေးတာ — နာမည်ပြောင်း၊ ပိတ်ရင် ဖျက်၊ အရွယ်အစား သတ်မှတ်၊ အချိန်/attribute ပြင် စသဖြင့်။
why_use: >-
  နာမည်နဲ့ မဟုတ်ဘဲ handle နဲ့ ပြင်တာမို့ ကိုယ်ဖွင့်ထားတဲ့ ဖိုင်အတိအကျကို ပြင်တယ်။ ဥပမာ temp ဖိုင်ကို FileDispositionInfo နဲ့ မှတ်ထားရင် ပိတ်လိုက်တာနဲ့ အလိုအလျောက် ပျက်သွားတယ်။
related: [GetFileInformationByHandle, CreateFileW, DeleteFileW, MoveFileExW, CloseHandle]
pitfalls:
  - "Class တစ်ခုချင်းစီမှာ လိုတဲ့ access မတူဘူး — ဖျက်ဖို့ဆို DELETE (0x00010000)၊ နာမည်ပြောင်းဖို့လည်း DELETE လိုတယ်၊ အချိန်ပြင်ဖို့ FILE_WRITE_ATTRIBUTES (0x0100) လိုတယ်။ Handle ဖွင့်တုန်းက မတောင်းထားရင် ERROR_ACCESS_DENIED (5) ကျတယ်။"
  - "FileRenameInfo ရဲ့ FileName က null-terminated မဟုတ်ဘူး — FileNameLength (byte) နဲ့ အရှည် ပြောရတယ်။ Buffer အရွယ်ကိုလည်း struct + နာမည်အရှည် ပေါင်းပြီး ပေးရတယ်။"
  - "Get ပဲရတဲ့ class (FileStandardInfo စသဖြင့်) ကို ဒီနဲ့ ခေါ်ရင် ကျတယ်။ Set ရတာတွေက Basic/Rename/Disposition/Allocation/EndOfFile/IoPriorityHint နဲ့ Ex မျိုးတွေပဲ။"
keywords: [rename by handle, delete on close, ဖျက်, နာမည်ပြောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetFileInformationByHandle(
  HANDLE                    hFile,
  FILE_INFO_BY_HANDLE_CLASS FileInformationClass,
  LPVOID                    lpFileInformation,
  DWORD                     dwBufferSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | ဖွင့်ထားတဲ့ ဖိုင် handle |
| FileInformationClass | <span class="sal sal-in">[in]</span> | FILE_INFO_BY_HANDLE_CLASS | ဘာပြင်မလဲ ရွေးတာ (အောက်ဇယား) |
| lpFileInformation | <span class="sal sal-in">[in]</span> | LPVOID | Class နဲ့ ကိုက်တဲ့ struct ရဲ့ လိပ်စာ |
| dwBufferSize | <span class="sal sal-in">[in]</span> | DWORD | Struct ရဲ့ အရွယ်အစား (byte) |

## Values

**[FILE_INFO_BY_HANDLE_CLASS, လိုတဲ့ access Values →](/gwapi/api/setfileinformationbyhandle/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ။ Class အလိုက် struct မတူလို့ ဒီလိုပေးရတာ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |
| `BOOL` | `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ် |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
/* ပိတ်လိုက်ရင် ဖိုင်ပျက်အောင် မှတ်ထား (temp ဖိုင်သုံး) */
FILE_DISPOSITION_INFO fdi = { TRUE };
/* hFile ကို DELETE access နဲ့ ဖွင့်ထားရမယ် */
if (!SetFileInformationByHandle(hFile, FileDispositionInfo,
                                &fdi, sizeof(fdi)))
    printf("fail: %lu\n", GetLastError());
CloseHandle(hFile); /* အခု ဖိုင်ပျက်ပြီ */
```
