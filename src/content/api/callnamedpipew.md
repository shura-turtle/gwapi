---
name: CallNamedPipeW
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Client ဘက်က တစ်ချက်တည်းနဲ့ pipe ကို ချိတ်၊ မေးခွန်း (data) ပို့၊
  အဖြေဖတ်၊ ဖြတ် — အားလုံးကို API တစ်ခုတည်းနဲ့ လုပ်ပေးတာ။
why_use: >-
  “မေးတစ်ခွန်း၊ ဖြေတစ်ခွန်း” ပုံစံ IPC အတွက် အလွယ်ဆုံးပဲ။ CreateFileW,
  WriteFile, ReadFile, CloseHandle လေးဆင့်ကို တစ်ဆင့် ချုံ့ပေးတယ်။
  အပြန်အလှန် အကြာကြီး စကားပြောရမယ်ဆိုရင်တော့ ကိုယ်တိုင် ချိတ်တာ ပိုကောင်းတယ်။
related: [CreateNamedPipeW, WaitNamedPipeW, TransactNamedPipe, CreateFileW]
pitfalls:
  - "Server pipe က message type (PIPE_TYPE_MESSAGE) ဖြစ်နေမှ ရတယ်။ Byte type pipe နဲ့ သုံးလို့မရဘူး။"
  - "အဖြေ buffer သေးရင် FALSE ပြန်ပြီး ERROR_MORE_DATA (234) ကျတယ် — အဖြေ တစ်ပိုင်း ရထားပြီးသားကို lpBytesRead က ပြောတယ်။"
  - "Pipe မအားသေးရင် nTimeOut အချိန်အထိ စောင့်တယ်။ NMPWAIT_WAIT_FOREVER ပေးရင် အကန့်အသတ်မရှိ စောင့်နေမယ်။"
keywords: [named pipe client, မေးဖြေ, CallNamedPipeA, IPC]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CallNamedPipeW(
  LPCWSTR lpNamedPipeName,
  LPVOID  lpInBuffer,
  DWORD   nInBufferSize,
  LPVOID  lpOutBuffer,
  DWORD   nOutBufferSize,
  LPDWORD lpBytesRead,
  DWORD   nTimeOut
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpNamedPipeName | <span class="sal sal-in">[in]</span> | LPCWSTR | Pipe နာမည်။ ပုံစံက `\\.\pipe\နာမည်` (တခြား စက်ဆိုရင် `\\စက်နာမည်\pipe\နာမည်`) |
| lpInBuffer | <span class="sal sal-in">[in]</span> | LPVOID | Server ဆီ ပို့မယ့် data (မေးခွန်း) |
| nInBufferSize | <span class="sal sal-in">[in]</span> | DWORD | ပို့မယ့် data အရွယ် (byte) |
| lpOutBuffer | <span class="sal sal-out">[out]</span> | LPVOID | အဖြေ လက်ခံမယ့် buffer |
| nOutBufferSize | <span class="sal sal-in">[in]</span> | DWORD | အဖြေ buffer အရွယ် (byte) |
| lpBytesRead | <span class="sal sal-out">[out]</span> | LPDWORD | တကယ် ရလိုက်တဲ့ အဖြေ byte အရေအတွက် ပြန်ပေးတယ် |
| nTimeOut | <span class="sal sal-in">[in]</span> | DWORD | Pipe အားတဲ့အထိ စောင့်မယ့် အချိန် (millisecond)။ `NMPWAIT_USE_DEFAULT_WAIT` ဆိုရင် server သတ်မှတ်ထားတဲ့ ပုံမှန်အချိန် |


## Values

**[dwOpenMode, dwPipeMode, nMaxInstances Values →](/gwapi/api/callnamedpipew/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသားရဲ့ လိပ်စာ။ API က ဖတ်ပဲဖတ်တယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `LPDWORD` | `DWORD` တန်ဖိုး ထည့်မယ့်နေရာရဲ့ လိပ်စာ။ API က အဖြေ ရေးပေးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း |
| **Buffer** | Data ခဏထည့်ထားတဲ့ memory နေရာ |

## Return value

အောင်မြင်ရင် `TRUE` နဲ့ အဖြေ buffer ထဲမှာ ရတယ်။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
char reply[256];
DWORD read = 0;
const char *msg = "ping";
if (CallNamedPipeW(L"\\\\.\\pipe\\mypipe",
                   (LPVOID)msg, (DWORD)strlen(msg) + 1,
                   reply, sizeof(reply), &read,
                   NMPWAIT_USE_DEFAULT_WAIT)) {
    printf("အဖြေ: %s\n", reply);
} else {
    printf("fail: %lu\n", GetLastError());
}
```

## Malicious usage

**Attacker view** — Pipe ကို ချိတ်ပြီး message ပို့၊ အဖြေစောင့်တာကို တစ်ခါတည်း လုပ်ပေးတဲ့ client-side API ဖြစ်လို့ lateral movement tool တွေက တခြားစက်က service/pipe ဆီ အမိန့်ပို့တဲ့ နေရာမှာ သုံးတယ် (T1021.002)။ ကိုယ့် process နှစ်ခုကြား C2 အမိန့် လွှဲပြောင်းတဲ့ နေရာမှာလည်း သုံးနိုင်တယ် (T1071)။

**Defender view** — Sysmon Event 18 (PipeConnected) မှာ network ကနေ ဝင်လာတဲ့ pipe ချိတ်ဆက်မှုတွေ၊ Security Event 5145 (share/pipe access) ပါ။

Defense — SMB နဲ့ admin share ဝင်ခွင့်ကို လိုအပ်တဲ့ စက်တွေအတွက်ပဲ ကန့်သတ်ထားပါ။
