---
name: NtCreateSection
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  CreateFileMappingW ရဲ့ NT version။ Section object (shared memory / file mapping) ဆောက်တယ်။
why_use: >-
  Section ကို process တွေကြား share လုပ်တာ၊ image section ဆောက်တာ research မှာ သုံးတယ်။ ပုံမှန်ဆို CreateFileMappingW ပဲ။
related: [NtMapViewOfSection]
pitfalls:
  - "Documented alternative: CreateFileMappingW။"
  - "SEC_IMAGE က executable load လုပ်တဲ့ ပုံစံ — loader research မှာ အရေးကြီးတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwCreateSection ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, section, file mapping]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateSection(
  PHANDLE            SectionHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  PLARGE_INTEGER     MaximumSize,
  ULONG              SectionPageProtection,
  ULONG              AllocationAttributes,
  HANDLE             FileHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SectionHandle | <span class="sal sal-out">[out]</span> | PHANDLE | ရလာမယ့် section ရဲ့ handle (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | SECTION_MAP_READ / SECTION_MAP_WRITE / SECTION_MAP_EXECUTE |
| ObjectAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | POBJECT_ATTRIBUTES | OBJECT_ATTRIBUTES struct — နာမည် (UNICODE_STRING), root directory ရဲ့ handle, attributes တွေ စုထားတာ။ Beginner အတွက်: InitializeObjectAttributes() နဲ့ ပြင်ဆင်ရတယ်။ နာမည်ပေးချင်မှ သုံး |
| MaximumSize | <span class="sal sal-in">[in]</span> | PLARGE_INTEGER | Section အရွယ်အစား |
| SectionPageProtection | <span class="sal sal-in">[in]</span> | ULONG | PAGE_READWRITE / PAGE_EXECUTE_READWRITE စသဖြင့် |
| AllocationAttributes | <span class="sal sal-in">[in]</span> | ULONG | SEC_COMMIT / SEC_IMAGE စသဖြင့် |
| FileHandle | <span class="sal sal-in">[in]</span> | HANDLE | File-backed ဆိုရင် ဖွင့်ထားတဲ့ဖိုင်ရဲ့ handle — CreateFileW ကရတာ၊ anonymous ဆို NULL |

## Values

**[SectionPageProtection (PAGE_*), DesiredAccess (SECTION_*) Values →](/gwapi/api/ntcreatesection/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`SectionHandle`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`ObjectAttributes`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`FileHandle`** — ဖိုင် ရဲ့ handle။ ရတဲ့နေရာ: CreateFileW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ GENERIC_READ/GENERIC_WRITE အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PHANDLE` | Handle handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `ACCESS_MASK` | ဘာလုပ်ခွင့် တောင်းတယ်ဆိုတဲ့ bit တွေ စုထားတဲ့ ကိန်း။ ဥပမာ PROCESS_VM_READ | PROCESS_QUERY_INFORMATION လို OR နဲ့ ပေါင်းပေးရတယ် |
| `POBJECT_ATTRIBUTES` | NT API မှာ ပစ္စည်းနာမည်နဲ့ attribute တွေ စုပေးတဲ့ struct ရဲ့ လိပ်စာ။ InitializeObjectAttributes() နဲ့ ပြင်ဆင်ရတယ် |
| `PLARGE_INTEGER` | 64-bit ကိန်း (LARGE_INTEGER) ရဲ့ လိပ်စာ — ဖိုင်အရွယ်၊ file pointer လို ကြီးတဲ့ကိန်းတွေ |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **Section** | memory အပိုင်းတစ်ခု မျှသုံးဖို့ ပစ္စည်း။ ဖိုင်ကို memory လို map လုပ်တာ၊ process အချင်းချင်း data မျှတာ ဒါနဲ့လုပ်တယ် |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter တစ်ခုခု မှားနေတယ် |

## Malicious usage

**Attacker view** — CreateFileMappingW ရဲ့ native (NT) ပုံစံဖြစ်လို့ section-based injection မှာ ပိုပြီး အောက်အဆင့်ကနေ တိုက်ရိုက်ခေါ်သုံးလေ့ရှိတယ် (Process Injection, T1055)။ Win32 API ကို စောင့်ကြည့်တဲ့ hook တွေကို ကျော်သွားချင်တဲ့အခါ NT API ကို တိုက်ရိုက်သုံးတဲ့ သဘောပါ (Native API, T1106)။ Section ထဲ payload ထည့်ပြီး တခြား process မှာ map လုပ်တဲ့ chain ရဲ့ အစဖြစ်တယ်။

**Defender view** — Sysmon Event 10 (ProcessAccess) နဲ့ 8 (CreateRemoteThread)၊ ntdll ကို တိုက်ရိုက်ခေါ်နေတဲ့ unsigned process တွေပါ။

Defense — kernel-level telemetry ရှိတဲ့ EDR သုံးပါ၊ user-mode hook တစ်ခုတည်းနဲ့ မလုံလောက်ပါဘူး။
