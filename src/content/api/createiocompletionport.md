---
name: CreateIoCompletionPort
dll: kernel32.dll
header: ioapiset.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  I/O completion port ဆောက်တာ၊ ဒါမှမဟုတ် ဖိုင်/pipe/socket handle ကို port နဲ့ ချိတ်ပေးတာ။ Async I/O ပြီးရင် အကြောင်းကြားချက်တွေ ဒီ port မှာ စုလာတယ်။
why_use: >-
  Client အများကြီးကို thread နည်းနည်းနဲ့ ကိုင်တွယ်ဖို့ Windows ရဲ့ အကောင်းဆုံး နည်းပဲ — server တွေ၊ network app တွေ သုံးတယ်။ I/O တစ်ခုချင်း စောင့်နေစရာမလိုဘဲ ပြီးတာတွေပဲ port ကနေ ထုတ်ယူတယ်။
related: [GetQueuedCompletionStatus, PostQueuedCompletionStatus, ReadFile, WriteFile, CreateFileW]
pitfalls:
  - "Handle ကို FILE_FLAG_OVERLAPPED နဲ့ ဖွင့်ထားမှ port နဲ့ ချိတ်လို့ရတယ်။"
  - "တစ်ခါ port နဲ့ ချိတ်ပြီးရင် ဖြုတ်လို့မရဘူး — handle ပိတ်မှ ပြတ်တယ်။"
  - "NumberOfConcurrentThreads က 0 ဆိုရင် CPU core အရေအတွက်အတိုင်း။ အရမ်းများထားရင် thread တွေ အချင်းချင်း လုနေရတယ်။"
  - "CompletionKey က ကိုယ်သတ်မှတ်တဲ့ မှတ်သားကိန်း (pointer လည်း ရတယ်) — ဘယ် client/ဖိုင်လဲ ခွဲဖို့ သုံးတယ်။"
keywords: [IOCP, completion port, async, server]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateIoCompletionPort(
  HANDLE    FileHandle,
  HANDLE    ExistingCompletionPort,
  ULONG_PTR CompletionKey,
  DWORD     NumberOfConcurrentThreads
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | ချိတ်မယ့် ဖိုင်/pipe/socket handle။ Port အသစ်ဆောက်ရုံဆို `INVALID_HANDLE_VALUE` |
| ExistingCompletionPort | <span class="sal sal-in">[in]</span> | HANDLE | ရှိပြီးသား port။ အသစ်ဆောက်ရင် `NULL` |
| CompletionKey | <span class="sal sal-in">[in]</span> | ULONG_PTR | ဒီ handle အတွက် မှတ်သားကိန်း — ပြီးရင် ပြန်ပါလာမယ် |
| NumberOfConcurrentThreads | <span class="sal sal-in">[in]</span> | DWORD | တပြိုင်နက် run ခွင့်ရတဲ့ thread အရေအတွက်။ 0 = CPU core အရေအတွက် |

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
| **IOCP** | I/O Completion Port — async I/O ပြီးကြောင်း အကြောင်းကြားချက်တွေ စုတဲ့ တန်းစီစနစ် |
| `ULONG_PTR` | Pointer အရွယ်အစားရှိတဲ့ ကိန်း။ မှတ်သားတန်ဖိုး/pointer ထည့်ဖို့ |

## Return value

အောင်မြင်ရင် port handle ပြန်ရတယ်။ ကျရင် `NULL` + `GetLastError()`။ သုံးပြီးရင် `CloseHandle` နဲ့ ပိတ်။

## Example

```c
/* port အသစ် ဆောက် */
HANDLE hPort = CreateIoCompletionPort(INVALID_HANDLE_VALUE, NULL, 0, 0);
/* ဖိုင် handle ကို port နဲ့ ချိတ် (key = client pointer) */
CreateIoCompletionPort(hFile, hPort, (ULONG_PTR)client, 0);
/* အခု ReadFile overlapped စရင် ပြီးတဲ့အခါ port မှာ ပေါ်လာမယ် */
```
