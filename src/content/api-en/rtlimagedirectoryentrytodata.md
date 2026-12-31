---
name: RtlImageDirectoryEntryToData
dll: ntdll.dll
header: phnt / winternl.h (partial)
category: nt-memory-file-section
status: undocumented
min_windows: NT 3.1+
summary: "Finds the address of a PE file's data directory (export table, import table, resource, etc.) — converting an RVA into a real address."
why_use: "PE parsing work such as finding a function from the export table or checking the import table. The same idea is used inside GetProcAddress."
related: [RtlImageNtHeader, RtlPcToFileHeader, GetProcAddress]
pitfalls:
  - "Documented alternative: parse it yourself: add nt->OptionalHeader.DataDirectory[i].VirtualAddress to the base (for a mapped image)."
  - "MappedAsImage: TRUE for an image loaded in memory, FALSE for a file buffer (on-disk form) — if wrong, the address will be off."
  - "If the directory does not exist it returns NULL and Size=0 — check before using."
  - "Undocumented: not officially guaranteed by Microsoft (some Rtl* functions are partially in winternl.h). There is no Zw* counterpart — this is not a syscall, just a user-mode helper in ntdll. Check the signature/struct against phnt."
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
| Base | <span class="sal sal-in">[in]</span> | PVOID | PE image base address |
| MappedAsImage | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE = loaded in memory, FALSE = file buffer |
| DirectoryEntry | <span class="sal sal-in">[in]</span> | USHORT | Which directory — see the values below |
| Size | <span class="sal sal-out">[out]</span> | PULONG | Writes back the directory size (OUT) |

## Values

**[DirectoryEntry Values →](/gwapi/en/api/rtlimagedirectoryentrytodata/values/)**

## Terms

| Term | Explanation |
|---|---|
| `PVOID` | An address (pointer) that can point to any type |
| `BOOLEAN` | 1-byte yes/no. Not the same as Win32 BOOL (4-byte) — TRUE=1, FALSE=0 |
| `USHORT` | 16-bit unsigned integer |
| `PULONG` | Address of a ULONG variable — to write the result in (OUT) |

## Return value

| Value | Meaning |
|---|---|
| PVOID | Directory address — NULL if it does not exist |

## Example

```c
ULONG size;
PIMAGE_EXPORT_DIRECTORY exp = RtlImageDirectoryEntryToData(
    GetModuleHandleW(L"ntdll.dll"), TRUE,
    IMAGE_DIRECTORY_ENTRY_EXPORT, &size);
if (exp) {
    // exp->NumberOfFunctions, exp->AddressOfNames, etc.
}
```
