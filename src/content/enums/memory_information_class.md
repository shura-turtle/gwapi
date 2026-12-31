---
name: MEMORY_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  NtQueryVirtualMemory မှာ ဘာမေးလဲ ရွေးတဲ့ enum။
related: [NtQueryVirtualMemory, VirtualQuery, VirtualQueryEx]
last_updated: "2026-12-31"
---

VirtualAlloc/VirtualQuery ရဲ့ NT အတွင်းပိုင်း — memory region အခြေအနေ၊ mapped file နာမည် စတာ မေးဖို့ သုံးတယ်။

## Values (တန်ဖိုးများ)

| Value | Name | Meaning |
|---|---|---|
| `0` | `MemoryBasicInformation` | Region အခြေအနေ (MEMORY_BASIC_INFORMATION) |
| `1` | `MemoryWorkingSetInformation` | Working set page စာရင်း |
| `2` | `MemoryMappedFilenameInformation` | Mapped file နာမည် |
| `3` | `MemoryRegionInformation` | Region အချက်အလက် |
| `4` | `MemoryWorkingSetExInformation` | Working set (Ex, share count ပါ) |
| `5` | `MemorySharedCommitInformation` | Shared commit |
| `6` | `MemoryImageInformation` | Image အချက်အလက် |
| `7` | `MemoryRegionInformationEx` | Region (Ex) |
| `8` | `MemoryPrivilegedBasicInformation` | Privileged basic |
| `9` | `MemoryEnclaveImageInformation` | Enclave image |
| `10` | `MemoryBasicInformationCapped` | Basic (capped) |
| `11` | `MemoryPhysicalContiguityInformation` | Physical contiguity |
| `12` | `MaxMemoryInfoClass` | အဆုံးမှတ် |

## Pitfalls (သတိထားစရာ)

- MemoryMappedFilenameInformation က address တစ်ခုက ဘယ် file ကနေ map ဖြစ်လာလဲ ပြောတယ် — shellcode/injection စစ်ဖို့ အသုံးဝင်တယ် (defensive)။
