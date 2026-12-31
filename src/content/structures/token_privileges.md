---
name: TOKEN_PRIVILEGES
header: winnt.h (Windows.h)
summary: >-
  Token မှာ privilege (SeDebugPrivilege စသည်) တွေ ဖွင့်/ပိတ်ဖို့ စာရင်း struct။
related: [AdjustTokenPrivileges, LookupPrivilegeValueW, OpenProcessToken, GetTokenInformation]
last_updated: "2026-12-31"
---

AdjustTokenPrivileges ကို ပေးရတယ်။ PrivilegeCount ပြီးရင် LUID_AND_ATTRIBUTES array လိုက်တယ် (variable length)။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _TOKEN_PRIVILEGES {
  DWORD               PrivilegeCount;
  LUID_AND_ATTRIBUTES Privileges[ANYSIZE_ARRAY];
} TOKEN_PRIVILEGES;

typedef struct _LUID_AND_ATTRIBUTES {
  LUID  Luid;        // privilege ID (LookupPrivilegeValueW ကရ)
  DWORD Attributes;  // SE_PRIVILEGE_ENABLED (0x2) စသည်
} LUID_AND_ATTRIBUTES;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `PrivilegeCount` | DWORD | Privileges array ထဲက အရေအတွက် |
| `Privileges[].Luid` | LUID | Privilege ID — LookupPrivilegeValueW နဲ့ နာမည်ကနေ ပြောင်း |
| `Privileges[].Attributes` | DWORD | SE_PRIVILEGE_ENABLED (0x2) = ဖွင့်၊ 0 = ပိတ်၊ SE_PRIVILEGE_REMOVED (0x4) |

## Pitfalls (သတိထားစရာ)

- AdjustTokenPrivileges က TRUE ပြန်ပေမယ့် privilege တချို့ မရရင် GetLastError() = ERROR_NOT_ALL_ASSIGNED (1300) ဖြစ်တယ် — စစ်ရမယ်။
- Token မှာ မပါတဲ့ privilege ကို ဖွင့်လို့မရဘူး — အရင် GetTokenInformation နဲ့ စစ်။
- SeDebugPrivilege ဖွင့်တာက injection/credential dumping ရဲ့ အစ — defender စောင့်ကြည့်တယ်။
