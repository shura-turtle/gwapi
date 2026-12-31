---
name: NtQueryInformationToken
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Token ရဲ့ အချက်အလက် မေးတယ် — ဘယ်သူလဲ (SID)၊ group တွေ၊ privilege တွေ၊ elevated လား၊ integrity level စသဖြင့်။ GetTokenInformation အောက်က NT function။"
why_use: "NT layer ကနေ သွားချင်တဲ့အခါ။ ဘာ မေးမလဲ ဆိုတာ info class က ဆုံးဖြတ်တယ်။"
related: [NtOpenProcessToken, NtAdjustPrivilegesToken]
pitfalls:
  - "Documented alternative: GetTokenInformation — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "Buffer မလောက်ရင် STATUS_BUFFER_TOO_SMALL ပြန်ပြီး ReturnLength မှာ လိုတဲ့အရွယ် ပါတယ် — အဲဒီအရွယ်နဲ့ ပြန်ခေါ်ရတယ် (နှစ်ဆင့် ခေါ်ပုံ)။"
  - "TOKEN_QUERY access လိုတယ်။"
  - "TokenLinkedToken မေးရင် handle ပြန်ရတယ် — ပိတ်ဖို့ မမေ့နဲ့။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwQueryInformationToken ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, query token, elevation, integrity, sid]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtQueryInformationToken(
  HANDLE                  TokenHandle,
  TOKEN_INFORMATION_CLASS TokenInformationClass,
  PVOID                   TokenInformation,
  ULONG                   TokenInformationLength,
  PULONG                  ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | Token ရဲ့ handle (TOKEN_QUERY ပါရမယ်) |
| TokenInformationClass | <span class="sal sal-in">[in]</span> | TOKEN_INFORMATION_CLASS | ဘာမေးမလဲ — အောက်က တန်ဖိုးများ ကြည့် |
| TokenInformation | <span class="sal sal-out">[out]</span> | PVOID | အဖြေ ထည့်ပေးမယ့် buffer — class အလိုက် struct ကွာတယ် |
| TokenInformationLength | <span class="sal sal-in">[in]</span> | ULONG | Buffer အရွယ်အစား (byte) |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PULONG | တကယ်လိုတဲ့ အရွယ်အစား ပြန်ရေးပေးတယ် |

## Values

**[TokenInformationClass Values →](/gwapi/api/ntqueryinformationtoken/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `PULONG` | ULONG variable ရဲ့ လိပ်စာ — အဖြေရေးပေးဖို့ (OUT) |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `Token` | Process/thread ရဲ့ လုံခြုံရေး လက်မှတ် — ဘယ်သူ၊ ဘာ privilege ရှိလဲ ဆိုတာ ပါတယ် |
| `Buffer` | Data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် STATUS_BUFFER_TOO_SMALL / INFO_LENGTH_MISMATCH ပြန်တယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အဖြေ ရပြီ |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Buffer သေးတယ် — ReturnLength ကြည့်ပြီး ပြန်ခေါ် |
| 0xC0000003 STATUS_INVALID_INFO_CLASS | Class မမှန်ဘူး |
| 0xC0000022 STATUS_ACCESS_DENIED | TOKEN_QUERY access မပါဘူး |

## Example

```c
// Elevated (admin အခွင့်နဲ့ run နေလား) စစ်တာ
TOKEN_ELEVATION elev;
ULONG len;
NTSTATUS st = NtQueryInformationToken(hToken, TokenElevation,
    &elev, sizeof(elev), &len);
BOOL isElevated = NT_SUCCESS(st) && elev.TokenIsElevated;
```
