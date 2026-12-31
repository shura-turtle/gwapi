---
name: GetOverlappedResult
dll: kernel32.dll
header: ioapiset.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Async I/O တစ်ခု ပြီးပြီလား စစ်တာ၊ လိုရင် ပြီးတဲ့အထိ စောင့်ပြီး byte အရေအတွက် ယူတာ။
why_use: >-
  Overlapped ReadFile/WriteFile စပြီးရင် အဖြေယူဖို့ အရိုးရှင်းဆုံး နည်းပဲ။ IOCP မသုံးတဲ့ async code မှာ ဒါနဲ့ စောင့်ကြတယ်။
related: [ReadFile, WriteFile, CancelIoEx, CreateIoCompletionPort]
pitfalls:
  - "bWait FALSE ပေးပြီး မပြီးသေးရင် FALSE + ERROR_IO_INCOMPLETE (996) — ဒါ error အကြီး မဟုတ်၊ နောက်မှ ပြန်စစ်။"
  - "bWait TRUE ပေးရင် ပြီးတဲ့အထိ thread ရပ်စောင့်တယ် — async လုပ်ထားတဲ့ အကျိုး ပျောက်သွားနိုင်တယ်၊ တခြားအလုပ် မရှိမှ သုံး။"
  - "OVERLAPPED ရဲ့ hEvent ကို ကိုယ်တိုင် ဆောက်ပေးထားရင် အဲဒီ event နဲ့ WaitForSingleObject လည်း စောင့်လို့ရတယ်။"
keywords: [overlapped, စောင့်, async အဖြေ]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetOverlappedResult(
  HANDLE       hFile,
  LPOVERLAPPED lpOverlapped,
  LPDWORD      lpNumberOfBytesTransferred,
  BOOL         bWait
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | I/O စထားတဲ့ handle |
| lpOverlapped | <span class="sal sal-in">[in]</span> | LPOVERLAPPED | I/O စတုန်းက သုံးခဲ့တဲ့ OVERLAPPED |
| lpNumberOfBytesTransferred | <span class="sal sal-out">[out]</span> | LPDWORD | တကယ် ဖတ်/ရေးရတဲ့ byte |
| bWait | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = ပြီးတဲ့အထိ စောင့်၊ `FALSE` = ချက်ချင်း စစ်ပြန် |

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
| `BOOL` | `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ် |

## Return value

အောင်မြင်ရင် `TRUE` + byte အရေအတွက်။ ကျရင်/မပြီးသေးရင် `FALSE` + `GetLastError()` (996 = မပြီးသေး)။

## Example

```c
OVERLAPPED ov = {0};
ov.hEvent = CreateEventW(NULL, TRUE, FALSE, NULL);
DWORD bytes = 0;
ReadFile(hFile, buf, sizeof(buf), NULL, &ov); /* async စ */
/* တခြားအလုပ် လုပ်ပြီး အဖြေယူ */
if (GetOverlappedResult(hFile, &ov, &bytes, TRUE))
    printf("got %lu bytes\n", bytes);
```
