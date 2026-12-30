---
name: NtQuerySystemInformation
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  System တစ်ခုလုံးရဲ့ အချက်အလက် မေးတယ် — process စာရင်း, handle စာရင်း, module စာရင်း, code integrity စသဖြင့်။ Info class အပေါ် မူတည်ပြီး struct ပြောင်းတယ်။
why_use: >-
  Process/handle enumeration, anti-cheat/EDR research မှာ အဓိကသုံးတယ်။ Win32 မှာ တစ်စိတ်တစ်ပိုင်းပဲ equivalent ရှိတယ် (Toolhelp, EnumProcesses)။
related: [NtQueryInformationProcess, NtQueryObject]
pitfalls:
  - "Buffer သေးရင် STATUS_INFO_LENGTH_MISMATCH — ReturnLength ကြည့်ပြီး အကြီးနဲ့ ပြန်ခေါ်ရတဲ့ pattern က ဒီ API ရဲ့ ထုံးစံပဲ။"
  - "Struct ပုံစံတွေ version အလိုက် ပြောင်းတယ် — phnt နဲ့ တိုက်စစ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwQuerySystemInformation ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, system information, enumeration]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQuerySystemInformation(
  SYSTEM_INFORMATION_CLASS SystemInformationClass,
  PVOID                    SystemInformation,
  ULONG                    SystemInformationLength,
  PULONG                   ReturnLength
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| SystemInformationClass | SYSTEM_INFORMATION_CLASS | 5 = SystemProcessInformation, 16 = SystemHandleInformation, 11 = SystemModuleInformation |
| SystemInformation | PVOID | အဖြေ buffer |
| SystemInformationLength | ULONG | Buffer အရွယ်အစား |
| ReturnLength | PULONG | တကယ်လိုတဲ့ အရွယ်အစား |

## တန်ဖိုးများ

**[SystemInformationClass တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/ntquerysysteminformation/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `PULONG` | ULONG variable ရဲ့ လိပ်စာ — အဖြေရေးပေးဖို့ |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value — NTSTATUS

| NTSTATUS | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer အရွယ်အစား မကိုက်ဘူး။ ReturnLength ကြည့်ပြီး ပြန်ခေါ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter တစ်ခုခု မှားနေတယ် |

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

System တစ်ခုလုံးရဲ့ အချက်အလက် (process စာရင်း၊ handle စာရင်း စသည်) ကို မေးတဲ့ NT API ကို discovery အဆင့်မှာ သုံးတယ် (System Information Discovery, T1082 / Process Discovery, T1057)။ Handle စာရင်းကို ကြည့်ပြီး LSASS ရဲ့ handle ဘယ်သူက ကိုင်ထားလဲ ရှာကာ ပွားယူတဲ့ credential ခိုးနည်းလမ်းမှာလည်း အဓိက အဆင့်ဖြစ်တယ် (T1003.001)။

ကာကွယ်သူကြည့်ရမှာ — process/handle enumeration ကို အကျယ်တဝင့် လုပ်နေတဲ့ unsigned process တွေ၊ နောက်ဆက်တွဲ Sysmon Event 10 (ProcessAccess) မှာ lsass ပစ်မှတ်ထားတာမျိုးပါ။

ကာကွယ်ရန် — Credential Guard ဖွင့်ထားပြီး handle enumeration လုပ်တဲ့ tool တွေကို application control နဲ့ ကန့်သတ်ပါ။
