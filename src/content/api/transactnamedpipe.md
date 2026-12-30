---
name: TransactNamedPipe
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  ချိတ်ပြီးသား pipe ပေါ်မှာ data တစ်ခါပို့၊ အဖြေ တစ်ခါဖတ် —
  နှစ်ဆင့်ကို API တစ်ခုတည်းနဲ့ လုပ်ပေးတာ။ WriteFile + ReadFile
  အတွဲကို ချုံ့ထားတာ။
why_use: >-
  မေးတစ်ခွန်း ဖြေတစ်ခွန်း ပုံစံ အပြန်အလှန် စကားပြောရတဲ့ client/server
  တွေမှာ code တိုသွားတယ်။ CallNamedPipeW နဲ့ ကွာတာက ဒါက ချိတ်ပြီးသား
  handle ပေါ်မှာ သုံးတာ၊ ချိတ်ဆက်မှု မဖြတ်ဘူး — ဆက်မေးလို့ရတယ်။
related: [CallNamedPipeW, CreateNamedPipeW, ReadFile, WriteFile]
pitfalls:
  - "Pipe က message type ဖြစ်ရမယ်၊ client ဘက်ကလည်း message read mode (PIPE_READMODE_MESSAGE) ထားရမယ်။ Byte mode နဲ့ သုံးရင် ကျတယ်။"
  - "အဖြေ buffer သေးရင် ERROR_MORE_DATA (234) ကျပြီး ကျန်တဲ့ အပိုင်းကို ReadFile နဲ့ ဆက်ဖတ်ရတယ်။"
keywords: [named pipe, မေးဖြေ, transact, IPC]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL TransactNamedPipe(
  HANDLE       hNamedPipe,
  LPVOID       lpInBuffer,
  DWORD        nInBufferSize,
  LPVOID       lpOutBuffer,
  DWORD        nOutBufferSize,
  LPDWORD      lpBytesRead,
  LPOVERLAPPED lpOverlapped
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hNamedPipe | HANDLE | ချိတ်ပြီးသား pipe handle (server ဘက်ရော client ဘက်ရော ရတယ်) |
| lpInBuffer | LPVOID | ပို့မယ့် data |
| nInBufferSize | DWORD | ပို့မယ့် data အရွယ် (byte) |
| lpOutBuffer | LPVOID | အဖြေ လက်ခံမယ့် buffer |
| nOutBufferSize | DWORD | အဖြေ buffer အရွယ် (byte) |
| lpBytesRead | LPDWORD | တကယ် ရလိုက်တဲ့ အဖြေ byte အရေအတွက် ပြန်ပေးတယ် |
| lpOverlapped | LPOVERLAPPED | Async လိုရင် struct လိပ်စာ၊ မလိုရင် `NULL` |

## တန်ဖိုးများ

**[dwOpenMode, dwPipeMode, nMaxInstances တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/transactnamedpipe/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `LPDWORD` | `DWORD` တန်ဖိုး ထည့်မယ့်နေရာရဲ့ လိပ်စာ။ API က အဖြေ ရေးပေးတယ် |
| `LPOVERLAPPED` | Async I/O အတွက် struct ရဲ့ လိပ်စာ။ ပုံမှန် `NULL` |
| `DWORD` | 32-bit အပေါင်းကိန်း |

## Return value

အောင်မြင်ရင် `TRUE` နဲ့ အဖြေ ရတယ်။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
/* hPipe က CreateFileW နဲ့ ချိတ်ပြီးသား client handle */
char reply[256];
DWORD read = 0;
const char *msg = "status?";
if (TransactNamedPipe(hPipe, (LPVOID)msg, (DWORD)strlen(msg) + 1,
                      reply, sizeof(reply), &read, NULL)) {
    printf("အဖြေ: %s\n", reply);
}
/* handle မပိတ်သေးဘဲ နောက်တစ်ခွန်း ဆက်မေးလို့ရတယ် */
```
