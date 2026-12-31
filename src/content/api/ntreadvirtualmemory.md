---
name: NtReadVirtualMemory
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: >-
  ReadProcessMemory ရဲ့ NT version။ တခြား process memory ဖတ်တယ်။
why_use: >-
  Win32 ကျော်ချင်တဲ့အခါ။ ပုံမှန်ဆို ReadProcessMemory ပဲ။
related: [NtWriteVirtualMemory]
pitfalls:
  - "Documented alternative: ReadProcessMemory။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwReadVirtualMemory ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ။"
keywords: [undocumented, ntdll, read memory]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtReadVirtualMemory(
  HANDLE  ProcessHandle,
  PVOID   BaseAddress,
  PVOID   Buffer,
  SIZE_T  BufferSize,
  PSIZE_T NumberOfBytesRead
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | ပစ်မှတ် process ရဲ့ handle — NtOpenProcess / OpenProcess ကရတာ |
| BaseAddress | <span class="sal sal-in">[in]</span> | PVOID | Target ထဲက ဖတ်မယ့် address |
| Buffer | <span class="sal sal-out">[out]</span> | PVOID | ကိုယ့်ဘက်က လက်ခံမယ့် buffer |
| BufferSize | <span class="sal sal-in">[in]</span> | SIZE_T | ဖတ်မယ့် byte အရေအတွက် |
| NumberOfBytesRead | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PSIZE_T | တကယ်ဖတ်ရတဲ့ အရေအတွက်၊ မလိုရင် NULL |

## Values

**[Return value Values →](/gwapi/api/ntreadvirtualmemory/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ProcessHandle`** — process ရဲ့ handle။ ရတဲ့နေရာ: OpenProcess။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ PROCESS_* access အတွင်းပဲ — ဥပမာ ဖတ်ဖို့ PROCESS_VM_READ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `SIZE_T` | Memory အရွယ်အစား ကိန်း။ 64-bit Windows မှာ 64-bit — buffer အရွယ်တွေ ဒါနဲ့ပေးတယ် |
| `PSIZE_T` | SIZE_T variable ရဲ့ လိပ်စာ — အဖြေအရွယ် ရေးပေးဖို့ |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value — NTSTATUS

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000022 STATUS_ACCESS_DENIED | Access မလောက်ဘူး။ Protected process / privilege လိုတာ ဖြစ်နိုင်တယ် |
| 0xC0000005 STATUS_ACCESS_VIOLATION | Address မှားတယ် / ဖတ်ခွင့်မရှိဘူး |
| 0x8000000D STATUS_PARTIAL_COPY | တစ်စိတ်တစ်ပိုင်းပဲ ဖတ်ရတယ် |

## Malicious usage

**Attacker view** — ReadProcessMemory ရဲ့ NT version — LSASS memory ဖတ်ပြီး credential ထုတ်တာ (T1003.001) ကို hook ရှောင်ဖို့ (T1106) တိုက်ရိုက် ခေါ်ကြတယ်။ Browser / token ဖတ်တဲ့ stealer တွေလည်း သုံးတယ်။

**Defender view** — Sysmon 10 မှာ VM_READ access နဲ့ LSASS ကို ဖွင့်တာက အဓိက signal ပဲ၊ ETW Threat Intelligence က read ကိုယ်တိုင်ကိုလည်း မှတ်နိုင်တယ်။ Source process က ပုံမှန် LSASS ကို ဖတ်စရာ မရှိတဲ့ program ဖြစ်နေတာက သံသယဖြစ်စရာ။

Defense — LSASS ကို VM_READ နဲ့ ဖွင့်တာ (Sysmon 10) ကို alert ထားပြီး Credential Guard / LSASS PPL ဖွင့်ထားပါ။
