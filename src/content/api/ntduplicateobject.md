---
name: NtDuplicateObject
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  DuplicateHandle ရဲ့ NT version။ Handle ကို process တစ်ခုကနေ နောက်တစ်ခုထဲ ကူးပေးတယ်။
why_use: >-
  Handle hijacking research, handle share လုပ်တာမှာ သုံးတယ်။ ပုံမှန်ဆို DuplicateHandle ပဲ။
related: [NtClose, NtQueryObject]
pitfalls:
  - "Documented alternative: DuplicateHandle။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwDuplicateObject ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, duplicate handle]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtDuplicateObject(
  HANDLE      SourceProcessHandle,
  HANDLE      SourceHandle,
  HANDLE      TargetProcessHandle,
  PHANDLE     TargetHandle,
  ACCESS_MASK DesiredAccess,
  ULONG       HandleAttributes,
  ULONG       Options
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| SourceProcessHandle | HANDLE | လက်မှတ်နံပါတ် (handle) မူရင်းရှိတဲ့ process |
| SourceHandle | HANDLE | ကူးမယ့် ပစ္စည်းရဲ့ လက်မှတ်နံပါတ် (handle) |
| TargetProcessHandle | HANDLE | လက်ခံမယ့် process ရဲ့ လက်မှတ်နံပါတ် (handle) — OpenProcess ကရတာ ရဲ့ လက်မှတ်နံပါတ် (handle) — OpenProcess ကရတာ ရဲ့ လက်မှတ်နံပါတ် (handle) — OpenProcess ကရတာ |
| TargetHandle | PHANDLE | ကူးရတဲ့ လက်မှတ်နံပါတ် (handle) အသစ် ဒီထဲ ထည့်ပေးတယ် (OUT) |
| DesiredAccess | ACCESS_MASK | အသစ် လက်မှတ်နံပါတ် (handle) ရဲ့ access — DUPLICATE_SAME_ACCESS ဆိုရင် မူရင်းအတိုင်း |
| HandleAttributes | ULONG | OBJ_INHERIT စသဖြင့် |
| Options | ULONG | DUPLICATE_CLOSE_SOURCE (0x1) / DUPLICATE_SAME_ACCESS (0x2) |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Options — DUPLICATE_* flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `DUPLICATE_CLOSE_SOURCE` | `0x00000001` | မူရင်း handle ကို ပိတ်ပစ် |
| `DUPLICATE_SAME_ACCESS` | `0x00000002` | Access အတူတူပဲ ပေး |
| `DUPLICATE_SAME_ATTRIBUTES` | `0x00000004` | Attribute အတူတူပဲ |

### Handle attribute flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `OBJ_INHERIT` | `0x00000002` | Child ဆက်ခံခွင့်ရ |
| `OBJ_PROTECT_CLOSE` | `0x00000001` | ပိတ်ခွင့်မပေး |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`SourceProcessHandle`** — process ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenProcess / CreateProcessW (NT ဆို NtOpenProcess)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **`SourceHandle`** — ပစ္စည်း ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`TargetProcessHandle`** — process ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: OpenProcess။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **`TargetHandle`** — ပစ္စည်း ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`DesiredAccess`** — ပစ္စည်း ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PHANDLE` | Handle လက်မှတ်နံပါတ် ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `ACCESS_MASK` | ဘာလုပ်ခွင့် တောင်းတယ်ဆိုတဲ့ bit တွေ စုထားတဲ့ ကိန်း။ ဥပမာ PROCESS_VM_READ | PROCESS_QUERY_INFORMATION လို OR နဲ့ ပေါင်းပေးရတယ် |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |

## Return value — NTSTATUS

| NTSTATUS | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC0000008 STATUS_INVALID_HANDLE | လက်မှတ်နံပါတ် (handle) မှားတယ် / ပိတ်ပြီးသား |

## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

DuplicateHandle ရဲ့ NT ပုံစံဖြစ်လို့ handle ပွားယူတဲ့ နည်းလမ်းကို အောက်အဆင့်ကနေ လုပ်ဖို့ သုံးတယ် — LSASS handle ကို ပွားယူပြီး credential ထုတ်ယူတဲ့ chain မှာ ပါဝင်တယ် (T1003.001)။ Win32 API hook တွေကို ကျော်သွားချင်လို့ NT API ကို တိုက်ရိုက်သုံးတဲ့ သဘောပါ (Native API, T1106)။

ကာကွယ်သူကြည့်ရမှာ — Sysmon Event 10 (ProcessAccess) မှာ lsass.exe ပစ်မှတ်ထားတဲ့ မှတ်တမ်းတွေ၊ handle enumeration လုပ်နေတဲ့ process တွေပါ။

ကာကွယ်ရန် — Credential Guard နဲ့ LSASS PPL ကို ဖွင့်ထားပြီး kernel telemetry ရှိတဲ့ EDR သုံးပါ။
