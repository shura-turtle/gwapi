---
name: GetExitCodeThread
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Thread တစ်ခု ပြီးသွားပြီလား၊ ပြီးရင် exit code ဘာလဲ မေးတာ။
why_use: >-
  Worker thread ရဲ့ ရလဒ်ကို စောင့်ပြီးနောက် စစ်ဖို့ သုံးတယ်။ ပုံမှန်တော့ WaitForSingleObject နဲ့ စောင့်ပြီးမှ မေးတာ ပိုသေချာတယ်။
related: [GetExitCodeProcess, ExitThread, WaitForSingleObject]
pitfalls:
  - "Thread မပြီးသေးရင် STILL_ACTIVE (259) ပြန်တယ် — thread က တကယ် 259 နဲ့ ထွက်သွားတာနဲ့ ရောနိုင်တယ်။"
  - "စောင့်မနေဘဲ ဒါပဲ လှည့်မေးနေရင် CPU စားတယ် — wait API သုံး။"
keywords: [exit code, thread, STILL_ACTIVE]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetExitCodeThread(
  HANDLE  hThread,
  LPDWORD lpExitCode
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hThread | <span class="sal sal-in">[in]</span> | HANDLE | Thread ရဲ့ handle |
| lpExitCode | <span class="sal sal-out">[out]</span> | LPDWORD | Exit code ထည့်ပေးမယ့်နေရာ |

## Values

**[lpExitCode Values →](/gwapi/api/getexitcodethread/values/)**

## Terms

### Handle အသေးစိတ်

hThread — thread handle။ ရတဲ့နေရာ: CreateThread / OpenThread (THREAD_QUERY_INFORMATION အခွင့် လို)။ အမျိုးအစား ရောသုံးလို့မရဘူး၊ သုံးပြီးရင် CloseHandle နဲ့ ပိတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPDWORD` | DWORD ရဲ့ လိပ်စာ — API က အဖြေထည့်ပေးတယ် |

## Return value

အောင်မြင်ရင် `TRUE` (exit code က lpExitCode ထဲမှာ)၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WaitForSingleObject(hThread, INFINITE);
DWORD code; GetExitCodeThread(hThread, &code);
printf("thread exit: %lu\n", code);
```

## Malicious usage

**Attacker view** — တိုက်ရိုက် အန္တရာယ် နည်းတယ်။ Remote thread injection လုပ်တဲ့ malware က ထည့်ထားတဲ့ thread ပြီးမပြီး စစ်တဲ့နေရာမှာ သုံးတတ်တယ် (T1055)။

**Defender view** — Defense — တခြား process ထဲ thread ဖန်တီးတာကိုပဲ အဓိက စောင့်ကြည့်ပါ (Sysmon Event 8)။
