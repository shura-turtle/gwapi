---
name: ReadFileEx
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Async ဖတ်တာ — ပြီးရင် callback function (completion routine) ကို Windows က ခေါ်ပေးတယ်။ Event/port မသုံးတဲ့ နောက်တစ်နည်း။
why_use: >-
  ဖတ်ပြီးရင် လုပ်ရမယ့်အလုပ်ကို function တစ်ခုအဖြစ် ရေးထားချင်ရင် သုံးတယ်။ ဒါပေမယ့် thread က alertable wait မှာ ရှိနေမှ callback က run တယ်။
related: [WriteFileEx, ReadFile, GetOverlappedResult, CancelIoEx]
pitfalls:
  - "Callback က thread က SleepEx/WaitForSingleObjectEx စတဲ့ alertable wait မှာ စောင့်နေမှ run တယ်။ ပုံမှန် code run နေရင် callback မလာဘူး — ဒါ အများဆုံး မှားတဲ့နေရာ။"
  - "Handle ကို FILE_FLAG_OVERLAPPED နဲ့ ဖွင့်ထားရမယ်။ ဖိုင်နေရာကို OVERLAPPED ရဲ့ Offset မှာ ထည့်ပေးရတယ်။"
  - "I/O မပြီးမချင်း buffer နဲ့ OVERLAPPED ကို မဖျက်/မရွှေ့ရ။ Callback ထဲမှာ နောက်တစ်ခါ ReadFileEx ဆက်ခေါ်လို့ရတယ်။"
keywords: [async read, callback, APC, completion routine]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ReadFileEx(
  HANDLE                          hFile,
  LPVOID                          lpBuffer,
  DWORD                           nNumberOfBytesToRead,
  LPOVERLAPPED                    lpOverlapped,
  LPOVERLAPPED_COMPLETION_ROUTINE lpCompletionRoutine
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | FILE_FLAG_OVERLAPPED နဲ့ ဖွင့်ထားတဲ့ handle |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Data လက်ခံမယ့် buffer |
| nNumberOfBytesToRead | <span class="sal sal-in">[in]</span> | DWORD | အများဆုံး ဖတ်မယ့် byte |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> | LPOVERLAPPED | Offset ပါတဲ့ OVERLAPPED struct |
| lpCompletionRoutine | <span class="sal sal-in">[in]</span> | function pointer | ပြီးရင် ခေါ်မယ့် callback |

## Values

**[Callback ပုံစံ Values →](/gwapi/api/readfileex/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `OVERLAPPED` | Async (overlapped) I/O တစ်ခု စထားကြောင်း မှတ်တဲ့ struct။ `Offset/OffsetHigh` = ဖိုင်နေရာ၊ `hEvent` = ပြီးရင် အကြောင်းကြားမယ့် event။ I/O မပြီးမချင်း struct နဲ့ buffer ကို မဖျက်/မရွှေ့ရ |
| **APC / Completion routine** | Thread က alertable wait မှာ ရှိနေတုန်း Windows က ဝင်ခေါ်ပေးတဲ့ callback |
| **Alertable wait** | SleepEx(TRUE) လို callback လက်ခံဖို့ စောင့်နေတဲ့ အခြေအနေ |

## Return value

စလို့ရရင် `TRUE` (ပြီးသွားပြီ မဟုတ်)။ ကျရင် `FALSE` + `GetLastError()`။ အဖြေအစစ်က callback ထဲမှာ။

## Example

```c
VOID WINAPI Done(DWORD err, DWORD bytes, LPOVERLAPPED ov) {
    printf("read %lu bytes, err=%lu\n", bytes, err);
}
OVERLAPPED ov = {0};
ReadFileEx(hFile, buf, sizeof(buf), &ov, Done);
/* callback လာအောင် alertable wait မှာ စောင့် */
SleepEx(INFINITE, TRUE);
```
