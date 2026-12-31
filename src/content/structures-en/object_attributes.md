---
name: OBJECT_ATTRIBUTES
header: winternl.h (NT native)
summary: >-
  Struct giving name, security and flags when opening/creating an NT object (file/key/process, etc.).
related: [NtCreateFile, NtOpenFile, NtOpenProcess, NtCreateSection]
last_updated: "2026-12-31"
---

The basic parameter of Nt* APIs like NtCreateFile/NtOpenProcess. Usually filled with the InitializeObjectAttributes macro.

## Definition

```c
typedef struct _OBJECT_ATTRIBUTES {
  ULONG           Length;                   // sizeof(OBJECT_ATTRIBUTES)
  HANDLE          RootDirectory;            // relative path ရဲ့ အခြေ
  PUNICODE_STRING ObjectName;               // NT path, ဥပမာ \??\C:\file
  ULONG           Attributes;               // OBJ_CASE_INSENSITIVE စသည်
  PVOID           SecurityDescriptor;
  PVOID           SecurityQualityOfService;
} OBJECT_ATTRIBUTES;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `Length` | ULONG | Size of the struct — `sizeof(OBJECT_ATTRIBUTES)` |
| `RootDirectory` | HANDLE | Base handle for a relative name. NULL = ObjectName is a full path |
| `ObjectName` | PUNICODE_STRING | NT path — e.g. `\??\C:\file.txt`, `\Device\...` |
| `Attributes` | ULONG | Flags: OBJ_CASE_INSENSITIVE (0x40), OBJ_INHERIT (0x2), etc. |
| `SecurityDescriptor` | PVOID | Security descriptor. NULL = default |
| `SecurityQualityOfService` | PVOID | Impersonation QoS. Usually NULL |

## Pitfalls

- The path is not Win32 form (`C:\...`) — it must be NT form (`\??\C:\...`).
- Forgetting Length gives STATUS_INVALID_PARAMETER.
