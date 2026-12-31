---
name: CreateThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် process ထဲမှာ thread အသစ်တစ်ခု စဖွင့်တာ။ Thread ဆိုတာ
  process တစ်ခုထဲမှာ တစ်ပြိုင်တည်း run နေတဲ့ အလုပ်လမ်းကြောင်းတစ်ခု။
why_use: >-
  အလုပ်နှစ်ခု တစ်ပြိုင်တည်း လုပ်ချင်တဲ့အခါ — ဥပမာ UI ကို မပိတ်စေဘဲ
  နောက်ကွယ်မှာ file download လုပ်တာ။ တခြား process ထဲ ဖွင့်ချင်ရင်တော့ CreateRemoteThread။
related: [CreateRemoteThread, ExitThread, WaitForSingleObject, SuspendThread]
pitfalls:
  - "C runtime (malloc, printf) သုံးမယ့် thread ဆိုရင် _beginthreadex က ပိုစိတ်ချရတယ်။ CreateThread က CRT per-thread data ကို မပြင်ဆင်ပေးဘူး။"
  - "Thread handle ကို ပိတ်ဖို့ မမေ့နဲ့။ Thread ပြီးသွားပေမယ့် handle မပိတ်ရင် kernel object ကျန်နေတယ်။"
  - "Thread function က DWORD WINAPI ပုံစံ ဖြစ်ရမယ်၊ return တန်ဖိုးက exit code ဖြစ်တယ်။"
keywords: [create thread, thread ဖွင့်, multithread]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateThread(
  LPSECURITY_ATTRIBUTES   lpThreadAttributes,
  SIZE_T                  dwStackSize,
  LPTHREAD_START_ROUTINE  lpStartAddress,
  LPVOID                  lpParameter,
  DWORD                   dwCreationFlags,
  LPDWORD                 lpThreadId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpThreadAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | ပုံမှန် `NULL` |
| dwStackSize | <span class="sal sal-in">[in]</span> | SIZE_T | Stack အရွယ်အစား။ `0` ဆိုရင် default (1 MB) |
| lpStartAddress | <span class="sal sal-in">[in]</span> | LPTHREAD_START_ROUTINE | Thread စမယ့် function — `DWORD WINAPI Func(LPVOID)` ပုံစံ |
| lpParameter | <span class="sal sal-in">[in]</span> | LPVOID | Function ကို ပေးမယ့် argument တစ်ခု |
| dwCreationFlags | <span class="sal sal-in">[in]</span> | DWORD | `0` = ချက်ချင်း run။ `CREATE_SUSPENDED` = ရပ်ထားပြီး စတယ် |
| lpThreadId | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Thread ID ပြန်ပြောတယ်။ မလိုရင် `NULL` |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### dwCreationFlags — thread ဖန်တီးတဲ့ flag များ

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x00000000` | ချက်ချင်း run တယ် |
| `CREATE_SUSPENDED` | `0x00000004` | ရပ်ထားပြီး စတယ် — ResumeThread မှ run |
| `STACK_SIZE_PARAM_IS_A_RESERVATION` | `0x00010000` | dwStackSize က reserve အရွယ် (commit မဟုတ်) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက်နဲ့ handle ကို child process ဆက်ပေးမလား ဆိုတာ စုထားတဲ့ struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို `NULL` ပေးရုံနဲ့ ရတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် thread handle။ ကျရင် `NULL` + `GetLastError()`။

## Example

```c
DWORD WINAPI Worker(LPVOID p) {
    printf("thread run နေပြီ\n");
    return 0;
}
HANDLE t = CreateThread(NULL, 0, Worker, NULL, 0, NULL);
WaitForSingleObject(t, INFINITE);
CloseHandle(t);
```
