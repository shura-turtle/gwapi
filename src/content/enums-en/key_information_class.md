---
name: KEY_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  Enum selecting what NtQueryKey asks about a registry key.
related: [NtQueryKey, NtEnumerateKey, NtEnumerateValueKey]
last_updated: "2026-12-31"
---

Ask a registry key for subkey/value counts, name, times, and more. Values use the separate KEY_VALUE_INFORMATION_CLASS.

## Values

| Value | Name | Meaning |
|---|---|---|
| `0` | `KeyBasicInformation` | Last write time, title index, name |
| `1` | `KeyNodeInformation` | Basic plus class name |
| `2` | `KeyFullInformation` | Subkey/value counts, sizes, class |
| `3` | `KeyNameInformation` | Full key name (NT path) |
| `4` | `KeyCachedInformation` | Cached version of full information |
| `5` | `KeyFlagsInformation` | Key flags |
| `6` | `KeyVirtualizationInformation` | Virtualization state |
| `7` | `KeyHandleTagsInformation` | Handle tags |
| `8` | `KeyTrustInformation` | Is a trusted key |
| `9` | `KeyLayerInformation` | Layer information |
| `10` | `MaxKeyInfoClass` | End marker |

## Pitfalls

- KeyNameInformation is handy to recover a key's full registry path from a handle.
