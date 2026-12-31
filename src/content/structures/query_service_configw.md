---
name: QUERY_SERVICE_CONFIGW
header: winsvc.h
summary: >-
  Service ရဲ့ config (binary path, start type, account) — QueryServiceConfigW က ဖြည့်ပေးတယ်။
related: [QueryServiceConfigW, OpenServiceW, ChangeServiceConfigW]
last_updated: "2026-12-31"
---

String field တွေက struct နောက်က buffer ထဲကို ညွှန်တယ် — two-call pattern နဲ့ buffer အရွယ်အရင် မေးရတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _QUERY_SERVICE_CONFIGW {
  DWORD  dwServiceType;
  DWORD  dwStartType;
  DWORD  dwErrorControl;
  LPWSTR lpBinaryPathName;
  LPWSTR lpLoadOrderGroup;
  DWORD  dwTagId;
  LPWSTR lpDependencies;
  LPWSTR lpServiceStartName;
  LPWSTR lpDisplayName;
} QUERY_SERVICE_CONFIGW;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `dwStartType` | DWORD | SERVICE_AUTO_START (2) / DEMAND_START (3) / DISABLED (4) |
| `lpBinaryPathName` | LPWSTR | Exe path + argument တွေ |
| `lpDependencies` | LPWSTR | Double-null နဲ့ ဆုံးတဲ့ နာမည်စာရင်း |
| `lpServiceStartName` | LPWSTR | Run တဲ့ account — LocalSystem စသည် |
| `lpDisplayName` | LPWSTR | Services.msc မှာ ပြတဲ့ နာမည် |

## Pitfalls (သတိထားစရာ)

- lpBinaryPathName မှာ quote မပါတဲ့ space ပါတဲ့ path က လုံခြုံရေး ပြဿနာ (unquoted service path)။
- Description လိုရင် QueryServiceConfig2W (SERVICE_CONFIG_DESCRIPTION) သပ်သပ် မေးရတယ်။
