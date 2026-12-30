---
name: NtMapViewOfSection
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  MapViewOfFile ရဲ့ NT version။ Section ကို process တစ်ခုရဲ့ memory ထဲ map လုပ်တယ် — ကိုယ့် process ထဲမှာရော တခြား process ထဲမှာပါ ရတယ်။
why_use: >-
  Section-based injection / shared memory research မှာ သုံးတယ်။ ပုံမှန်ဆို MapViewOfFile ပဲ။
related: [NtCreateSection, NtUnmapViewOfSection]
pitfalls:
  - "Documented alternative: MapViewOfFile (ကိုယ့် process အတွက်ပဲ)။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwMapViewOfSection ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, map view, section]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtMapViewOfSection(
  HANDLE          SectionHandle,
  HANDLE          ProcessHandle,
  PVOID           *BaseAddress,
  ULONG_PTR       ZeroBits,
  SIZE_T          CommitSize,
  PLARGE_INTEGER  SectionOffset,
  PSIZE_T         ViewSize,
  SECTION_INHERIT InheritDisposition,
  ULONG           AllocationType,
  ULONG           Win32Protect
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| SectionHandle | HANDLE | Map လုပ်မယ့် section |
| ProcessHandle | HANDLE | ဘယ် process ထဲ map မလဲ — အဲဒီ process ရဲ့ လက်မှတ်နံပါတ် (handle) (ကိုယ့်ကိုယ်ဆို GetCurrentProcess()) — အဲဒီ process ရဲ့ လက်မှတ်နံပါတ် (handle) (ကိုယ့်ကိုယ်ဆို GetCurrentProcess()) — အဲဒီ process ရဲ့ လက်မှတ်နံပါတ် (handle) (ကိုယ့်ကိုယ်ဆို GetCurrentProcess()) |
| BaseAddress | PVOID* | IN: လိုချင်တဲ့ address (ပုံမှန် NULL), OUT: ရတဲ့ address |
| ZeroBits | ULONG_PTR | ပုံမှန် 0 |
| CommitSize | SIZE_T | ပုံမှန် 0 |
| SectionOffset | PLARGE_INTEGER | Section ထဲက စမယ့်နေရာ၊ ပုံမှန် NULL |
| ViewSize | PSIZE_T | IN: 0 = အကုန်, OUT: တကယ် map ရတဲ့ အရွယ်အစား |
| InheritDisposition | SECTION_INHERIT | ViewShare (1) / ViewUnmap (2) |
| AllocationType | ULONG | ပုံမှန် 0 |
| Win32Protect | ULONG | PAGE_READWRITE စသဖြင့် |

## တန်ဖိုးများ

**[InheritDisposition, AllocationType (MEM_*), Win32Protect (PAGE_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/ntmapviewofsection/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`SectionHandle`** — ပစ္စည်း ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`ProcessHandle`** — process ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenProcess / CreateProcessW (NT ဆို NtOpenProcess)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG_PTR` | Pointer အရွယ်နဲ့ တူတဲ့ ကိန်း (64-bit Windows မှာ 64-bit) |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| `PLARGE_INTEGER` | 64-bit ကိန်း (LARGE_INTEGER) ရဲ့ လိပ်စာ — ဖိုင်အရွယ်၊ file pointer လို ကြီးတဲ့ကိန်းတွေ |
| `PSIZE_T` | SIZE_T variable ရဲ့ လိပ်စာ — အဖြေအရွယ် ရေးပေးဖို့ |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Section** | memory အပိုင်းတစ်ခု မျှသုံးဖို့ ပစ္စည်း။ ဖိုင်ကို memory လို map လုပ်တာ၊ process အချင်းချင်း data မျှတာ ဒါနဲ့လုပ်တယ် |

## Return value — NTSTATUS

| NTSTATUS | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter တစ်ခုခု မှားနေတယ် |
| 0xC0000018 STATUS_CONFLICTING_ADDRESSES | တောင်းတဲ့ address မှာ တစ်ခုခု ရှိနေတယ် |

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

Section ကို process တစ်ခုရဲ့ memory ထဲ map လုပ်ပေးတဲ့ NT API ဖြစ်ပြီး section-based injection နဲ့ process hollowing တို့မှာ အဓိက အဆင့်ဖြစ်တယ် (Process Injection, T1055 / Process Hollowing, T1055.012)။ ကိုယ့် section ကို ပစ်မှတ် process ထဲ map လုပ်လိုက်တာနဲ့ payload က အဲဒီ process ရဲ့ memory ထဲ ရောက်သွားတဲ့ သဘောပါ။

ကာကွယ်သူကြည့်ရမှာ — Sysmon Event 10 (ProcessAccess) မှာ VM operation access တွေ၊ Sysmon 25 (ProcessTampering, hollowing/herpaderping လက္ခဏာ) ပါ။

ကာကွယ်ရန် — EDR ရဲ့ process tampering detection ကို ဖွင့်ထားပြီး Sysmon 25 ကို alert တင်ပါ။
