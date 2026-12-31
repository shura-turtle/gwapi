---
name: NtQueryInformationProcess
dll: ntdll.dll
header: winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: >-
  Process တစ်ခုရဲ့ အတွင်းအချက်အလက်တွေကို မေးတဲ့ API။ Win32 မှာ ဒီလိုတိုက်ရိုက်မေးတဲ့ API
  မရှိလို့ လူတွေ ဒါကိုသုံးကြတယ်။ ဥပမာ process ရဲ့ PEB address၊ debug လုပ်ခံနေရလား၊
  image path ဘာလဲ ဆိုတာတွေ သိရတယ်။
why_use: >-
  Reverse engineering, malware analysis, anti-debug စစ်တာတွေမှာ အဓိကသုံးတယ်။
  “ငါ့ကို debugger ချိတ်ထားလား” ဆိုတာ <code>ProcessDebugPort</code> နဲ့ စစ်ကြတယ်။
related: [OpenProcess, NtQuerySystemInformation]
pitfalls:
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Info class နံပါတ်နဲ့ struct ပုံစံတွေ Windows version အလိုက် ပြောင်းနိုင်တယ်။ သုံးမယ်ဆိုရင် version စစ်ပြီး သုံးသင့်တယ်။"
keywords: [undocumented, ntdll, peb, debug, process information, anti-debug]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryInformationProcess(
  HANDLE           ProcessHandle,
  PROCESSINFOCLASS ProcessInformationClass,
  PVOID            ProcessInformation,
  ULONG            ProcessInformationLength,
  PULONG           ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | မေးချင်တဲ့ process ရဲ့ handle။ `OpenProcess` ကရတာ၊ ဒါမှမဟုတ် ကိုယ့်ကိုယ်ကို ဆိုရင် `(HANDLE)-1` |
| ProcessInformationClass | <span class="sal sal-in">[in]</span> | PROCESSINFOCLASS | ဘာမေးချင်လဲ ဆိုတဲ့ နံပါတ်။ `0` = basic info, `7` = debug port, `0x1B` = image file name |
| ProcessInformation | <span class="sal sal-out">[out]</span> | PVOID | အဖြေထည့်ပေးမယ့် buffer။ ကိုယ်က နေရာပေးရတယ် |
| ProcessInformationLength | <span class="sal sal-in">[in]</span> | ULONG | Buffer အရွယ်အစား (bytes) |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PULONG | တကယ်လိုတဲ့ အရွယ်အစား ပြန်ပြောပေးတယ်။ မလိုရင် `NULL` ပေး |

## Values

**[ProcessInformationClass Values →](/gwapi/api/ntqueryinformationprocess/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ProcessHandle`** — process ရဲ့ handle။ ရတဲ့နေရာ: OpenProcess / CreateProcessW (NT ဆို NtOpenProcess)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `PULONG` | ULONG variable ရဲ့ လိပ်စာ — အဖြေရေးပေးဖို့ |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ်၊ buffer ထဲမှာ အဖြေရှိတယ် |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer သေးတယ်။ ReturnLength ကြည့်ပြီး အကြီးနဲ့ ပြန်ခေါ် |
| 0xC0000008 STATUS_INVALID_HANDLE | handle မှားတယ် / ပိတ်ပြီးသား |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process ဖြစ်နိုင်တယ် |

## Malicious usage

**Attacker view** — Process တစ်ခုရဲ့ အချက်အလက် မေးတဲ့ NT API ကို anti-debug စစ်ဆေးမှုမှာ သုံးတယ် — ကိုယ့် process ကို debugger ချိတ်ထားလား စစ်ပြီး ချိတ်ထားရင် မလုပ်ဘဲ ရပ်ပစ်တဲ့ သဘောပါ (Debugger Evasion, T1622)။ တခြား process တွေရဲ့ အချက်အလက် စုဆောင်းတဲ့ discovery မှာလည်း သုံးတယ် (Process Discovery, T1057)။

**Defender view** — debugger စစ်ဆေးမှုတွေ ဆက်တိုက်လုပ်တဲ့ process ပုံစံ၊ analysis ပတ်ဝန်းကျင်မှာ run ရင် ဘာမှမလုပ်ဘဲ ရပ်သွားတာမျိုးပါ။

Defense — analysis မှာ anti-debug ကို ကျော်ပေးတဲ့ tool/setting သုံးပြီး process ရဲ့ behavior ကို အချိန်ကြာကြာ စောင့်ကြည့်ပါ။
