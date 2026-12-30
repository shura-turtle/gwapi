---
name: RtlImageNtHeader
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Memory ထဲ load ထားတဲ့ PE file (exe/dll) ရဲ့ NT headers လိပ်စာ ရှာပေးတယ် — DOS header ကနေ e_lfanew လိုက်ပြီး စစ်ပေးတာ။"
why_use: "PE file ကို ကိုယ်တိုင် parse လုပ်တဲ့အခါ (loader, packer, analysis tool) — signature စစ်တာပါ ပါပြီးသား။"
related: [RtlImageDirectoryEntryToData, RtlPcToFileHeader, GetModuleHandleW]
pitfalls:
  - "Documented alternative: ကိုယ်တိုင် parse: (PIMAGE_NT_HEADERS)((BYTE*)base + ((PIMAGE_DOS_HEADER)base)->e_lfanew) — ဒါပေမဲ့ စစ်ဆေးမှုတွေ ကိုယ်တိုင် လုပ်ရတယ်။"
  - "PE မဟုတ်ရင် / signature မမှန်ရင် NULL ပြန်တယ် — စစ်ပြီးမှ သုံး။"
  - "Base က memory ထဲ map လုပ်ထားတဲ့ image ရဲ့ အစ ဖြစ်ရမယ် — file ကို ဒီအတိုင်း ဖတ်ထားတဲ့ buffer ဆိုရင် offset တွေ မတူဘူး (RtlImageDirectoryEntryToData မှာ MappedAsImage ခွဲရတာ ဒါကြောင့်)။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး (အချို့ Rtl* က winternl.h မှာ တစ်စိတ်တစ်ပိုင်း ပါတယ်)။ Zw* အတွဲ မရှိဘူး — ဒါက syscall မဟုတ်ဘဲ ntdll ထဲက user-mode helper ပဲ။ Signature/struct ကို phnt နဲ့ တိုက်စစ်ပါ။"
keywords: [undocumented, ntdll, rtl, image nt header, pe, parse]
last_updated: "2026-12-30"
---

## Prototype

```c
PIMAGE_NT_HEADERS RtlImageNtHeader(
  PVOID Base
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| Base | PVOID | PE image ရဲ့ base လိပ်စာ (ဥပမာ HMODULE) |

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### IMAGE_NT_HEADERS အထဲက အရေးကြီးတာများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `Signature` | `0x00004550` | 'PE\0\0' လက်မှတ် |
| `FileHeader.Machine` | `USHORT` | CPU အမျိုးအစား (0x8664 = x64, 0x14c = x86) |
| `FileHeader.NumberOfSections` | `USHORT` | Section အရေအတွက် |
| `OptionalHeader.AddressOfEntryPoint` | `ULONG` | Entry point RVA |
| `OptionalHeader.ImageBase` | `ULONGLONG` | မူလ load လုပ်ချင်တဲ့ လိပ်စာ |
| `OptionalHeader.DataDirectory[]` | `16 ခု` | Export/import စတဲ့ directory တွေ |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `Struct` | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| `USHORT` | 16-bit အပေါင်းကိန်း |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `ULONGLONG` | 64-bit အပေါင်းကိန်း |

## Return value

| တန်ဖိုး | အဓိပ္ပာယ် |
|---|---|
| PIMAGE_NT_HEADERS | NT headers လိပ်စာ — မမှန်ရင် NULL |

## Example

```c
PIMAGE_NT_HEADERS nt = RtlImageNtHeader(GetModuleHandleW(NULL));
if (nt) {
    // nt->OptionalHeader.AddressOfEntryPoint စသည်
}
```
