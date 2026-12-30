---
name: TerminateProcess
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Process တစ်ခုကို အတင်းအကျပ် ပိတ်ပစ်တာ။ Process က ပြင်ဆင်ခွင့် မရဘူး —
  DLL cleanup, file flush ဘာမှ မလုပ်ရဘဲ ချက်ချင်း သေတယ်။
why_use: >-
  Hung ဖြစ်နေတဲ့ process ကို သတ်ဖို့၊ ကိုယ် spawn လုပ်ထားတဲ့ child ကို
  အချိန်ကျော်ရင် ရပ်ဖို့ သုံးတယ်။ ပုံမှန်ပိတ်တာထက် နောက်ဆုံးနည်းအနေနဲ့ သုံးသင့်တယ်။
related: [OpenProcess, CreateProcessW, GetExitCodeProcess, TerminateThread]
pitfalls:
  - "ဒါက အတင်းသတ်တာမို့ data ပျက်နိုင်တယ်။ ကိုယ့် process ကိုယ်ပိတ်ချင်ရင် ExitProcess က ပိုသန့်တယ်။"
  - "Handle မှာ PROCESS_TERMINATE access ပါမှ ရတယ်။ OpenProcess မှာ တောင်းထားဖို့ လိုတယ်။"
keywords: [terminate, kill, process သတ်, ပိတ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL TerminateProcess(
  HANDLE hProcess,
  UINT   uExitCode
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hProcess | HANDLE | သတ်မယ့် process ရဲ့ လက်မှတ်နံပါတ် (handle)။ `PROCESS_TERMINATE` access လိုတယ် |
| uExitCode | UINT | Exit code အနေနဲ့ မှတ်ထားမယ့် နံပါတ်။ GetExitCodeProcess နဲ့ ပြန်ကြည့်လို့ရတယ် |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### လိုတဲ့ access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `PROCESS_TERMINATE` | `0x0001` | OpenProcess မှာ တောင်းထားရမယ့် access |
| `INFINITE` | `0xFFFFFFFF` | WaitForSingleObject နဲ့ သေတဲ့အထိ စောင့်ဖို့ |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hProcess`** — process ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenProcess / CreateProcessW (NT ဆို NtOpenProcess)။ လိုတဲ့အခွင့်: `PROCESS_TERMINATE` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `UINT` | 32-bit အပေါင်းကိန်း |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |

## Return value

အောင်မြင်ရင် `TRUE`။ ဒါပေမယ့် process တကယ်သေပြီးကြောင်း အာမမခံသေးဘူး — သေချာချင်ရင် `WaitForSingleObject(hProcess, INFINITE)` နဲ့ စောင့်။ ကျရင် `FALSE` + `GetLastError()`၊ access မလောက်ရင် `ERROR_ACCESS_DENIED` (5)။

## Example

```c
HANDLE h = OpenProcess(PROCESS_TERMINATE, FALSE, pid);
if (h) {
    TerminateProcess(h, 1);
    WaitForSingleObject(h, 5000);
    CloseHandle(h);
}
```

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

တခြား process ကို အတင်း ပိတ်ပစ်တာကြောင့် တိုက်ခိုက်သူတွေက antivirus / EDR process တွေ၊ backup agent တွေ ပိတ်ဖို့ (T1489 Service Stop / defense evasion)၊ ransomware က database process တွေ ပိတ်ပြီး file unlock လုပ်ဖို့ သုံးကြတယ်။

Sysmon မှာ တိုက်ရိုက် terminate event မရှိပေမယ့် Sysmon 10 မှာ PROCESS_TERMINATE access တောင်းတာ ပေါ်တယ် — အထူးသဖြင့် security product ကို target လုပ်တာ။ EDR ကိုယ်တိုင်ကလည်း ကိုယ့်ကို ပိတ်ဖို့ ကြိုးစားတာကို tamper protection နဲ့ မှတ်နိုင်တယ်။

ကာကွယ်ရန် — security process တွေကို PROCESS_TERMINATE နဲ့ ဖွင့်တာ (Sysmon 10) ကို alert ထားပြီး EDR tamper protection ကို ဖွင့်ထားပါ။
