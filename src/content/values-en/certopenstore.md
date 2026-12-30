---
title: "CertOpenStore Values"
api: "CertOpenStore"
slug_ref: "certopenstore"
---

All the values used on this page are collected here — no need to look elsewhere.

## dwFlags — CERT_SYSTEM_STORE_* / CERT_STORE_* flags

| Name | Hex | Meaning |
|---|---|---|
| `CERT_SYSTEM_STORE_CURRENT_USER` | `0x00010000` | Current user store |
| `CERT_SYSTEM_STORE_LOCAL_MACHINE` | `0x00020000` | Machine store |
| `CERT_SYSTEM_STORE_CURRENT_SERVICE` | `0x00040000` | Current service store |
| `CERT_SYSTEM_STORE_SERVICES` | `0x00080000` | Service stores |
| `CERT_SYSTEM_STORE_USERS` | `0x00100000` | User stores |
| `CERT_SYSTEM_STORE_CURRENT_USER_GROUP_POLICY` | `0x00200000` | Group policy user store |
| `CERT_SYSTEM_STORE_LOCAL_MACHINE_GROUP_POLICY` | `0x00400000` | Group policy machine store |
| `CERT_SYSTEM_STORE_LOCAL_MACHINE_ENTERPRISE` | `0x00800000` | Enterprise machine store |
| `CERT_STORE_READONLY_FLAG` | `0x00008000` | Read-only |
| `CERT_STORE_OPEN_EXISTING_FLAG` | `0x00004000` | Open only if it exists |
| `CERT_STORE_CREATE_NEW_FLAG` | `0x00002000` | Create a new one |
| `CERT_STORE_MAXIMUM_ALLOWED_FLAG` | `0x00001000` | Maximum allowed |
| `CERT_STORE_NO_CRYPT_RELEASE_FLAG` | `0x00000001` | Do not release the crypto context |
| `CERT_STORE_SET_LOCALIZED_NAME_FLAG` | `0x00000002` | Set the localized name |
| `CERT_STORE_DEFER_CLOSE_UNTIL_LAST_FREE_FLAG` | `0x00000004` | Close only after the last free |
| `CERT_STORE_DELETE_FLAG` | `0x00000010` | Delete the store |
| `CERT_STORE_UNPROTECTED_FLAG` | `0x00000020` | Not protected |
| `CERT_STORE_SHARE_STORE_FLAG` | `0x00000040` | Share the store |
| `CERT_STORE_SHARE_CONTEXT_FLAG` | `0x00000080` | Share the context |
| `CERT_STORE_MANIFOLD_FLAG` | `0x00000100` | Manifold store |
| `CERT_STORE_ENUM_ARCHIVED_FLAG` | `0x00000200` | List archived ones too |
| `CERT_STORE_UPDATE_KEYID_FLAG` | `0x00000400` | Update the key ID |
| `CERT_STORE_BACKUP_RESTORE_FLAG` | `0x00000800` | Backup/restore |
| `X509_ASN_ENCODING` | `0x00000001` | X.509 ASN encoding |
| `PKCS_7_ASN_ENCODING` | `0x00010000` | PKCS#7 ASN encoding |
| `CRYPT_ASN_ENCODING` | `0x00010001` | Both combined |

## lpszStoreProvider — store provider names

| Name | Value | Meaning / what it allows |
|---|---|---|
| `CERT_STORE_PROV_MSG` | `0x1 (1)` | Message store |
| `CERT_STORE_PROV_MEMORY` | `0x2 (2)` | Memory store |
| `CERT_STORE_PROV_FILE` | `0x3 (3)` | File store |
| `CERT_STORE_PROV_REG` | `0x4 (4)` | Registry store |
| `CERT_STORE_PROV_PKCS7` | `0x5 (5)` | PKCS#7 store |
| `CERT_STORE_PROV_SERIALIZED` | `0x6 (6)` | Serialized store |
| `CERT_STORE_PROV_FILENAME_W` | `0x7 (7)` | File name (Unicode) |
| `CERT_STORE_PROV_FILENAME_A` | `0x8 (8)` | File name (ANSI) |
| `CERT_STORE_PROV_SYSTEM_W` | `0x9 (9)` | System store (Unicode) |
| `CERT_STORE_PROV_SYSTEM_A` | `0xA (10)` | System store (ANSI) |
| `CERT_STORE_PROV_COLLECTION` | `0xB (11)` | Collection store |
| `CERT_STORE_PROV_SYSTEM_REGISTRY_W` | `0xC (12)` | System registry (Unicode) |
| `CERT_STORE_PROV_SYSTEM_REGISTRY_A` | `0xD (13)` | System registry (ANSI) |
| `CERT_STORE_PROV_PHYSICAL_W` | `0xE (14)` | Physical store (Unicode) |
| `CERT_STORE_PROV_PHYSICAL_A` | `0xF (15)` | Physical store (ANSI) |
| `CERT_STORE_PROV_SMART_CARD_W` | `0x10 (16)` | Smart card (Unicode) |
| `CERT_STORE_PROV_SMART_CARD_A` | `0x11 (17)` | Smart card (ANSI) |
| `CERT_STORE_PROV_LDAP_W` | `0x12 (18)` | LDAP (Unicode) |
