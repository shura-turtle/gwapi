---
name: SECURITY_ATTRIBUTES
header: minwinbase.h (Windows.h)
summary: >-
  Object (file/pipe/process စသည်) ဆောက်တဲ့အခါ security descriptor နဲ့ handle inherit ခွင့် ပေးတဲ့ struct။
related: [CreateFileW, CreateNamedPipeW, CreateProcessW, CreateMutexW]
last_updated: "2026-12-31"
---

NULL ပေးရင် default security။ Child process က handle ကို အမွေဆက်ခံစေချင်ရင် bInheritHandle = TRUE ထားရတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _SECURITY_ATTRIBUTES {
  DWORD  nLength;
  LPVOID lpSecurityDescriptor;
  BOOL   bInheritHandle;
} SECURITY_ATTRIBUTES;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `nLength` | DWORD | Struct အရွယ်အစား — `sizeof(SECURITY_ATTRIBUTES)` |
| `lpSecurityDescriptor` | LPVOID | Security descriptor (DACL စသည်) လိပ်စာ။ NULL ဆိုရင် default |
| `bInheritHandle` | BOOL | TRUE ဆိုရင် child process က ဒီ handle ကို အမွေဆက်ခံတယ် |

## Pitfalls (သတိထားစရာ)

- nLength မဖြည့်ရင် error ကျတတ်တယ်။
- lpSecurityDescriptor NULL နဲ့ ဆောက်တဲ့ named pipe/mutex က တခြား user တွေ ဝင်နိုင်တဲ့ အန္တရာယ် ရှိတယ် — DACL သတ်မှတ်ပါ။
