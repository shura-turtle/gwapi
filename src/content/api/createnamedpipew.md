---
name: CreateNamedPipeW
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  နာမည်ရှိတဲ့ pipe (named pipe) တစ်ခုရဲ့ server ဘက် အဆုံးကို ဆောက်ပေးတာ။
  Pipe ဆိုတာ program နှစ်ခု အချင်းချင်း data ပို့/လက်ခံ လုပ်ဖို့
  Windows က ထားပေးတဲ့ လမ်းကြောင်းပဲ။ နာမည်ရှိလို့ တခြား program က
  အဲဒီနာမည်နဲ့ လာချိတ်လို့ရတယ်။
why_use: >-
  Program နှစ်ခုကြား စကားပြောဖို့ (IPC) အသုံးအများဆုံး နည်းတစ်ခုပဲ။
  Service နဲ့ သူ့ control program၊ app နဲ့ သူ့ helper process စသဖြင့်။
  Client ဘက်က CreateFileW နဲ့ pipe နာမည်ကို ဖွင့်ပြီး ချိတ်တယ်။
related: [ConnectNamedPipe, DisconnectNamedPipe, CreateFileW, ReadFile, WriteFile]
pitfalls:
  - "နာမည်ပုံစံက Example ထဲကလို pipe prefix နဲ့ စရမယ်။ နာမည်ချည်း ပေးရင် ကျတယ်။"
  - "ဒီ API က pipe ဆောက်ရုံပဲ — client လာချိတ်တာကို ConnectNamedPipe နဲ့ သီးသန့် စောင့်ရသေးတယ်။"
  - "nMaxInstances ကို PIPE_UNLIMITED_INSTANCES ပေးရင် client အများကြီး တပြိုင်နက် ချိတ်နိုင်တယ်။ တစ်ခုချင်းစီအတွက် CreateNamedPipeW ကို ထပ်ခေါ်ပြီး instance အသစ် ဆောက်ပေးရတယ်။"
  - "Security attributes NULL ပေးရင် ပုံမှန် အခွင့်ပဲ ရတယ် — တခြား user/session က client ချိတ်မရတာ ဖြစ်နိုင်တယ်။"
keywords: [named pipe, IPC, pipe ဆောက်, CreateNamedPipeA, program အချင်းချင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateNamedPipeW(
  LPCWSTR               lpName,
  DWORD                 dwOpenMode,
  DWORD                 dwPipeMode,
  DWORD                 nMaxInstances,
  DWORD                 nOutBufferSize,
  DWORD                 nInBufferSize,
  DWORD                 nDefaultTimeOut,
  LPSECURITY_ATTRIBUTES lpSecurityAttributes
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpName | <span class="sal sal-in">[in]</span> | LPCWSTR | Pipe နာမည်။ ပုံစံက `\\.\pipe\နာမည်` |
| dwOpenMode | <span class="sal sal-in">[in]</span> | DWORD | ဖတ်မယ်/ရေးမယ် — `PIPE_ACCESS_DUPLEX` (နှစ်ဖက်လုံး)၊ `PIPE_ACCESS_INBOUND` (လက်ခံပဲ)၊ `PIPE_ACCESS_OUTBOUND` (ပို့ပဲ)။ Async လိုရင် `FILE_FLAG_OVERLAPPED` တွဲ |
| dwPipeMode | <span class="sal sal-in">[in]</span> | DWORD | `PIPE_TYPE_MESSAGE` ဆိုရင် စာတိုတစ်စောင်ချင်း ခွဲပို့တယ်၊ `PIPE_TYPE_BYTE` ဆိုရင် data စီးကြောင်း အနေနဲ့ ပို့တယ်။ `PIPE_WAIT` / `PIPE_NOWAIT` လည်း ဒီမှာ |
| nMaxInstances | <span class="sal sal-in">[in]</span> | DWORD | တပြိုင်နက် ချိတ်နိုင်တဲ့ client အများဆုံး အရေအတွက်။ `PIPE_UNLIMITED_INSTANCES` (255) လည်း ရတယ် |
| nOutBufferSize | <span class="sal sal-in">[in]</span> | DWORD | ပို့ဖို့ buffer အရွယ် (byte)။ 0 ဆိုရင် ပုံမှန်တန်ဖိုး |
| nInBufferSize | <span class="sal sal-in">[in]</span> | DWORD | လက်ခံဖို့ buffer အရွယ် (byte)။ 0 ဆိုရင် ပုံမှန်တန်ဖိုး |
| nDefaultTimeOut | <span class="sal sal-in">[in]</span> | DWORD | WaitNamedPipeW က စောင့်တဲ့ ပုံမှန်အချိန် (millisecond) |
| lpSecurityAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | ပုံမှန် `NULL`။ ဘယ်သူ ချိတ်ခွင့်ရှိလဲ သတ်မှတ်ချင်မှ သုံး |

## Values

**[dwOpenMode, dwPipeMode, nMaxInstances Values →](/gwapi/api/createnamedpipew/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Pipe** | Program နှစ်ခုကြား data စီးသွားတဲ့ လမ်းကြောင်း။ တစ်ဖက်က WriteFile နဲ့ ရေး၊ တစ်ဖက်က ReadFile နဲ့ ဖတ် |
| **IPC** | Inter-Process Communication — program အချင်းချင်း စကားပြောတာ |
| **Server / Client** | Pipe ဆောက်ပြီး စောင့်နေသူက server၊ နာမည်နဲ့ လာချိတ်သူက client |
| `HANDLE` | Windows ကပေးတဲ့ handle။ Pipe ကိုယ်တိုင်မဟုတ် — ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPCWSTR` | Unicode စာသားရဲ့ လိပ်စာ။ API က ဖတ်ပဲဖတ်တယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း။ Flag တွေမှာ သုံးတယ် |
| **Buffer** | Data ခဏထည့်ထားတဲ့ memory နေရာ |

## Return value

အောင်မြင်ရင် pipe handle ပြန်ရတယ်။ ကျရင် `INVALID_HANDLE_VALUE` + `GetLastError()`။ သုံးပြီးရင် `CloseHandle` နဲ့ ပိတ်ရတယ်။

## Example

```c
HANDLE hPipe = CreateNamedPipeW(
    L"\\\\.\\pipe\\mypipe",
    PIPE_ACCESS_DUPLEX,
    PIPE_TYPE_MESSAGE | PIPE_READMODE_MESSAGE | PIPE_WAIT,
    PIPE_UNLIMITED_INSTANCES,
    4096, 4096, 0, NULL);
if (hPipe == INVALID_HANDLE_VALUE) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* client လာချိတ်တာ စောင့် */
ConnectNamedPipe(hPipe, NULL);
/* အခု ReadFile / WriteFile သုံးလို့ရပြီ */
```

## Malicious usage

**Attacker view** — Named pipe ဆိုတာ process အချင်းချင်း စကားပြောတဲ့ လမ်းကြောင်းဖြစ်လို့ တိုက်ခိုက်သူတွေက C2 (command and control) ဆက်သွယ်မှုနဲ့ lateral movement မှာ သုံးတယ် (Application Layer Protocol, T1071)။ နာမည်ကြီး ပုံစံကတော့ PsExec-style နည်းလမ်းပါ — တခြားစက်မှာ service တစ်ခု တင်ပြီး named pipe ကနေ အမိန့်ပို့/အဖြေယူ လုပ်တာမျိုး (SMB/Windows Admin Shares, T1021.002)။ Pipe နာမည်တွေက ပုံမှန် program နာမည်လိုမျိုး ဟန်ဆောင်ထားတတ်တယ်။

**Defender view** — Sysmon Event 17 (PipeCreated) မှာ ထူးဆန်းတဲ့ pipe နာမည်တွေ၊ Security Event 7045/4697 (service အသစ် တင်တာ) နဲ့ တွဲဖြစ်နေတာမျိုးပါ။

Defense — Sysmon 17/18 ကို ဖွင့်ထားပြီး pipe နာမည်အသစ်တွေကို baseline နဲ့ တိုက်စစ်ပါ။
