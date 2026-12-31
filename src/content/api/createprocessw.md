---
name: CreateProcessW
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  Program အသစ်တစ်ခု စဖွင့်ပေးတာ။ exe ဖိုင်ကို run ပြီး process အသစ်ဖြစ်လာတယ်။
  Parent က child ရဲ့ handle နဲ့ ပထမ thread ရဲ့ handle ကို ပြန်ရတယ်။
why_use: >-
  ကိုယ့် program ကနေ တခြား program ကို run ချင်တဲ့အခါ သုံးတယ်။
  ShellExecute ထက် ထိန်းချုပ်ခွင့် ပိုများတယ် — command line, working directory,
  suspended အနေနဲ့ စတာ စသဖြင့် သတ်မှတ်လို့ရတယ်။
related: [OpenProcess, TerminateProcess, WaitForSingleObject, GetExitCodeProcess, ResumeThread]
pitfalls:
  - "lpCommandLine ကို ပြင်လို့ရတဲ့ buffer အနေနဲ့ ပေးရတယ်။ String literal (L\"notepad.exe\") တိုက်ရိုက်ပေးရင် crash နိုင်တယ် — W version က command line ကို ပြင်ရေးတတ်လို့။"
  - "STARTUPINFOW နဲ့ PROCESS_INFORMATION ကို zero အရင်လုပ်ထား။ cb field မှာ sizeof(STARTUPINFOW) ထည့်ဖို့ မမေ့နဲ့။"
  - "ပြန်ရတဲ့ hProcess နဲ့ hThread handle နှစ်ခုလုံးကို CloseHandle နဲ့ ပိတ်ရတယ်။ မပိတ်ရင် handle leak ဖြစ်တယ်။"
keywords: [create process, run, spawn, exe, program ဖွင့်, child process]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateProcessW(
  LPCWSTR               lpApplicationName,
  LPWSTR                lpCommandLine,
  LPSECURITY_ATTRIBUTES lpProcessAttributes,
  LPSECURITY_ATTRIBUTES lpThreadAttributes,
  BOOL                  bInheritHandles,
  DWORD                 dwCreationFlags,
  LPVOID                lpEnvironment,
  LPCWSTR               lpCurrentDirectory,
  LPSTARTUPINFOW        lpStartupInfo,
  LPPROCESS_INFORMATION lpProcessInformation
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpApplicationName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Run မယ့် exe လမ်းကြောင်း။ `NULL` ပေးရင် command line ရဲ့ ပထမစကားလုံးကို exe လို့ ယူတယ် |
| lpCommandLine | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | Command line တစ်ခုလုံး။ ပြင်လို့ရတဲ့ buffer ဖြစ်ရမယ် |
| lpProcessAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | ပုံမှန် `NULL` |
| lpThreadAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | ပုံမှန် `NULL` |
| bInheritHandles | <span class="sal sal-in">[in]</span> | BOOL | ကိုယ့် handle တွေ child ကို ဆက်ပေးမလား။ ပုံမှန် `FALSE` |
| dwCreationFlags | <span class="sal sal-in">[in]</span> | DWORD | `CREATE_SUSPENDED` ဆိုရင် thread ရပ်ထားပြီး စတယ်၊ `CREATE_NEW_CONSOLE` ဆိုရင် console အသစ် |
| lpEnvironment | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Environment variable တွေ။ `NULL` ဆိုရင် parent ဟာ ဆက်သုံးတယ် |
| lpCurrentDirectory | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Child ရဲ့ working directory။ `NULL` ဆိုရင် parent ဟာ |
| lpStartupInfo | <span class="sal sal-in">[in]</span> | LPSTARTUPINFOW | Window ပြပုံ စတဲ့ startup အချက်အလက်။ `cb` field ဖြည့်ရမယ် |
| lpProcessInformation | <span class="sal sal-out">[out]</span> | LPPROCESS_INFORMATION | အဖြေပြန်ပေးတယ် — hProcess, hThread, PID, TID |

## Values

**[dwCreationFlags (CREATE_*), STARTUPINFOW.dwFlags (STARTF_*), STARTUPINFOW.wShowWindow (SW_*) Values →](/gwapi/api/createprocessw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက်နဲ့ handle ကို child process ဆက်ပေးမလား ဆိုတာ စုထားတဲ့ struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို `NULL` ပေးရုံနဲ့ ရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |
| **TID** | Thread ID၊ thread တစ်ခုချင်းစီရဲ့ နံပါတ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`၊ `lpProcessInformation` ထဲမှာ handle တွေနဲ့ PID ရတယ်။ ကျရင် `FALSE` + `GetLastError()`။ ဖိုင်မတွေ့ရင် `ERROR_FILE_NOT_FOUND` (2) ကျတတ်တယ်။

## Example

```c
STARTUPINFOW si = { sizeof(si) };
PROCESS_INFORMATION pi = {0};
WCHAR cmd[] = L"notepad.exe C:\\test.txt";
if (!CreateProcessW(NULL, cmd, NULL, NULL, FALSE, 0,
                    NULL, NULL, &si, &pi)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
WaitForSingleObject(pi.hProcess, INFINITE); /* ပိတ်တဲ့ထိ စောင့် */
CloseHandle(pi.hThread);
CloseHandle(pi.hProcess);
```

## Malicious usage

**Attacker view** — Process ဖန်တီးတာကိုယ်တိုင်က ပုံမှန်ပေမယ့် တိုက်ခိုက်သူတွေက masquerading (T1036) — legit နာမည်/လမ်းကြောင်းနဲ့ process ဖွင့်တာ၊ process hollowing (T1055.012) အတွက် CREATE_SUSPENDED နဲ့ legit process ဖွင့်ပြီး အထဲက code အစားထိုးတာ၊ parent PID spoofing concept — တကယ့် parent မဟုတ်တဲ့ process ကို parent အဖြစ် ပြပြီး process tree ကို လှည့်စားတာမျိုးတွေ လုပ်ကြတယ်။

**Defender view** — Sysmon Event 1 (ProcessCreate) က image path၊ command line၊ parent image၊ hashes ကို မှတ်ပေးတယ် — parent-child ဆက်ဆံရေး ပုံမှန်မဟုတ်တာ (ဥပမာ Office က PowerShell မွေးတာ)၊ system နာမည်နဲ့ user folder ကနေ run တာ၊ suspended creation နောက်မှာ cross-process write လိုက်လာတာတွေက signal ပဲ။

Defense — Sysmon 1 နဲ့ parent-child anomaly နဲ့ masquerading path တွေကို rule ရေးပြီး စောင့်ကြည့်ပါ။
