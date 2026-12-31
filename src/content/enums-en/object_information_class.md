---
name: OBJECT_INFORMATION_CLASS
header: winternl.h (NT native)
summary: >-
  Enum selecting what NtQueryObject asks about a kernel object.
related: [NtQueryObject, NtDuplicateObject]
last_updated: "2026-12-31"
---

Ask what type a handle is, its name, and its reference count — useful for hunting handle leaks.

## Values

| Value | Name | Meaning |
|---|---|---|
| `0` | `ObjectBasicInformation` | Attributes, access mask, handle/reference counts |
| `1` | `ObjectNameInformation` | Object name (\Device\…, etc.) |
| `2` | `ObjectTypeInformation` | Type name (File/Process/Key, etc.) and counts |
| `3` | `ObjectTypesInformation` | List of all object types |
| `4` | `ObjectHandleFlagInformation` | Inherit/protect flags |
| `5` | `ObjectSessionInformation` | Session information |
| `6` | `ObjectSessionObjectInformation` | Session object information |
| `7` | `ObjectSetRefTraceInformation` | Set reference trace |
| `8` | `ObjectSetHandleCheckState` | Set handle check state |
| `9` | `MaxObjectInfoClass` | End marker |

## Pitfalls

- ObjectNameInformation recovers a path from a file handle — but it can hang on pipe/device handles, so be careful.
