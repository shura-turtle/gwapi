---
name: TEB
header: winternl.h (NT native, undocumented)
summary: >-
  Thread Environment Block — thread တစ်ခုချင်းစီရဲ့ user-mode struct (undocumented)။
related: [GetLastError, SetLastError, NtCurrentTeb]
last_updated: "2026-12-31"
---

x64 မှာ GS segment က TEB ကို ညွှန်တယ် — GS:[0x30] က TEB ကိုယ်တိုင်၊ GS:[0x60] က PEB။ LastError၊ TLS slot တွေ၊ stack အပိုင်းအခြား ဒီမှာရှိတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
// Undocumented — layout changes between Windows versions.
// Selected x64 fields with offsets:
typedef struct _TEB {
  PVOID NtTib_ExceptionList;   // 0x00  SEH chain (x86 style)
  PVOID NtTib_StackBase;       // 0x08
  PVOID NtTib_StackLimit;      // 0x10
  PVOID NtTib_Self;            // 0x30  points to this TEB
  CLIENT_ID ClientId;          // 0x40  PID + TID
  PVOID ActiveRpcHandle;       // 0x50
  PVOID ThreadLocalStoragePointer; // 0x58
  PVOID ProcessEnvironmentBlock;   // 0x60  PEB*
  DWORD LastErrorValue;        // 0x68
  // ... TLS slots at 0x1480, etc.
} TEB;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `NtTib_StackBase / StackLimit` | PVOID | Thread stack ရဲ့ အပေါ်/အောက် အပိုင်းအခြား |
| `NtTib_Self` | PVOID | TEB ကိုယ်တိုင်ကို ညွှန်တယ် (GS:[0x30]) |
| `ClientId` | CLIENT_ID | ဒီ thread ရဲ့ PID + TID |
| `ProcessEnvironmentBlock` | PEB* | Process ရဲ့ PEB |
| `LastErrorValue` | DWORD | GetLastError က ဖတ်တဲ့ တန်ဖိုး |

## Pitfalls (သတိထားစရာ)

- Undocumented — offset တွေက version/architecture အလိုက် ပြောင်းတယ် (x86 မှာ FS segment)။
- LastError က thread တစ်ခုချင်းစီအတွက် သပ်သပ် — TEB ထဲမှာ ရှိလို့။
