---
name: DisconnectNamedPipe
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Server ဘက်က လက်ရှိ client နဲ့ ချိတ်ဆက်မှုကို ဖြတ်လိုက်တာ။
  Pipe instance ကိုယ်တိုင်က ကျန်နေသေးလို့ နောက် client ကို
  ConnectNamedPipe နဲ့ ပြန်စောင့်လို့ရတယ်။
why_use: >-
  Client တစ်ယောက်နဲ့ စကားပြောပြီးတိုင်း ဒါနဲ့ ဖြတ်ပြီး နောက်တစ်ယောက်
  လက်ခံတယ်။ Pipe ကို လုံးဝ ပိတ်ချင်တာဆိုရင်တော့ CloseHandle သုံး။
related: [CreateNamedPipeW, ConnectNamedPipe, CloseHandle]
pitfalls:
  - "မဖတ်ရသေးတဲ့ data တွေ pipe ထဲ ကျန်နေရင် disconnect လုပ်လိုက်တာနဲ့ ပျောက်သွားတယ်။ Client က ဖတ်ပြီးမှ ဖြတ်။"
  - "Disconnect ပြီးရင် client ဘက်က ReadFile က ERROR_BROKEN_PIPE (109) ကျတယ် — client code မှာ ဒါကို ပုံမှန် အဆုံးသတ်အနေနဲ့ ကိုင်တွယ်ထား။"
keywords: [named pipe, disconnect, ချိတ်ဖြတ်, ERROR_BROKEN_PIPE]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DisconnectNamedPipe(
  HANDLE hNamedPipe
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hNamedPipe | <span class="sal sal-in">[in]</span> | HANDLE | CreateNamedPipeW က ပြန်ပေးတဲ့ server pipe handle |

## Values

**[dwOpenMode, dwPipeMode, nMaxInstances Values →](/gwapi/api/disconnectnamedpipe/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| **Instance** | Pipe နာမည်တစ်ခုတည်းရဲ့ server အဆုံး တစ်ခုချင်းစီ။ Client တစ်ယောက်စီက instance တစ်ခုစီ ယူတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
for (;;) {
    ConnectNamedPipe(hPipe, NULL);   /* client စောင့် */
    /* ... ReadFile / WriteFile နဲ့ စကားပြော ... */
    FlushFileBuffers(hPipe);         /* client ဖတ်ပြီးအောင် စောင့် */
    DisconnectNamedPipe(hPipe);      /* ဖြတ်၊ နောက်တစ်ယောက် စောင့် */
}
```
