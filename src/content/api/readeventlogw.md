---
name: ReadEventLogW
dll: advapi32.dll
header: winbase.h
category: event-log
status: documented
min_windows: Windows XP+
summary: >-
  ဖွင့်ထားတဲ့ event log ကနေ record တွေကို buffer ထဲ ဖတ်ထည့်တယ်။
  Record တစ်ခုချင်းစီက EVENTLOGRECORD struct ပုံစံနဲ့ ဆက်တိုက် ပါတယ်။
why_use: >-
  Log ထဲက event တွေကို program ထဲကနေ စစ်ချင်/ရှာချင်ရင် သုံးတယ်။ အသစ်ရေးမယ်ဆို EvtQuery + EvtRender က ပိုလွယ်တယ်။
related: [OpenEventLogW, EvtQuery, EvtRender, GetNumberOfEventLogRecords]
pitfalls:
  - "Buffer သေးရင် ERROR_INSUFFICIENT_BUFFER (122) ကျပြီး pnMinNumberOfBytesNeeded မှာ လိုတဲ့အရွယ် ပြန်ပေးတယ် — အဲဒီအရွယ်နဲ့ ပြန်ခေါ်။"
  - "Record အရွယ်က မတူဘူး (စာသား ပါတဲ့အလိုက်) — Length field ကို ကြည့်ပြီး နောက် record ကို ခုန်ရတယ်။"
  - "ဖတ်စရာ ကုန်ရင် ERROR_HANDLE_EOF (38) — ဒါက error အစစ် မဟုတ်ဘူး၊ အဆုံးရောက်တာ။"
keywords: [event log, log ဖတ်, EVENTLOGRECORD]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL ReadEventLogW(
  HANDLE  hEventLog,
  DWORD   dwReadFlags,
  DWORD   dwRecordOffset,
  LPVOID  lpBuffer,
  DWORD   nNumberOfBytesToRead,
  DWORD*  pnBytesRead,
  DWORD*  pnMinNumberOfBytesNeeded
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hEventLog | <span class="sal sal-in">[in]</span> | HANDLE | OpenEventLogW က ရတဲ့ log handle |
| dwReadFlags | <span class="sal sal-in">[in]</span> | DWORD | ဖတ်ပုံ flag တွေ (`|` နဲ့ တွဲ) — အောက် values ကြည့် |
| dwRecordOffset | <span class="sal sal-in">[in]</span> | DWORD | SEEK_READ ဆိုရင် စဖတ်မယ့် record နံပါတ်။ SEQUENTIAL ဆိုရင် 0 |
| lpBuffer | <span class="sal sal-out">[out]</span> | LPVOID | Record တွေ ထည့်ပေးမယ့် buffer |
| nNumberOfBytesToRead | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ် (byte နဲ့) |
| pnBytesRead | <span class="sal sal-out">[out]</span> | PDWORD | တကယ်ဖတ်လိုက်တဲ့ byte အရေအတွက် |
| pnMinNumberOfBytesNeeded | <span class="sal sal-out">[out]</span> | PDWORD | Buffer သေးရင် အနည်းဆုံး လိုတဲ့ အရွယ် ပြန်ထည့်ပေးတယ် |

## Values

**[dwReadFlags Values →](/gwapi/api/readeventlogw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |
| `LPVOID` | ဘယ် data အမျိုးအစားကိုမဆို ညွှန်နိုင်တဲ့ pointer။ အမျိုးအစားကို API ကိုယ်တိုင် သိထားတယ် |
| `PDWORD` | DWORD တစ်ခုရဲ့ လိပ်စာ။ API က ရလဒ်ကိန်းကို အဲဒီနေရာမှာ ရေးထည့်ပေးတယ် (out parameter) |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` — `ERROR_HANDLE_EOF` (38) က အဆုံးရောက်တာ၊ `ERROR_INSUFFICIENT_BUFFER` (122) က buffer သေးတာ။

## Example

```c
BYTE buf[65536];
DWORD read, need;
BOOL ok = ReadEventLogW(hLog,
    EVENTLOG_BACKWARDS_READ | EVENTLOG_SEQUENTIAL_READ,
    0, buf, sizeof(buf), &read, &need);
if (ok) {
    EVENTLOGRECORD* rec = (EVENTLOGRECORD*)buf;
    printf("newest EventID: %lu\n", rec->EventID & 0xFFFF);
}
```
