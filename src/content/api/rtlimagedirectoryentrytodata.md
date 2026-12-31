---
name: RtlImageDirectoryEntryToData
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "PE file ရဲ့ data directory (export table, import table, resource စသည်) လိပ်စာ ရှာပေးတယ် — RVA ကနေ တကယ့် လိပ်စာ ပြောင်းပေးတာ။"
why_use: "Export table ကနေ function ရှာတာ၊ import table စစ်တာ စတဲ့ PE parse အလုပ်တွေ။ GetProcAddress အတွင်းပိုင်းမှာလည်း ဒီသဘောပဲ။"
related: [RtlImageNtHeader, RtlPcToFileHeader, GetProcAddress]
pitfalls:
  - "Documented alternative: ကိုယ်တိုင် parse: nt->OptionalHeader.DataDirectory[i].VirtualAddress ကို base နဲ့ ပေါင်း (mapped image အတွက်)။"
  - "MappedAsImage: memory ထဲ load ထားတဲ့ image ဆို TRUE၊ file buffer (disk ပုံစံ) ဆို FALSE — မှားရင် လိပ်စာ လွဲတယ်။"
  - "Directory မရှိရင် NULL ပြန်ပြီး Size=0 ဖြစ်တယ် — စစ်ပြီးမှ သုံး။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး (အချို့ Rtl* က winternl.h မှာ တစ်စိတ်တစ်ပိုင်း ပါတယ်)။ Zw* အတွဲ မရှိဘူး — ဒါက syscall မဟုတ်ဘဲ ntdll ထဲက user-mode helper ပဲ။ Signature/struct ကို phnt နဲ့ တိုက်စစ်ပါ။"
keywords: [undocumented, ntdll, rtl, data directory, export table, pe]
last_updated: "2026-12-30"
---

## Prototype

```c
PVOID RtlImageDirectoryEntryToData(
  PVOID   Base,
  BOOLEAN MappedAsImage,
  USHORT  DirectoryEntry,
  PULONG  Size
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Base | <span class="sal sal-in">[in]</span> | PVOID | PE image base လိပ်စာ |
| MappedAsImage | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE = memory ထဲ load ထားတာ၊ FALSE = file buffer |
| DirectoryEntry | <span class="sal sal-in">[in]</span> | USHORT | ဘယ် directory လဲ — အောက်က တန်ဖိုးများ ကြည့် |
| Size | <span class="sal sal-out">[out]</span> | PULONG | Directory အရွယ်အစား ပြန်ရေးပေးတယ် (OUT) |

## Values

**[DirectoryEntry Values →](/gwapi/api/rtlimagedirectoryentrytodata/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer) |
| `BOOLEAN` | 1-byte ဟုတ်/မဟုတ်။ Win32 BOOL (4-byte) နဲ့ မတူဘူး — TRUE=1, FALSE=0 |
| `USHORT` | 16-bit အပေါင်းကိန်း |
| `PULONG` | ULONG variable ရဲ့ လိပ်စာ — အဖြေရေးပေးဖို့ (OUT) |

## Return value

| Value | Meaning |
|---|---|
| PVOID | Directory လိပ်စာ — မရှိရင် NULL |

## Example

```c
ULONG size;
PIMAGE_EXPORT_DIRECTORY exp = RtlImageDirectoryEntryToData(
    GetModuleHandleW(L"ntdll.dll"), TRUE,
    IMAGE_DIRECTORY_ENTRY_EXPORT, &size);
if (exp) {
    // exp->NumberOfFunctions, exp->AddressOfNames စသည်
}
```
