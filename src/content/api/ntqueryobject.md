---
name: NtQueryObject
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  Handle တစ်ခုရဲ့ object အချက်အလက် မေးတယ် — type နာမည်, object နာမည်, handle count စသဖြင့်။
why_use: >-
  Handle တွေ စစ်တာ၊ named object ရှာတာမှာ သုံးတယ်။ Win32 equivalent မရှိဘူး။
related: [NtQuerySystemInformation, NtDuplicateObject]
pitfalls:
  - "Object name မေးရင် တချို့ handle တွေမှာ hang ဖြစ်တတ်တဲ့ သမိုင်းရှိတယ် — သတိထား။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwQueryObject ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, query object, handle]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryObject(
  HANDLE                   Handle,
  OBJECT_INFORMATION_CLASS ObjectInformationClass,
  PVOID                    ObjectInformation,
  ULONG                    ObjectInformationLength,
  PULONG                   ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Handle | <span class="sal sal-in">[in]</span> | HANDLE | မေးချင်တဲ့ ပစ္စည်းရဲ့ handle — ဖိုင်/process/thread ဘာဖြစ်ဖြစ် ရတယ် |
| ObjectInformationClass | <span class="sal sal-in">[in]</span> | OBJECT_INFORMATION_CLASS | 0 = basic, 1 = name, 2 = type |
| ObjectInformation | <span class="sal sal-out">[out]</span> | PVOID | အဖြေ buffer |
| ObjectInformationLength | <span class="sal sal-in">[in]</span> | ULONG | Buffer အရွယ်အစား |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PULONG | တကယ်လိုတဲ့ အရွယ်အစား |

## Values

**[ObjectInformationClass Values →](/gwapi/api/ntqueryobject/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`Handle`** — ဖိုင် ရဲ့ handle။ ရတဲ့နေရာ: CreateFileW (NT ဆို NtCreateFile/NtOpenFile)။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ GENERIC_READ/GENERIC_WRITE အတွင်းပဲ။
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

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000004 STATUS_INFO_LENGTH_MISMATCH | Buffer အရွယ်အစား မကိုက်ဘူး။ ReturnLength ကြည့်ပြီး ပြန်ခေါ် |
| 0xC0000008 STATUS_INVALID_HANDLE | handle မှားတယ် / ပိတ်ပြီးသား |
