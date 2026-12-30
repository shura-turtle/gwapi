---
name: GetExitCodeProcess
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခု ပိတ်သွားပြီလား၊ ပိတ်သွားရင် exit code ဘာလဲ ဆိုတာ မေးတာ။
  Exit code ဆိုတာ program ပြီးတဲ့အခါ ပြန်ပေးတဲ့ နံပါတ် — ပုံမှန် 0 ဆိုရင် အောင်မြင်တယ်။
why_use: >-
  ကိုယ် run လိုက်တဲ့ child process အောင်မြင်လား ကျလား စစ်ဖို့ သုံးတယ်။
  Build script, test runner တွေ ဒါနဲ့ ဆုံးဖြတ်တယ်။
related: [CreateProcessW, WaitForSingleObject, TerminateProcess]
pitfalls:
  - "Process မသေသေးရင် STILL_ACTIVE (259) ပြန်တယ်။ ဒါပေမယ့် program က exit code 259 နဲ့ တကယ်ပိတ်သွားတာလည်း ဖြစ်နိုင်လို့ သေချာချင်ရင် WaitForSingleObject နဲ့ အရင်စောင့်။"
  - "Handle မှာ PROCESS_QUERY_INFORMATION (သို့ LIMITED) access လိုတယ်။"
keywords: [exit code, child, process ပြီးပြီလား]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetExitCodeProcess(
  HANDLE  hProcess,
  LPDWORD lpExitCode
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hProcess | HANDLE | စစ်မယ့် process ရဲ့ လက်မှတ်နံပါတ် (handle) |
| lpExitCode | LPDWORD | Exit code ပြန်ထည့်ပေးတယ်။ မသေသေးရင် `STILL_ACTIVE` (259) |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### lpExitCode တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `STILL_ACTIVE / STATUS_PENDING` | `0x00000103 (259)` | Process run နေတုန်း |
| `0` | `0x0` | ပုံမှန် ပြီးသွားပြီ |
| `CONTROL_C_EXIT` | `0xC000013A` | Ctrl+C နဲ့ ထွက်တယ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hProcess`** — process ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenProcess / CreateProcessW (NT ဆို NtOpenProcess)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WaitForSingleObject(pi.hProcess, INFINITE);
DWORD code = 0;
GetExitCodeProcess(pi.hProcess, &code);
printf("exit code = %lu\n", code);
```
