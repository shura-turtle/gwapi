---
name: RtlVerifyVersionInfo
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: Windows 2000+
summary: "Windows version က လိုချင်တဲ့ အခြေအနေ (ဥပမာ “10.0 ထက် ကြီးရမယ်”) နဲ့ ကိုက်လား စစ်ပေးတယ်။ VerifyVersionInfoW အောက်က NT function — shim လိမ်တာ မခံရဘူး။"
why_use: "Version စစ်တာကို manifest shim မထိဘဲ အမှန်အတိုင်း လုပ်ချင်တဲ့အခါ။"
related: [RtlGetVersion]
pitfalls:
  - "Documented alternative: VerifyVersionInfoW + VerSetConditionMask — documented ဒါပေမဲ့ shim ထိတယ်။ RtlGetVersion နဲ့ ကိုယ်တိုင် နှိုင်းတာလည်း ရှင်းတယ်။"
  - "ConditionMask ကို VER_SET_CONDITION macro နဲ့ ဆောက်ရတယ် — လက်နဲ့ ရေးရင် မှားလွယ်တယ်။"
  - "TypeMask မှာ စစ်မယ့် field တွေပဲ ထည့်ရတယ် — မစစ်တဲ့ field ကို ထည့်ရင် အဖြေ လွဲတတ်တယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး (အချို့ Rtl* က winternl.h မှာ တစ်စိတ်တစ်ပိုင်း ပါတယ်)။ Zw* အတွဲ မရှိဘူး — ဒါက syscall မဟုတ်ဘဲ ntdll ထဲက user-mode helper ပဲ။ Signature/struct ကို phnt နဲ့ တိုက်စစ်ပါ။"
keywords: [undocumented, ntdll, rtl, verify version]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS RtlVerifyVersionInfo(
  PRTL_OSVERSIONINFOEXW VersionInfo,
  ULONG                 TypeMask,
  ULONGLONG             ConditionMask
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| VersionInfo | <span class="sal sal-in">[in]</span> | PRTL_OSVERSIONINFOEXW | လိုချင်တဲ့ version တန်ဖိုးတွေ ဖြည့်ထားတဲ့ struct |
| TypeMask | <span class="sal sal-in">[in]</span> | ULONG | ဘယ် field တွေ စစ်မလဲ (VER_MAJORVERSION စသည်) |
| ConditionMask | <span class="sal sal-in">[in]</span> | ULONGLONG | ဘယ်လို နှိုင်းမလဲ (ကြီးရမယ်/တူရမယ်) — VER_SET_CONDITION နဲ့ ဆောက် |

## Values

**[TypeMask (VER_*), Condition Values →](/gwapi/api/rtlverifyversioninfo/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `ULONGLONG` | 64-bit အပေါင်းကိန်း |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `Struct` | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အခြေအနေ ကိုက်တယ် |
| 0xC0000059 STATUS_REVISION_MISMATCH | အခြေအနေ မကိုက်ဘူး — version မလောက်ဘူး |

## Example

```c
RTL_OSVERSIONINFOEXW req = { sizeof(req) };
req.dwMajorVersion = 10;
ULONGLONG cond = 0;
VER_SET_CONDITION(cond, VER_MAJORVERSION, VER_GREATER_EQUAL);
NTSTATUS st = RtlVerifyVersionInfo(&req, VER_MAJORVERSION, cond);
BOOL isWin10Plus = NT_SUCCESS(st);
```
