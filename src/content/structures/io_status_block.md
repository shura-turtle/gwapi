---
name: IO_STATUS_BLOCK
header: winternl.h (NT native)
summary: >-
  NT I/O operation ရဲ့ ရလဒ် (status + လွှဲတဲ့ byte) ပြန်ပေးတဲ့ struct။
related: [NtCreateFile, NtReadFile, NtWriteFile, NtQueryInformationFile]
last_updated: "2026-12-31"
---

NtCreateFile/NtReadFile စသည်မှာ မဖြစ်မနေ ပေးရတယ် — Win32 API တွေက ဒါကို အတွင်းမှာ သုံးပြီး error ပြောင်းပေးတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _IO_STATUS_BLOCK {
  union {
    NTSTATUS Status;   // STATUS_SUCCESS (0) စသည်
    PVOID    Pointer;
  };
  ULONG_PTR Information; // byte အရေအတွက် / FILE_CREATED စသည်
} IO_STATUS_BLOCK;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `Status` | NTSTATUS | Operation ရလဒ် — STATUS_SUCCESS (0)၊ STATUS_PENDING (0x103) စသည် |
| `Information` | ULONG_PTR | လွှဲတဲ့ byte အရေအတွက်၊ ဒါမှမဟုတ် FILE_CREATED/FILE_OPENED စသည် |

## Pitfalls (သတိထားစရာ)

- Async I/O မှာ operation မပြီးမချင်း struct ကို မထိရဘူး။
- NtCreateFile အောင်မြင်ရင် Information က FILE_CREATED (2) / FILE_OPENED (1) စသည် ပြောတယ်။
