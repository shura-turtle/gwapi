---
name: NtOpenProcessToken
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Process ရဲ့ token (လုံခြုံရေး လက်မှတ်) ကို ဖွင့်ပြီး handle ပေးတယ်။ OpenProcessToken အောက်က NT function။"
why_use: "NT layer ကနေ သွားချင်တဲ့အခါ။ Token ရမှ privilege ပြင်တာ၊ ဘယ်သူလဲ စစ်တာ လုပ်လို့ရတယ်။"
related: [NtAdjustPrivilegesToken, NtQueryInformationToken, NtOpenProcess]
pitfalls:
  - "Documented alternative: OpenProcessToken — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "Process handle မှာ PROCESS_QUERY_INFORMATION (ဒါမှမဟုတ် QUERY_LIMITED) access ပါရမယ်။"
  - "ကိုယ့် process ဆိုရင် NtCurrentProcess() pseudo-handle နဲ့ ဖွင့်လို့ရတယ် — process handle သီးသန့် ဖွင့်စရာ မလိုဘူး။"
  - "ရတဲ့ token handle ကို သုံးပြီးရင် NtClose/CloseHandle နဲ့ ပိတ်ရတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwOpenProcessToken ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, open process token, token]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtOpenProcessToken(
  HANDLE      ProcessHandle,
  ACCESS_MASK DesiredAccess,
  PHANDLE     TokenHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ProcessHandle | <span class="sal sal-in">[in]</span> | HANDLE | Process ရဲ့ handle (PROCESS_QUERY_INFORMATION ပါရမယ်) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | Token မှာ တောင်းတဲ့ အခွင့် — အောက်က တန်ဖိုးများ ကြည့် |
| TokenHandle | <span class="sal sal-out">[out]</span> | PHANDLE | ဖွင့်ရတဲ့ token ရဲ့ handle ဒီထဲ ထည့်ပေးတယ် (OUT) |

## Values

**[DesiredAccess (TOKEN_*) Values →](/gwapi/api/ntopenprocesstoken/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `ACCESS_MASK` | ဘာလုပ်ခွင့် တောင်းတယ်ဆိုတဲ့ bit တွေ စုထားတဲ့ ကိန်း။ OR (\\|) နဲ့ ပေါင်းပေးရတယ် |
| `PHANDLE` | Handle handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `Token` | Process/thread ရဲ့ လုံခြုံရေး လက်မှတ် — ဘယ်သူ၊ ဘာ privilege ရှိလဲ ဆိုတာ ပါတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | ဖွင့်ပြီးပြီ |
| 0xC0000022 STATUS_ACCESS_DENIED | Process access မလောက်ဘူး / protected process |
| 0xC0000008 STATUS_INVALID_HANDLE | Process handle မှားတယ် |

## Example

```c
HANDLE hToken;
NTSTATUS st = NtOpenProcessToken(NtCurrentProcess(),
    TOKEN_ADJUST_PRIVILEGES | TOKEN_QUERY, &hToken);
```
