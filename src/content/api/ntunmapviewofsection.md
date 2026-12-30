---
name: NtUnmapViewOfSection
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  UnmapViewOfFile ရဲ့ NT version။ Map လုပ်ထားတဲ့ view ကို ဖြုတ်တယ်။ တခြား process ထဲက view ကိုလည်း ဖြုတ်နိုင်တယ်။
why_use: >-
  Section cleanup / research မှာ သုံးတယ်။ ပုံမှန်ဆို UnmapViewOfFile ပဲ။
related: [NtMapViewOfSection]
pitfalls:
  - "Documented alternative: UnmapViewOfFile။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwUnmapViewOfSection ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, unmap view]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtUnmapViewOfSection(
  HANDLE ProcessHandle,
  PVOID  BaseAddress
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| ProcessHandle | HANDLE | View ရှိတဲ့ process ရဲ့ လက်မှတ်နံပါတ် (handle) — OpenProcess ကရတာ ရဲ့ လက်မှတ်နံပါတ် (handle) — OpenProcess ကရတာ ရဲ့ လက်မှတ်နံပါတ် (handle) — OpenProcess ကရတာ |
| BaseAddress | PVOID | Map တုန်းက ရခဲ့တဲ့ address |

## တန်ဖိုးများ

**[Return value တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/ntunmapviewofsection/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ProcessHandle`** — process ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenProcess။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |

## Return value — NTSTATUS

| NTSTATUS | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter တစ်ခုခု မှားနေတယ် |

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

Map လုပ်ထားတဲ့ section ကို memory ကနေ ဖြုတ်ချတဲ့ NT API ကို process hollowing မှာ သုံးတယ် — ပစ်မှတ် process ရဲ့ မူရင်း image ကို unmap လုပ်ပြီး နေရာလွတ်မှာ ကိုယ့် payload ကို အစားထိုး တင်တဲ့ သဘောပါ (Process Hollowing, T1055.012)။ ဒါကြောင့် process နာမည်က ပုံမှန်လိုထင်ရပေမယ့် အထဲမှာ run နေတာက malware ဖြစ်နေတတ်တယ်။

ကာကွယ်သူကြည့်ရမှာ — Sysmon Event 25 (ProcessTampering)၊ process ရဲ့ disk ပေါ်က image နဲ့ memory ထဲက image မတူတာ၊ parent-child ဆက်ဆံရေး ထူးဆန်းတာမျိုးပါ။

ကာကွယ်ရန် — Sysmon 25 နဲ့ EDR hollow detection ကို ဖွင့်ထားပါ။
