---
name: NtAdjustPrivilegesToken
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Token ထဲက privilege တွေကို enable/disable လုပ်တယ် — ဥပမာ SeDebugPrivilege ကို ဖွင့်မှ တခြား process တွေ ဖွင့်လို့ရတာ။ AdjustTokenPrivileges အောက်က NT function။"
why_use: "NT layer ကနေ သွားချင်တဲ့အခါ။ Privilege အသစ် ထည့်ပေးတာ မဟုတ်ဘူး — token ထဲ ရှိပြီးသားကိုပဲ ဖွင့်/ပိတ် လုပ်တာ။"
related: [NtOpenProcessToken, NtQueryInformationToken]
pitfalls:
  - "Documented alternative: AdjustTokenPrivileges — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "STATUS_NOT_ALL_ASSIGNED (0x106) က success လိုလို နဲ့ ပြန်တယ် (NT_SUCCESS ဖြစ်တယ်) — ဒါပေမဲ့ privilege တချို့ မရလိုက်ဘူး ဆိုတဲ့ အဓိပ္ပာယ်။ သေချာ စစ်ရတယ်။"
  - "Token ထဲမှာ မရှိတဲ့ privilege ကို enable လုပ်လို့မရဘူး — admin ဖြစ်တိုင်း privilege အကုန် ရှိတာ မဟုတ်ဘူး။"
  - "TOKEN_ADJUST_PRIVILEGES access နဲ့ token handle ဖွင့်ထားရမယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwAdjustPrivilegesToken ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, privilege, token, sedebug, enable]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtAdjustPrivilegesToken(
  HANDLE            TokenHandle,
  BOOLEAN           DisableAllPrivileges,
  PTOKEN_PRIVILEGES NewState,
  ULONG             BufferLength,
  PTOKEN_PRIVILEGES PreviousState,
  PULONG            ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | Token ရဲ့ handle (TOKEN_ADJUST_PRIVILEGES ပါရမယ်) |
| DisableAllPrivileges | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE ဆို အကုန် ပိတ်ပြီး NewState ကို လျစ်လျူရှုတယ် |
| NewState | <span class="sal sal-in">[in]</span> | PTOKEN_PRIVILEGES | ဖွင့်/ပိတ် လုပ်မယ့် privilege စာရင်း (LUID + attribute) |
| BufferLength | <span class="sal sal-in">[in]</span> | ULONG | PreviousState buffer အရွယ်အစား၊ မလိုရင် 0 |
| PreviousState | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PTOKEN_PRIVILEGES | အရင် အခြေအနေ ပြန်ရေးပေးတယ်၊ မလိုရင် NULL |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PULONG | လိုတဲ့ အရွယ်အစား၊ မလိုရင် NULL |

## Values

**[LUID_AND_ATTRIBUTES.Attributes, အသုံးများတဲ့ privilege LUID များ Values →](/gwapi/api/ntadjustprivilegestoken/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOLEAN` | 1-byte ဟုတ်/မဟုတ်။ Win32 BOOL (4-byte) နဲ့ မတူဘူး — TRUE=1, FALSE=0 |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `PULONG` | ULONG variable ရဲ့ လိပ်စာ — အဖြေရေးပေးဖို့ (OUT) |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `Token` | Process/thread ရဲ့ လုံခြုံရေး လက်မှတ် — ဘယ်သူ၊ ဘာ privilege ရှိလဲ ဆိုတာ ပါတယ် |
| `Privilege` | အထူးခွင့် (ဥပမာ SeDebugPrivilege)။ Token ထဲမှာ ရှိပေမဲ့ enable လုပ်ထားမှ သုံးလို့ရတယ် |
| `Struct` | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အကုန် ပြောင်းပြီးပြီ |
| 0x00000106 STATUS_NOT_ALL_ASSIGNED | တချို့ privilege မရလိုက်ဘူး — success မဟုတ်ဘူး၊ သတိထား |
| 0xC0000022 STATUS_ACCESS_DENIED | TOKEN_ADJUST_PRIVILEGES access မပါဘူး |

## Example

```c
// SeDebugPrivilege (LUID 20) enable လုပ်တာ
TOKEN_PRIVILEGES tp;
tp.PrivilegeCount = 1;
tp.Privileges[0].Luid.LowPart = 20; // SeDebugPrivilege
tp.Privileges[0].Luid.HighPart = 0;
tp.Privileges[0].Attributes = SE_PRIVILEGE_ENABLED;
NTSTATUS st = NtAdjustPrivilegesToken(hToken, FALSE, &tp,
    0, NULL, NULL);
if (st == STATUS_NOT_ALL_ASSIGNED) { /* privilege မရှိဘူး */ }
```


## Malicious usage

**Attacker view** — AdjustTokenPrivileges ရဲ့ native (ntdll) ဗားရှင်းဖြစ်ပြီး SeDebugPrivilege လို privilege တွေ ဖွင့်ဖို့ Win32 layer ကို ကျော်ပြီး သုံးတယ် (T1106 Native API၊ T1134)။ သဘောတရားအရ တိုက်ခိုက်သူက EDR hook တွေကို ရှောင်ရင်း privilege ဖွင့်လိုက်ရင် LSASS memory ဖတ်ပြီး credential ခိုးတာ (T1003.001)၊ token ခိုးတာတွေ ဆက်လုပ်နိုင်သွားတယ်။

**Defender view** — Security 4672 (Special Logon), 4673/4674 (privileged object/service သုံးတာ) နဲ့ Sysmon 10 (ProcessAccess — LSASS ကို ဖွင့်တဲ့ process) ကို ကြည့်ပါ။ ETW-TI ကလည်း native API အလွဲသုံးမှုကို ဖမ်းနိုင်တယ်။

Defense — LSA Protection (RunAsPPL) နဲ့ Credential Guard ဖွင့်ပါ၊ SeDebugPrivilege ကို admin မှာပဲ ထားပါ၊ EDR ကို update ထားပါ။
