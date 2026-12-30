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

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| lpApplicationName | LPCWSTR | Run မယ့် exe လမ်းကြောင်း။ `NULL` ပေးရင် command line ရဲ့ ပထမစကားလုံးကို exe လို့ ယူတယ် |
| lpCommandLine | LPWSTR | Command line တစ်ခုလုံး။ ပြင်လို့ရတဲ့ buffer ဖြစ်ရမယ် |
| lpProcessAttributes | LPSECURITY_ATTRIBUTES | ပုံမှန် `NULL` |
| lpThreadAttributes | LPSECURITY_ATTRIBUTES | ပုံမှန် `NULL` |
| bInheritHandles | BOOL | ကိုယ့် လက်မှတ်နံပါတ် (handle) တွေ child ကို ဆက်ပေးမလား။ ပုံမှန် `FALSE` |
| dwCreationFlags | DWORD | `CREATE_SUSPENDED` ဆိုရင် thread ရပ်ထားပြီး စတယ်၊ `CREATE_NEW_CONSOLE` ဆိုရင် console အသစ် |
| lpEnvironment | LPVOID | Environment variable တွေ။ `NULL` ဆိုရင် parent ဟာ ဆက်သုံးတယ် |
| lpCurrentDirectory | LPCWSTR | Child ရဲ့ working directory။ `NULL` ဆိုရင် parent ဟာ |
| lpStartupInfo | LPSTARTUPINFOW | Window ပြပုံ စတဲ့ startup အချက်အလက်။ `cb` field ဖြည့်ရမယ် |
| lpProcessInformation | LPPROCESS_INFORMATION | အဖြေပြန်ပေးတယ် — hProcess, hThread, PID, TID |

## တန်ဖိုးများ

**[dwCreationFlags (CREATE_*), STARTUPINFOW.dwFlags (STARTF_*), STARTUPINFOW.wShowWindow (SW_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/createprocessw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ စာသား ရေးပေးတယ် — buffer အရွယ် လောက်အောင် ကြိုပေးရတယ် |
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက်နဲ့ လက်မှတ်နံပါတ် (handle) ကို child process ဆက်ပေးမလား ဆိုတာ စုထားတဲ့ struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို `NULL` ပေးရုံနဲ့ ရတယ် |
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
