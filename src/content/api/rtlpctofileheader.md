---
name: RtlPcToFileHeader
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Code လိပ်စာ (PC) တစ်ခုပေးရင် အဲဒီ code ပါတဲ့ module (exe/dll) ရဲ့ base လိပ်စာ ပြန်ရှာပေးတယ် — “ဒီ လိပ်စာက ဘယ် DLL ထဲကလဲ” ဆိုတဲ့ မေးခွန်း။"
why_use: "Crash/exception ဖြစ်တဲ့ လိပ်စာက ဘယ် module လဲ သိချင်တဲ့အခါ၊ stack trace လုပ်တဲ့အခါ။"
related: [RtlImageNtHeader, RtlImageDirectoryEntryToData, GetModuleHandleExW]
pitfalls:
  - "Documented alternative: GetModuleHandleExW(GET_MODULE_HANDLE_EX_FLAG_FROM_ADDRESS, ...) — documented၊ ပုံမှန်ဆို အဲဒါပဲ။"
  - "Module ထဲမှာ မရှိတဲ့ လိပ်စာ (heap/stack/JIT code) ဆို NULL ပြန်တယ်။"
  - "BaseOfImage က OUT parameter — လိပ်စာ ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ ပေးရတယ်။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး (အချို့ Rtl* က winternl.h မှာ တစ်စိတ်တစ်ပိုင်း ပါတယ်)။ Zw* အတွဲ မရှိဘူး — ဒါက syscall မဟုတ်ဘဲ ntdll ထဲက user-mode helper ပဲ။ Signature/struct ကို phnt နဲ့ တိုက်စစ်ပါ။"
keywords: [undocumented, ntdll, rtl, pc to file header, module base]
last_updated: "2026-12-30"
---

## Prototype

```c
PVOID RtlPcToFileHeader(
  PVOID  PcValue,
  PVOID *BaseOfImage
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| PcValue | <span class="sal sal-in">[in]</span> | PVOID | စစ်ချင်တဲ့ code/data လိပ်စာ |
| BaseOfImage | <span class="sal sal-out">[out]</span> | PVOID* | Module base လိပ်စာ ပြန်ရေးပေးတယ် (OUT) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Return / BaseOfImage

| Name | Hex | Meaning |
|---|---|---|
| `NULL မဟုတ်` | `—` | Module base လိပ်စာ (return နဲ့ BaseOfImage တူတယ်) |
| `NULL` | `NULL` | ဘယ် module ထဲမှာမှ မရှိဘူး |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |

## Return value

| Value | Meaning |
|---|---|
| PVOID | Module base လိပ်စာ — မတွေ့ရင် NULL |

## Example

```c
PVOID base = NULL;
PVOID result = RtlPcToFileHeader((PVOID)SomeFunction, &base);
// base = SomeFunction ပါတဲ့ DLL/exe ရဲ့ base လိပ်စာ
```
