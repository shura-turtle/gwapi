---
name: RtlImageNtHeader
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Finds the NT headers address of a PE file (exe/dll) loaded in memory — following e_lfanew from the DOS header and checking it."
why_use: "When parsing a PE file yourself (loader, packer, analysis tool) — the signature check is already included."
related: [RtlImageDirectoryEntryToData, RtlPcToFileHeader, GetModuleHandleW]
pitfalls:
  - "Documented alternative: parse it yourself: (PIMAGE_NT_HEADERS)((BYTE*)base + ((PIMAGE_DOS_HEADER)base)->e_lfanew) — but you have to do the checks yourself."
  - "If it is not a PE / the signature is wrong, it returns NULL — check before using."
  - "Base must be the start of an image mapped in memory — for a buffer read straight from a file, the offsets differ (that is why RtlImageDirectoryEntryToData distinguishes MappedAsImage)."
  - "Undocumented: not officially guaranteed by Microsoft (some Rtl* functions are partially in winternl.h). There is no Zw* counterpart — this is not a syscall, just a user-mode helper in ntdll. Check the signature/struct against phnt."
keywords: [undocumented, ntdll, rtl, image nt header, pe, parse]
last_updated: "2026-12-30"
---

## Prototype

```c
PIMAGE_NT_HEADERS RtlImageNtHeader(
  PVOID Base
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| Base | <span class="sal sal-in">[in]</span> | PVOID | Base address of the PE image (for example an HMODULE) |

## Values

All the values used on this page are collected here — no need to look elsewhere.

### Important parts inside IMAGE_NT_HEADERS

| Name | Hex | Meaning |
|---|---|---|
| `Signature` | `0x00004550` | 'PE\0\0' signature |
| `FileHeader.Machine` | `USHORT` | CPU type (0x8664 = x64, 0x14c = x86) |
| `FileHeader.NumberOfSections` | `USHORT` | Number of sections |
| `OptionalHeader.AddressOfEntryPoint` | `ULONG` | Entry point RVA |
| `OptionalHeader.ImageBase` | `ULONGLONG` | Preferred load address |
| `OptionalHeader.DataDirectory[]` | `16 entries` | Directories such as export/import |

## Terms

| Term | Explanation |
|---|---|
| `PVOID` | An address (pointer) that can point to any type |
| `Struct` | A template grouping related data together. Each field has its own meaning |
| `USHORT` | 16-bit unsigned integer |
| `ULONG` | 32-bit unsigned integer. Used in NT APIs in place of DWORD |
| `ULONGLONG` | 64-bit unsigned integer |

## Return value

| Value | Meaning |
|---|---|
| PIMAGE_NT_HEADERS | NT headers address — NULL if invalid |

## Example

```c
PIMAGE_NT_HEADERS nt = RtlImageNtHeader(GetModuleHandleW(NULL));
if (nt) {
    // nt->OptionalHeader.AddressOfEntryPoint, etc.
}
```
