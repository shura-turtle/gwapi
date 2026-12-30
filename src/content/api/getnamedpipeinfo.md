---
name: GetNamedPipeInfo
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Pipe ရဲ့ အချက်အလက် — server ဘက်လား client ဘက်လား၊ message ပုံစံလား byte ပုံစံလား၊ buffer အရွယ်တွေ၊ instance အများဆုံး — ပြောပေးတာ။
why_use: >-
  သူများပေးတဲ့ pipe handle က ဘာအမျိုးအစားလဲ စစ်ဖို့၊ ဒါမှမဟုတ် ကိုယ်ဆောက်ထားတာ မှန်မမှန် အတည်ပြုဖို့။
related: [CreateNamedPipeW, PeekNamedPipe, ConnectNamedPipe]
pitfalls:
  - "lpFlags က bit ပေါင်းထားတာ — (flags & PIPE_SERVER_END) စစ်မှ server ဟုတ်မဟုတ် သိရတယ်။ တန်ဖိုးတစ်ခုတည်းနဲ့ == နှိုင်းရင် မှားမယ်။"
  - "မလိုတဲ့ output ကို NULL ပေးလို့ရတယ်။"
  - "ဒါက pipe ရဲ့ ပုံစံပဲ ပြောတယ်၊ data ဘယ်လောက်ရှိလဲ မပြောဘူး — အဲဒါ PeekNamedPipe။"
keywords: [pipe info, server client, message byte]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetNamedPipeInfo(
  HANDLE  hNamedPipe,
  LPDWORD lpFlags,
  LPDWORD lpOutBufferSize,
  LPDWORD lpInBufferSize,
  LPDWORD lpMaxInstances
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hNamedPipe | HANDLE | Pipe handle |
| lpFlags | LPDWORD | PIPE_* flag တွေ (အောက်ဇယား) |
| lpOutBufferSize | LPDWORD | ပို့ဖို့ buffer အရွယ် |
| lpInBufferSize | LPDWORD | လက်ခံဖို့ buffer အရွယ် |
| lpMaxInstances | LPDWORD | Instance အများဆုံး အရေအတွက် |

## တန်ဖိုးများ

**[Pipe flag တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/getnamedpipeinfo/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Pipe** | Program နှစ်ခုကြား data စီးသွားတဲ့ လမ်းကြောင်း။ တစ်ဖက်က WriteFile၊ တစ်ဖက်က ReadFile |
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — အဖြေ ရေးပေးဖို့။ မလိုရင် `NULL` |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
DWORD flags = 0, outSize = 0, inSize = 0, maxInst = 0;
if (GetNamedPipeInfo(hPipe, &flags, &outSize, &inSize, &maxInst)) {
    printf("server=%d message=%d out=%lu in=%lu max=%lu\n",
           (flags & PIPE_SERVER_END) != 0,
           (flags & PIPE_TYPE_MESSAGE) != 0, outSize, inSize, maxInst);
}
```
