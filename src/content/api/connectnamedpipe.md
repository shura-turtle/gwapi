---
name: ConnectNamedPipe
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Server ဘက်က client လာချိတ်တဲ့အထိ စောင့်ပေးတာ။ Client ချိတ်ပြီးမှ
  pipe ပေါ်မှာ ReadFile / WriteFile လုပ်လို့ရတယ်။
why_use: >-
  CreateNamedPipeW က pipe ဆောက်ရုံပဲ။ တကယ် စကားစပြောဖို့ client
  ရောက်လာတဲ့အထိ ဒီ API နဲ့ စောင့်ရတယ်။ Client တစ်ယောက် ပြီးသွားရင်
  DisconnectNamedPipe လုပ်ပြီး နောက်တစ်ယောက် ပြန်စောင့်တယ်။
related: [CreateNamedPipeW, DisconnectNamedPipe, ReadFile, WriteFile]
pitfalls:
  - "Client က ကိုယ်မစောင့်ခင် အရင် ချိတ်ပြီးသားဆိုရင် FALSE ပြန်ပြီး GetLastError က ERROR_PIPE_CONNECTED (535) ဖြစ်တယ် — ဒါက ကျရှုံးတာ မဟုတ်ဘူး၊ ချိတ်ပြီးသားလို့ ဆိုလိုတာ။ ဒီကိစ္စကို success လို သဘောထားရတယ်။"
  - "lpOverlapped NULL ပေးရင် client မလာမချင်း ဒီနေရာမှာ ရပ်စောင့်နေတယ်။ တခြားအလုပ် လုပ်ချင်ရင် overlapped (async) သုံး။"
keywords: [named pipe, client စောင့်, ERROR_PIPE_CONNECTED]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL ConnectNamedPipe(
  HANDLE       hNamedPipe,
  LPOVERLAPPED lpOverlapped
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hNamedPipe | <span class="sal sal-in">[in]</span> | HANDLE | CreateNamedPipeW က ပြန်ပေးတဲ့ server pipe handle |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPOVERLAPPED | Async စောင့်ချင်ရင် `OVERLAPPED` struct လိပ်စာ၊ ရပ်စောင့်ချင်ရင် `NULL` |


## Values

**[dwOpenMode, dwPipeMode, nMaxInstances Values →](/gwapi/api/connectnamedpipe/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPOVERLAPPED` | Async I/O အတွက် struct ရဲ့ လိပ်စာ။ “မစောင့်ဘဲ နောက်မှ အကြောင်းကြား” လို့ ပြောတဲ့ နည်း |
| **Async** | အလုပ် စထားပြီး မပြီးသေးခင် တခြားအလုပ် ဆက်လုပ်တာ |
| `BOOL` | မှန်/မှား တန်ဖိုး |

## Return value

ချိတ်ပြီးရင် `TRUE`။ `FALSE` ဆိုရင် `GetLastError()` စစ် — `ERROR_PIPE_CONNECTED` (535) ဆိုရင် client အရင် ချိတ်ပြီးသား၊ ဆက်လုပ်လို့ရတယ်။

## Example

```c
BOOL ok = ConnectNamedPipe(hPipe, NULL);
if (!ok && GetLastError() != ERROR_PIPE_CONNECTED) {
    printf("connect fail: %lu\n", GetLastError());
    return 1;
}
/* client ချိတ်ပြီးပြီ — ReadFile(hPipe, ...) စလို့ရပြီ */
```

## Malicious usage

**Attacker view** — Pipe server ဘက်က client ချိတ်လာတာကို စောင့်တဲ့ API ဖြစ်လို့ C2 server အဖြစ် စောင့်နေတဲ့ implant တွေမှာ သုံးတယ် — တခြားစက် ဒါမှမဟုတ် တခြား process က pipe ကနေ ချိတ်လာမှ အမိန့်လက်ခံပြီး run တဲ့ သဘောပါ (T1071)။ PsExec-style lateral movement မှာလည်း service ဘက်က ဒီနည်းနဲ့ စောင့်နေတတ်တယ် (T1021.002)။

**Defender view** — Sysmon Event 18 (PipeConnected) မှာ မမျှော်လင့်တဲ့ process တွေ ချိတ်ဆက်နေတာ၊ Sysmon 17 နဲ့ တွဲကြည့်ရင် ဘယ်သူက pipe လုပ်ပြီး ဘယ်သူက ချိတ်လဲ ရှင်းပါတယ်။

Defense — Sysmon 17/18 log ကို SIEM ထဲ ပို့ထားပြီး ပုံမှန်မဟုတ်တဲ့ pipe ဆက်သွယ်မှုကို alert တင်ပါ။
