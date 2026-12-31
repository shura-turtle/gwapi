---
name: PostQueuedCompletionStatus
dll: kernel32.dll
header: ioapiset.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Completion port ထဲကို ကိုယ်တိုင် အကြောင်းကြားချက် တစ်ခု ထည့်ပေးတာ — တကယ့် I/O မဟုတ်ဘဲ worker thread ကို နိုးဖို့။
why_use: >-
  Worker thread တွေကို ရပ်ခိုင်းဖို့ (အထူး� key နဲ့ ပို့ပြီး loop ထွက်)၊ ဒါမှမဟုတ် ကိုယ့်အလုပ်တွေကိုလည်း I/O ပြီးတာနဲ့ တစ်တန်းတည်း စီဖို့ သုံးတယ်။
related: [CreateIoCompletionPort, GetQueuedCompletionStatus]
pitfalls:
  - "Worker တစ်ခုချင်းစီကို ရပ်ခိုင်းချင်ရင် thread အရေအတွက်အတိုင်း တစ်ခါစီ post လုပ်ရတယ် — တစ်ခုတည်းက thread တစ်ခုပဲ နိုးတယ်။"
  - "lpOverlapped ကို NULL ပေးပြီး အထူး key သုံးရင် worker က တကယ့် I/O နဲ့ ခွဲလို့ရတယ်။"
keywords: [IOCP, post, နိုး, ရပ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL PostQueuedCompletionStatus(
  HANDLE       CompletionPort,
  DWORD        dwNumberOfBytesTransferred,
  ULONG_PTR    dwCompletionKey,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| CompletionPort | <span class="sal sal-in">[in]</span> | HANDLE | Port handle |
| dwNumberOfBytesTransferred | <span class="sal sal-in">[in]</span> | DWORD | Worker ကို ပြောချင်တဲ့ byte ကိန်း (ကိုယ်သတ်မှတ်) |
| dwCompletionKey | <span class="sal sal-in">[in]</span> | ULONG_PTR | မှတ်သားကိန်း — ဥပမာ ရပ်ခိုင်းတဲ့ အထူး key |
| lpOverlapped | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | ပုံမှန်ဆို `NULL` (တကယ့် I/O မဟုတ်ကြောင်း ပြဖို့) |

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
| **Worker thread** | Port ကနေ အလုပ်စောင့်ယူတဲ့ thread |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
#define KEY_QUIT 0xDEAD
/* worker တွေကို ရပ်ခိုင်း - thread တစ်ခုကို တစ်ခါ */
for (int i = 0; i < nWorkers; i++)
    PostQueuedCompletionStatus(hPort, 0, KEY_QUIT, NULL);
```
