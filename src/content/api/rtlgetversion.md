---
name: RtlGetVersion
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: Windows 2000+
summary: "Windows version အမှန်ကို ပြန်ပေးတယ် — compatibility shim က လိမ်တာ မခံရဘူး။ GetVersionExW က manifest မပါရင် Windows 8 လို့ လိမ်တတ်ပေမဲ့ ဒါက အမှန်ပဲ ပြန်တယ်။"
why_use: "Windows version အတိအကျ သိဖို့ လိုတဲ့အခါ — ဒါက အသုံးအများဆုံး Rtl function တွေထဲက တစ်ခု။"
related: [RtlVerifyVersionInfo, GetVersionExW]
pitfalls:
  - "Documented alternative: GetVersionExW — ဒါပေမဲ့ app manifest မှာ supportedOS မပါရင် version အနိမ့် ပြန်တယ်။ Version helper (IsWindows10OrGreater) ကလည်း manifest ပေါ် မူတည်တယ်။"
  - "dwOSVersionInfoSize ကို struct အရွယ်နဲ့ ကြိုဖြည့်ထားရတယ် — မဖြည့်ရင် STATUS_INVALID_PARAMETER ကျတယ်။"
  - "RTL_OSVERSIONINFOEXW သုံးရင် service pack / suite အချက်အလက်ပါ ရတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး (အချို့ Rtl* က winternl.h မှာ တစ်စိတ်တစ်ပိုင်း ပါတယ်)။ Zw* အတွဲ မရှိဘူး — ဒါက syscall မဟုတ်ဘဲ ntdll ထဲက user-mode helper ပဲ။ Signature/struct ကို phnt နဲ့ တိုက်စစ်ပါ။"
keywords: [undocumented, ntdll, rtl, get version, windows version]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS RtlGetVersion(
  PRTL_OSVERSIONINFOW VersionInformation
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| VersionInformation | <span class="sal sal-inout">[in, out]</span> | PRTL_OSVERSIONINFOW | Version အချက်အလက် ထည့်ပေးမယ့် struct (dwOSVersionInfoSize ကြိုဖြည့်ထား) |

## Values

**[RTL_OSVERSIONINFOW field များ, Version နံပါတ် အဓိပ္ပာယ် Values →](/gwapi/api/rtlgetversion/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `Struct` | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Version ရပြီ |
| 0xC000000D STATUS_INVALID_PARAMETER | dwOSVersionInfoSize မမှန်ဘူး |

## Example

```c
RTL_OSVERSIONINFOW ver = { sizeof(ver) };
NTSTATUS st = RtlGetVersion(&ver);
if (NT_SUCCESS(st)) {
    // ver.dwMajorVersion, ver.dwMinorVersion, ver.dwBuildNumber
    // ဥပမာ 10.0.22631 = Windows 11
}
```
