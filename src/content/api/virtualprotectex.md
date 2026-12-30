---
name: VirtualProtectEx
dll: kernel32.dll
header: memoryapi.h
category: memory
status: documented
min_windows: Windows XP+
summary: >-
  တခြား process ထဲက memory page protection ကို ပြောင်းတာ။
why_use: >-
  Target ရဲ့ code page ကို patch လုပ်ချင်ရင် အရင် writable လုပ်ရတယ်။ ဒါမှမဟုတ် ရေးထားတဲ့ shellcode ကို executable လုပ်ဖို့။ လိုတဲ့ access: `PROCESS_VM_OPERATION`။
related: [VirtualAllocEx, VirtualProtect, WriteProcessMemory]
pitfalls:
  - "Protection ပြောင်းပြီး patch ပြီးရင် မူလအတိုင်း ပြန်ထားသင့်တယ် — မထားရင် detection လွယ်တယ်၊ crash လည်း ဖြစ်နိုင်တယ်။"
keywords: [memory, protect, remote, rwx, patch]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL VirtualProtectEx(
  HANDLE hProcess,
  LPVOID lpAddress,
  SIZE_T dwSize,
  DWORD  flNewProtect,
  PDWORD lpflOldProtect
);
```

## Parameter များ

| Parameter | အဓိပ္ပာယ် |
|---|---|
| hProcess | ပစ်မှတ် process ရဲ့ လက်မှတ်နံပါတ် (handle) — OpenProcess ကရတာ |
| lpAddress | ပြောင်းမယ့် address (target ထဲက) |
| dwSize | အရွယ်အစား (bytes) |
| flNewProtect | အသစ် protection |
| lpflOldProtect | အရင် protection ပြန်ထည့်ပေးတယ်။ NULL မရဘူး |

## တန်ဖိုးများ

**[flNewProtect (PAGE_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/virtualprotectex/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `PDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |

## Return value

TRUE / FALSE + GetLastError()။

## Example

```c
DWORD old;
VirtualProtectEx(h, addr, 16, PAGE_EXECUTE_READWRITE, &old);
/* WriteProcessMemory နဲ့ patch */
VirtualProtectEx(h, addr, 16, old, &old);
```

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

VirtualProtect ရဲ့ remote version — တခြား process ရဲ့ memory permission ကို ပြောင်းပေးတယ်။ Injection မှာ RW အဖြစ် ရေးထားတဲ့ payload ကို target ထဲမှာ RX ပြောင်းပြီး execute လုပ်ဖို့ သုံးတာ အများဆုံးပဲ (T1055.001)။ Process hollowing (T1055.012) မှာလည်း အစားထိုးထားတဲ့ image ကို executable ပြန်လုပ်ဖို့ လိုတယ်။

Signal က chain မှာ ရှိတယ် — Sysmon 10 (VM_OPERATION ပါတဲ့ ProcessAccess) နောက်မှာ target ထဲက private region executable ဖြစ်သွားတာ၊ Sysmon 8 (CreateRemoteThread) လိုက်လာတာ။ ETW Threat Intelligence က remote protection change ကို တိုက်ရိုက် မြင်နိုင်တယ်။

ကာကွယ်ရန် — cross-process protection change ကို EDR နဲ့ monitor လုပ်ပြီး Sysmon 8/10 နဲ့ တွဲကြည့်ပါ။
