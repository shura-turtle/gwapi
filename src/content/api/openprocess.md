---
name: OpenProcess
dll: kernel32.dll
header: processthreadsapi.h
category: process-thread
status: documented
min_windows: Windows XP+
summary: >-
  တခြား process တစ်ခုကို ကိုင်တွယ်ဖို့ handle ယူတာ။ Process ဆိုတာ run နေတဲ့ program တစ်ခု။
  ကိုယ့် program မဟုတ်တဲ့ တခြား program ရဲ့ memory ဖတ်ချင်၊ thread ဖွင့်ချင်၊ ပိတ်ချင်ရင်
  အရင်ဆုံး ဒီ API နဲ့ handle ယူရတယ်။
why_use: >-
  Debugger, injector, cheat, antivirus, Task Manager လိုဟာတွေ အားလုံး ဒီကနေစတယ်။
  Handle ရဖို့ “ဘာလုပ်ခွင့်လိုချင်လဲ” ကိုလည်း တစ်ခါတည်း တောင်းရတယ် —
  အဲဒါကို <b>process access rights</b> လို့ခေါ်တယ်။
related: [ReadProcessMemory, NtQueryInformationProcess, process-access]
pitfalls:
  - "PROCESS_ALL_ACCESS အမြဲတောင်းတဲ့ အကျင့်က မကောင်းဘူး။ လိုတဲ့ access ပဲတောင်းရင် အောင်မြင်ဖို့ ပိုများတယ်၊ antivirus ကလည်း သံသယနည်းတယ်။"
keywords: [process, handle, access, pid, process ဖွင့်, access rights]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE OpenProcess(
  DWORD dwDesiredAccess,
  BOOL  bInheritHandle,
  DWORD dwProcessId
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | ဘာလုပ်ခွင့်တောင်းလဲ။ ဥပမာ `PROCESS_VM_READ` = memory ဖတ်ခွင့်၊ `PROCESS_ALL_ACCESS` = အကုန်တောင်း (မလိုရင် မတောင်းနဲ့၊ ကျဖို့များတယ်) |
| bInheritHandle | <span class="sal sal-in">[in]</span> | BOOL | ကိုယ် spawn လုပ်မယ့် child process ကို ဒီ handle ဆက်ပေးမလား။ ပုံမှန် `FALSE` |
| dwProcessId | <span class="sal sal-in">[in]</span> | DWORD | ဖွင့်ချင်တဲ့ process ရဲ့ PID နံပါတ် |

## Values

**[dwDesiredAccess (PROCESS_*), Standard rights Values →](/gwapi/api/openprocess/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **PID** | Process ID၊ run နေတဲ့ program တစ်ခုချင်းစီရဲ့ နံပါတ်။ Task Manager မှာ မြင်ရတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် handle၊ ကျရင် `NULL`။ အများဆုံးကျတဲ့ အကြောင်း — တောင်းတဲ့ access ကို Windows က မပေးတာ (`ERROR_ACCESS_DENIED` 5)။ Admin အနေနဲ့ run ထားလား၊ target က protected process လား စစ်ရတယ်။

## Example

```c
HANDLE h = OpenProcess(PROCESS_VM_READ | PROCESS_QUERY_INFORMATION,
                       FALSE, pid);
if (!h) { printf("fail: %lu\n", GetLastError()); return 1; }
/* ... ReadProcessMemory(h, ...) ... */
CloseHandle(h);
```

## Malicious usage

**Attacker view** — ဒါက process injection တော်တော်များများရဲ့ ပထမအဆင့် ဖြစ်တယ် — DLL injection (MITRE ATT&CK T1055.001), APC injection (T1055.004), thread hijacking (T1055.003) အားလုံး target process ကို memory ဖတ်/ရေး၊ thread ဖန်တီး စတဲ့ access နဲ့ အရင်ဖွင့်ရတယ်။ LSASS credential dumping (T1003.001) မှာလည်း LSASS ကို VM_READ နဲ့ ဖွင့်တာက စမှတ်ပဲ။

**Defender view** — Sysmon Event ID 10 (ProcessAccess) မှာ source process က ဘယ် target ကို ဘယ် GrantedAccess နဲ့ ဖွင့်လဲ ဆိုတာ မှတ်ထားတယ်။ LSASS ကို 0x1010 / 0x1410 လို access နဲ့ ဖွင့်တဲ့ အမည်မသိ process၊ explorer / svchost ကို PROCESS_ALL_ACCESS တောင်းတာတွေက သံသယဖြစ်စရာပဲ။ ETW Threat Intelligence provider ကလည်း process access ကို kernel အဆင့်ကနေ မြင်နိုင်တယ်။

Defense — Sysmon Event 10 ကို LSASS နဲ့ sensitive process တွေအတွက် alert ထားပြီး၊ LSASS ကို Protected Process Light (PPL) ဖွင့်ထားပါ။
