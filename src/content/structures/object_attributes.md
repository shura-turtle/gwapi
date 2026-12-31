---
name: OBJECT_ATTRIBUTES
header: winternl.h (NT native)
summary: >-
  NT object (file/key/process စသည်) ဖွင့်/ဆောက်တဲ့အခါ နာမည်၊ security၊ flag ပေးတဲ့ struct။
related: [NtCreateFile, NtOpenFile, NtOpenProcess, NtCreateSection]
last_updated: "2026-12-31"
---

NtCreateFile/NtOpenProcess စသည် Nt* API တွေရဲ့ အခြေခံ parameter။ InitializeObjectAttributes macro နဲ့ ဖြည့်တာ ပုံမှန်။

## Definition (C struct အဓိပ္ပာယ်)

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

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `Length` | ULONG | Struct အရွယ်အစား — `sizeof(OBJECT_ATTRIBUTES)` |
| `RootDirectory` | HANDLE | Relative နာမည်ရဲ့ အခြေ handle။ NULL ဆိုရင် ObjectName က အပြည့်အစုံ path |
| `ObjectName` | PUNICODE_STRING | NT path — ဥပမာ `\??\C:\file.txt`၊ `\Device\...` |
| `Attributes` | ULONG | OBJ_CASE_INSENSITIVE (0x40)၊ OBJ_INHERIT (0x2) စသည် flag များ |
| `SecurityDescriptor` | PVOID | Security descriptor။ NULL ဆိုရင် default |
| `SecurityQualityOfService` | PVOID | Impersonation QoS။ ပုံမှန် NULL |

## Pitfalls (သတိထားစရာ)

- Path က Win32 ပုံစံ (`C:\...`) မဟုတ်ဘူး — NT ပုံစံ (`\??\C:\...`) ဖြစ်ရတယ်။
- Length မဖြည့်ရင် STATUS_INVALID_PARAMETER ကျတယ်။
