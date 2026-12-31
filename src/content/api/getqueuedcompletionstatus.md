---
name: GetQueuedCompletionStatus
dll: kernel32.dll
header: ioapiset.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Completion port ကနေ ပြီးသွားတဲ့ I/O အကြောင်းကြားချက် တစ်ခုကို ထုတ်ယူတာ။ မရှိရင် စောင့်နေတယ်။
why_use: >-
  IOCP server ရဲ့ worker thread တွေက ဒါကို loop ပတ်ခေါ်နေတယ် — I/O ပြီးတိုင်း တစ်ခုထွက်လာပြီး ဆက်လုပ်တယ်။ CPU မစားဘဲ စောင့်နိုင်တယ်။
related: [CreateIoCompletionPort, PostQueuedCompletionStatus, GetOverlappedResult, ReadFile]
pitfalls:
  - "FALSE ပြန်တိုင်း အကုန်ကျတာ မဟုတ်ဘူး — lpOverlapped မဟုတ် NULL ဆိုရင် I/O တစ်ခုက error နဲ့ ပြီးသွားတာ၊ အဲဒီ client ကို ရှင်းပြီး ဆက် loop ပတ်ရတယ်။ lpOverlapped NULL + FALSE ဆိုမှ တကယ် ကျတာ/timeout။"
  - "Timeout က millisecond။ INFINITE ပေးရင် ထာဝရ စောင့်တယ်။"
  - "PostQueuedCompletionStatus နဲ့ ကိုယ်တိုင် ထည့်ထားတဲ့ အကြောင်းကြားချက်လည်း ဒီက ထွက်လာတယ် — worker တွေကို ရပ်ခိုင်းဖို့ သုံးကြတယ်။"
keywords: [IOCP, dequeue, worker, စောင့်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetQueuedCompletionStatus(
  HANDLE       CompletionPort,
  LPDWORD      lpNumberOfBytesTransferred,
  PULONG_PTR   lpCompletionKey,
  LPOVERLAPPED *lpOverlapped,
  DWORD        dwMilliseconds
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| CompletionPort | <span class="sal sal-in">[in]</span> | HANDLE | Port handle |
| lpNumberOfBytesTransferred | <span class="sal sal-out">[out]</span> | LPDWORD | ပြီးသွားတဲ့ I/O ရဲ့ byte အရေအတွက် |
| lpCompletionKey | <span class="sal sal-out">[out]</span> | PULONG_PTR | Handle ချိတ်တုန်းက ပေးခဲ့တဲ့ မှတ်သားကိန်း |
| lpOverlapped | <span class="sal sal-out">[out]</span> | LPOVERLAPPED* | I/O စတုန်းက သုံးခဲ့တဲ့ OVERLAPPED ရဲ့ လိပ်စာ |
| dwMilliseconds | <span class="sal sal-in">[in]</span> | DWORD | စောင့်မယ့် အချိန် (ms)။ `INFINITE` = ထာဝရ |

## Values

**[INVALID_*, ERROR_*, FILE_*, WAIT_* Values →](/gwapi/api/getqueuedcompletionstatus/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `OVERLAPPED` | Async (overlapped) I/O တစ်ခု စထားကြောင်း မှတ်တဲ့ struct။ `Offset/OffsetHigh` = ဖိုင်နေရာ၊ `hEvent` = ပြီးရင် အကြောင်းကြားမယ့် event။ I/O မပြီးမချင်း struct နဲ့ buffer ကို မဖျက်/မရွှေ့ရ |
| **Worker thread** | အလုပ်စောင့်ယူပြီး လုပ်ပေးတဲ့ thread အစု |

## Return value

အောင်မြင်ရင် `TRUE`။ I/O error နဲ့ ပြီးရင် `FALSE` ဒါပေမယ့် lpOverlapped မှာ တန်ဖိုးပါတယ်။ Timeout/ကျရင် `FALSE` + lpOverlapped `NULL` + `GetLastError()`။

## Example

```c
DWORD bytes; ULONG_PTR key; LPOVERLAPPED ov;
while (1) {
    BOOL ok = GetQueuedCompletionStatus(hPort, &bytes, &key, &ov, INFINITE);
    if (!ok && ov == NULL) break;      /* တကယ် ကျတာ */
    if (!ok) { /* ဒီ client ရဲ့ I/O error - ရှင်းပြီး ဆက်သွား */ continue; }
    /* key = client, bytes = ရတဲ့ data ပမာဏ */
}
```
