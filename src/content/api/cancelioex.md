---
name: CancelIoEx
dll: kernel32.dll
header: ioapiset.h
category: file-io
status: documented
min_windows: Windows Vista+
summary: >-
  စထားပြီး မပြီးသေးတဲ့ async I/O ကို ပယ်ဖျက်ခိုင်းတာ။ တစ်ခုချင်း ဖြစ်ဖြစ်၊ handle တစ်ခုလုံးစာ ဖြစ်ဖြစ်။
why_use: >-
  Timeout ဖြစ်ရင်၊ user က cancel နှိပ်ရင်၊ client ပြတ်သွားရင် စောင့်နေတဲ့ ReadFile/WriteFile ကို ရပ်ပစ်ဖို့။ မရပ်ရင် buffer ကို လွှတ်လို့မရဘဲ တွဲလောင်းကျနေတယ်။
related: [ReadFile, WriteFile, GetOverlappedResult, CreateIoCompletionPort]
pitfalls:
  - "Cancel ခိုင်းလိုက်ရုံနဲ့ I/O က ချက်ချင်း မပြီးသေးဘူး — completion (IOCP/event) ကို စောင့်ပြီး ERROR_OPERATION_ABORTED (995) နဲ့ ပြီးမှ buffer/OVERLAPPED ကို လွှတ်ရတယ်။ စောလွှတ်ရင် crash ဖြစ်နိုင်တယ်။"
  - "lpOverlapped NULL ပေးရင် ဒီ handle ရဲ့ pending I/O အကုန် ပယ်တယ်။"
  - "ပယ်စရာ မရှိရင် FALSE + ERROR_NOT_FOUND (1168) — ဒါက ပုံမှန်ဖြစ်နိုင်တယ်၊ error အကြီး မဟုတ်ဘူး။"
keywords: [cancel, ပယ်ဖျက်, async, timeout]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CancelIoEx(
  HANDLE       hFile,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | I/O စထားတဲ့ handle |
| lpOverlapped | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | ပယ်မယ့် I/O ရဲ့ OVERLAPPED။ `NULL` = ဒီ handle ရဲ့ အကုန်ပယ် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### ဆက်စပ် တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `ERROR_OPERATION_ABORTED` | `0x3E3 (995)` | I/O ပယ်ခံရလို့ ပြီးသွားတာ |
| `ERROR_NOT_FOUND` | `0x490 (1168)` | ပယ်စရာ pending I/O မရှိဘူး |
| `ERROR_IO_PENDING` | `0x3E5 (997)` | I/O လုပ်နေတုန်း |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `OVERLAPPED` | Async (overlapped) I/O တစ်ခု စထားကြောင်း မှတ်တဲ့ struct။ `Offset/OffsetHigh` = ဖိုင်နေရာ၊ `hEvent` = ပြီးရင် အကြောင်းကြားမယ့် event။ I/O မပြီးမချင်း struct နဲ့ buffer ကို မဖျက်/မရွှေ့ရ |
| `BOOL` | `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ် |

## Return value

အောင်မြင်ရင် `TRUE` (ပယ်ခိုင်းတာ လက်ခံတယ်၊ ပြီးသွားပြီလို့ မဆိုလိုဘူး)။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
/* timeout ဖြစ်လို့ ဖတ်နေတာ ပယ်လိုက် */
CancelIoEx(hFile, &ov);
/* completion ကို စောင့် - ပြီးမှ buffer လွှတ် */
DWORD bytes;
GetOverlappedResult(hFile, &ov, &bytes, TRUE);
```
