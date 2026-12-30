---
name: WaitNamedPipeW
dll: kernel32.dll
header: namedpipeapi.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Pipe တစ်ခု အားလာတဲ့အထိ (client ချိတ်လို့ရတဲ့ instance ရှိလာတဲ့အထိ)
  စောင့်ပေးတာ။ Client ဘက်က သုံးတဲ့ API ပဲ။
why_use: >-
  CreateFileW နဲ့ pipe ဖွင့်ကြည့်လို့ ERROR_PIPE_BUSY (231) ကျရင်
  server instance အားလုံး အလုပ်ရှုပ်နေတာ။ ခဏစောင့်ပြီး ပြန်ကြိုးစားဖို့
  ဒီ API သုံးတယ်။ Service စတင်နေတုန်း pipe မပေါ်သေးရင်လည်း စောင့်လို့ရတယ်။
related: [CreateNamedPipeW, CallNamedPipeW, CreateFileW]
pitfalls:
  - "ဒီ API က စောင့်ရုံပဲ — တကယ် ချိတ်တာ မဟုတ်ဘူး။ TRUE ပြန်လာပြီးရင် CreateFileW နဲ့ ကိုယ်တိုင် ဖွင့်ရသေးတယ်။ စောင့်နေတုန်း တခြား client က ဝင်ယူသွားရင် ပြန် busy ဖြစ်နိုင်လို့ loop နဲ့ ပြန်ကြိုးစားရတတ်တယ်။"
  - "Pipe ကိုယ်တိုင် မရှိသေးရင်လည်း အချိန်ပြည့်တဲ့အထိ စောင့်ပြီး FALSE ပြန်တယ်။ Server run မနေတာလား၊ busy ဖြစ်နေတာလား ခွဲသိဖို့ GetLastError ကြည့်။"
keywords: [named pipe, ERROR_PIPE_BUSY, စောင့်, WaitNamedPipeA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WaitNamedPipeW(
  LPCWSTR lpNamedPipeName,
  DWORD   nTimeOut
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpNamedPipeName | LPCWSTR | Pipe နာမည်။ ပုံစံက `\\.\pipe\နာမည်` |
| nTimeOut | DWORD | အများဆုံး စောင့်မယ့် အချိန် (millisecond)။ `NMPWAIT_USE_DEFAULT_WAIT` = server ပုံမှန်အချိန်၊ `NMPWAIT_WAIT_FOREVER` = အကန့်အသတ်မရှိ |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### nTimeOut တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `NMPWAIT_USE_DEFAULT_WAIT` | `0x00000000` | Server သတ်မှတ်ထားတဲ့ timeout သုံး |
| `NMPWAIT_WAIT_FOREVER` | `0xFFFFFFFF` | မရမချင်း စောင့် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသားရဲ့ လိပ်စာ။ API က ဖတ်ပဲဖတ်တယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း |
| **Instance** | Pipe နာမည်တစ်ခုတည်းရဲ့ server အဆုံး တစ်ခုချင်းစီ။ အားလုံး အလုပ်ရှုပ်နေရင် client အသစ် ချိတ်မရဘူး |
| `BOOL` | မှန်/မှား တန်ဖိုး |

## Return value

Pipe အားလာရင် `TRUE`။ အချိန်ပြည့်ရင် `FALSE` + `GetLastError()` (`ERROR_SEM_TIMEOUT` 121 ကျတတ်တယ်)။

## Example

```c
HANDLE h;
for (;;) {
    h = CreateFileW(L"\\\\.\\pipe\\mypipe",
                    GENERIC_READ | GENERIC_WRITE,
                    0, NULL, OPEN_EXISTING, 0, NULL);
    if (h != INVALID_HANDLE_VALUE) break;      /* ချိတ်ပြီးပြီ */
    if (GetLastError() != ERROR_PIPE_BUSY) break; /* တခြား error */
    if (!WaitNamedPipeW(L"\\\\.\\pipe\\mypipe", 5000))
        break;   /* 5 စက္ကန့် စောင့်လို့မှ မအားဘူး */
}
```

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

Pipe တစ်ခု ရနိုင်ပြီလား စောင့်ကြည့်တဲ့ client API ကို တိုက်ခိုက်သူက C2 pipe ပေါ်လာပြီလား စစ်တဲ့ နေရာမှာနဲ့၊ ပုံမှန် program ရဲ့ pipe နာမည်ကို ကြိုယူထားပြီး ချိတ်လာမယ့်သူကို လှည့်စားတဲ့ pipe squatting သဘောမျိုးမှာ သုံးနိုင်တယ် (T1071 / Masquerading, T1036)။ အချိန်စောင့်ပြီး နောက်အဆင့်မှ ဆက်လုပ်တဲ့ ပုံစံလည်း ဖြစ်နိုင်တယ်။

ကာကွယ်သူကြည့်ရမှာ — Sysmon Event 17 (PipeCreated) မှာ ပုံမှန် software နာမည်နဲ့ pipe ကို ပုံမှန်မဟုတ်တဲ့ process က ဖန်တီးနေတာမျိုးပါ။

ကာကွယ်ရန် — pipe ဖန်တီးတဲ့ process ရဲ့ path နဲ့ signature ကို Sysmon 17 ကနေ စစ်ဆေးတဲ့ စည်းမျဉ်း ထားပါ။
