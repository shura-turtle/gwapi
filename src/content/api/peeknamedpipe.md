---
name: PeekNamedPipe
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Pipe ထဲက data ကို မထုတ်ဘဲ ချောင်းကြည့်တာ — ဘယ်လောက် ရောက်နေပြီလဲ၊ ဘာတွေ ပါလဲ အရင် ကြည့်တာ။
why_use: >-
  Data ရှိမရှိ မစောင့်ဘဲ စစ်ချင်ရင်၊ ဒါမှမဟုတ် message အရွယ်အစား သိပြီးမှ buffer ဆောက်ချင်ရင် သုံးတယ်။ ReadFile လို data ကို ဖယ်မပစ်ဘူး။
related: [CreateNamedPipeW, GetNamedPipeInfo, ReadFile, ConnectNamedPipe]
pitfalls:
  - "Peek ပြီးရင် data က pipe ထဲမှာ ကျန်နေသေးတယ် — ReadFile နဲ့ ထပ်ဖတ်မှ ထွက်တယ်။"
  - "Buffer သေးရင် ERROR_MORE_DATA (234) ကျပေမယ့် lpBytesLeftThisMessage မှာ ကျန်တဲ့ ပမာဏ ပါလာတယ်။"
  - "Anonymous pipe မှာလည်း သုံးလို့ရတယ်၊ named pipe တင် မဟုတ်ဘူး။"
  - "Client မချိတ်ရသေးရင် / ပြတ်သွားရင် ERROR_BROKEN_PIPE (109) လာနိုင်တယ်။"
keywords: [peek, ချောင်းကြည့်, pipe data ရှိ]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL PeekNamedPipe(
  HANDLE  hNamedPipe,
  LPVOID  lpBuffer,
  DWORD   nBufferSize,
  LPDWORD lpBytesRead,
  LPDWORD lpTotalBytesAvail,
  LPDWORD lpBytesLeftThisMessage
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hNamedPipe | HANDLE | Pipe handle |
| lpBuffer | LPVOID | ချောင်းကြည့်တဲ့ data ထည့်ဖို့ (မလိုရင် NULL) |
| nBufferSize | DWORD | Buffer အရွယ် |
| lpBytesRead | LPDWORD | တကယ် ကူးရတဲ့ byte |
| lpTotalBytesAvail | LPDWORD | Pipe ထဲမှာ စုစုပေါင်း ရှိတဲ့ byte |
| lpBytesLeftThisMessage | LPDWORD | ဒီ message ထဲ ကျန်တဲ့ byte (message mode) |

## တန်ဖိုးများ

**[Pipe flag တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/peeknamedpipe/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Pipe** | Program နှစ်ခုကြား data စီးသွားတဲ့ လမ်းကြောင်း။ တစ်ဖက်က WriteFile၊ တစ်ဖက်က ReadFile |
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (buffer) |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — အဖြေ ရေးပေးဖို့ |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()` (234 = ကျန်သေး၊ 109 = တစ်ဖက် ပိတ်သွားပြီ)။

## Example

```c
DWORD avail = 0;
if (PeekNamedPipe(hPipe, NULL, 0, NULL, &avail, NULL) && avail > 0) {
    printf("%lu bytes waiting\n", avail);
    /* အခု ReadFile နဲ့ တကယ်ဖတ် */
}
```
