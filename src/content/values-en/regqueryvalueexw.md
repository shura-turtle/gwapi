---
title: "RegQueryValueExW values"
api: "RegQueryValueExW"
slug_ref: "regqueryvalueexw"
---

All the values used on this page are collected here — no need to look elsewhere.

## samDesired — all KEY_* access rights

| Name | Hex | Meaning |
|---|---|---|
| `KEY_QUERY_VALUE` | `0x0001` | Permission to read values |
| `KEY_SET_VALUE` | `0x0002` | Permission to write/delete values |
| `KEY_CREATE_SUB_KEY` | `0x0004` | Permission to create new subkeys |
| `KEY_ENUMERATE_SUB_KEYS` | `0x0008` | Permission to list subkeys |
| `KEY_NOTIFY` | `0x0010` | Permission to request notification when the key changes |
| `KEY_CREATE_LINK` | `0x0020` | Permission to create a symbolic link key |
| `KEY_WOW64_64KEY` | `0x0100` | Open the 64-bit registry view (from a 32-bit program) |
| `KEY_WOW64_32KEY` | `0x0200` | Open the 32-bit registry view (WOW6432Node) |
| `KEY_READ` | `0x20019` | Read permission set = READ_CONTROL \| QUERY_VALUE \| ENUMERATE_SUB_KEYS \| NOTIFY |
| `KEY_WRITE` | `0x20006` | Write permission set = READ_CONTROL \| SET_VALUE \| CREATE_SUB_KEY |
| `KEY_EXECUTE` | `0x20019` | Same as KEY_READ |
| `KEY_ALL_ACCESS` | `0xF003F` | All permissions (SYNCHRONIZE not included) |

## hKey — predefined HKEY_* roots

| Name | Hex | Meaning |
|---|---|---|
| `HKEY_CLASSES_ROOT` | `0x80000000` | Where file types / COM classes are registered (HKCR) |
| `HKEY_CURRENT_USER` | `0x80000001` | The current user's settings (HKCU) |
| `HKEY_LOCAL_MACHINE` | `0x80000002` | Settings for the whole machine (HKLM) — writing usually needs admin |
| `HKEY_USERS` | `0x80000003` | All users' settings (HKU) |
| `HKEY_PERFORMANCE_DATA` | `0x80000004` | Performance counter data (does not really exist in a file) |
| `HKEY_CURRENT_CONFIG` | `0x80000005` | The current hardware profile (HKCC) |
| `HKEY_DYN_DATA` | `0x80000006` | Dynamic data (legacy, Windows 9x era) |
| `HKEY_CURRENT_USER_LOCAL_SETTINGS` | `0x80000007` | The user's local-only settings |
| `HKEY_PERFORMANCE_TEXT` | `0x80000050` | Performance counter names (English) |
| `HKEY_PERFORMANCE_NLSTEXT` | `0x80000060` | Performance counter names (local language) |

## Value types — all REG_* types

| Name | Hex | Meaning |
|---|---|---|
| `REG_NONE` | `0x0` | No type specified |
| `REG_SZ` | `0x1` | Text (null-terminated Unicode string) |
| `REG_EXPAND_SZ` | `0x2` | Text — environment variables like %PATH% have to be expanded |
| `REG_BINARY` | `0x3` | A set of bytes (binary data) |
| `REG_DWORD / REG_DWORD_LITTLE_ENDIAN` | `0x4` | 32-bit number (little-endian) |
| `REG_DWORD_BIG_ENDIAN` | `0x5` | 32-bit number (big-endian) |
| `REG_LINK` | `0x6` | Symbolic link (Unicode path) |
| `REG_MULTI_SZ` | `0x7` | List of strings — each separated by a null, with two nulls at the end |
| `REG_RESOURCE_LIST` | `0x8` | Hardware resource list (used by drivers) |
| `REG_FULL_RESOURCE_DESCRIPTOR` | `0x9` | Full hardware resource descriptor (used by drivers) |
| `REG_RESOURCE_REQUIREMENTS_LIST` | `0xA` | Hardware resource requirements list (used by drivers) |
| `REG_QWORD / REG_QWORD_LITTLE_ENDIAN` | `0xB` | 64-bit number (little-endian) |

## ulOptions / dwOptions — REG_OPTION_* flags

| Name | Hex | Meaning |
|---|---|---|
| `REG_OPTION_NON_VOLATILE` | `0x00000000` | Normal — the key survives a restart (stored in a file) |
| `REG_OPTION_VOLATILE` | `0x00000001` | In memory only — gone when the machine shuts down |
| `REG_OPTION_CREATE_LINK` | `0x00000002` | Create it as a symbolic link key |
| `REG_OPTION_BACKUP_RESTORE` | `0x00000004` | Open with backup/restore privilege (bypasses the access check) |
| `REG_OPTION_OPEN_LINK` | `0x00000008` | If it is a link, open the link itself |

## lpdwDisposition — the answer RegCreateKeyExW returns

| Name | Hex | Meaning |
|---|---|---|
| `REG_CREATED_NEW_KEY` | `0x00000001` | A new key was created |
| `REG_OPENED_EXISTING_KEY` | `0x00000002` | An existing key was opened |
