---
title: "GetVolumeInformationW Values"
api: "GetVolumeInformationW"
slug_ref: "getvolumeinformationw"
---

All the values used on this page are collected here — no need to look elsewhere.

## lpFileSystemFlags — main flags

| Name | Hex | Meaning |
|---|---|---|
| `FILE_CASE_SENSITIVE_SEARCH` | `0x00000001` | Case-sensitive search supported |
| `FILE_CASE_PRESERVED_NAMES` | `0x00000002` | Case is preserved in names |
| `FILE_UNICODE_ON_DISK` | `0x00000004` | Unicode names stored on disk |
| `FILE_PERSISTENT_ACLS` | `0x00000008` | ACLs are persisted |
| `FILE_SUPPORTS_ENCRYPTION` | `0x00020000` | EFS encryption supported |
| `FILE_SUPPORTS_REPARSE_POINTS` | `0x00000080` | Reparse points (symlink/junction) supported |
