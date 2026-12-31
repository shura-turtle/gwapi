---
name: WriteFileEx
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Async ရေးတာ — ပြီးရင် callback function ကို Windows က ခေါ်ပေးတယ်။ ReadFileEx ရဲ့ အတွဲ။
why_use: >-
  ရေးပြီးမှ နောက်အဆင့် ဆက်လုပ်ရတဲ့ ပုံစံမှာ callback နဲ့ ရေးချင်ရင် သုံးတယ်။
related: [ReadFileEx, WriteFile, GetOverlappedResult, CancelIoEx]
pitfalls:
  - "Callback က alertable wait (SleepEx(TRUE) စသဖြင့်) မှာ စောင့်နေမှ run တယ်။"
  - "Handle ကို FILE_FLAG_OVERLAPPED နဲ့ ဖွင့်ထားရမယ်၊ ဖိုင်နေရာ OVERLAPPED Offset မှာ ထည့်။"
  - "I/O မပြီးမချင်း buffer အထဲက data ကို မပြောင်း/မဖျက်ရ — Windows က ဖတ်နေတုန်း ဖြစ်နိုင်တယ်။"
keywords: [async write, callback, APC]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WriteFileEx(
  HANDLE                          hFile,
  LPCVOID                         lpBuffer,
  DWORD                           nNumberOfBytesToWrite,
  LPOVERLAPPED                    lpOverlapped,
  LPOVERLAPPED_COMPLETION_ROUTINE lpCompletionRoutine
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | FILE_FLAG_OVERLAPPED နဲ့ ဖွင့်ထားတဲ့ handle |
| lpBuffer | <span class="sal sal-in">[in]</span> | LPCVOID | ရေးမယ့် data ရှိတဲ့ buffer |
| nNumberOfBytesToWrite | <span class="sal sal-in">[in]</span> | DWORD | ရေးမယ့် byte အရေအတွက် |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> | LPOVERLAPPED | Offset ပါတဲ့ OVERLAPPED |
| lpCompletionRoutine | <span class="sal sal-in">[in]</span> | function pointer | ပြီးရင် ခေါ်မယ့် callback |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### ဆက်စပ် တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `INVALID_HANDLE_VALUE` | `0xFFFFFFFF (-1)` | Port အသစ် ဆောက်မယ်လို့ ပြောတာ / ကျရင် ပြန်တာ |
| `INFINITE` | `0xFFFFFFFF` | အကန့်အသတ်မရှိ စောင့် |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | Async I/O လုပ်နေတုန်း၊ မပြီးသေးဘူး |
| `ERROR_IO_INCOMPLETE` | `0x3E4 (996)` | Overlapped I/O မပြီးသေးဘူး |
| `FILE_FLAG_OVERLAPPED` | `0x40000000` | CreateFileW မှာ async ဖွင့်ဖို့ flag |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `OVERLAPPED` | Async (overlapped) I/O တစ်ခု စထားကြောင်း မှတ်တဲ့ struct။ `Offset/OffsetHigh` = ဖိုင်နေရာ၊ `hEvent` = ပြီးရင် အကြောင်းကြားမယ့် event။ I/O မပြီးမချင်း struct နဲ့ buffer ကို မဖျက်/မရွှေ့ရ |
| **APC / Completion routine** | Alertable wait မှာ ရှိနေတုန်း ဝင်ခေါ်ပေးတဲ့ callback |

## Return value

စလို့ရရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။ တကယ်ရေးရတဲ့ ပမာဏက callback ထဲမှာ။

## Example

```c
VOID WINAPI Done(DWORD err, DWORD bytes, LPOVERLAPPED ov) {
    printf("wrote %lu, err=%lu\n", bytes, err);
}
OVERLAPPED ov = {0};
WriteFileEx(hFile, data, len, &ov, Done);
SleepEx(INFINITE, TRUE); /* callback စောင့် */
```
