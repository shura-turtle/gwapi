---
name: CLIENT_ID
header: winternl.h (NT native)
summary: >-
  Process/thread ID အတွဲ — NT API တွေမှာ PID/TID ကို ဒီပုံစံနဲ့ ပေးရတယ်။
related: [NtOpenProcess, NtOpenThread, NtQueryInformationThread]
last_updated: "2026-12-31"
---

NtOpenProcess/NtOpenThread က CLIENT_ID pointer တောင်းတယ်။ UniqueProcess က PID၊ UniqueThread က TID (thread အတွက်ပဲ)။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _CLIENT_ID {
  HANDLE UniqueProcess;
  HANDLE UniqueThread;
} CLIENT_ID;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `UniqueProcess` | HANDLE | PID (handle မဟုတ်ဘူး — နံပါတ်ပဲ) |
| `UniqueThread` | HANDLE | TID — process ဖွင့်ရင် NULL ထားတယ် |

## Pitfalls (သတိထားစရာ)

- HANDLE type ဖြစ်ပေမယ့် handle အစစ် မဟုတ်ဘူး — (HANDLE)(ULONG_PTR)pid လို့ cast လုပ်ရတယ်။
- THREAD_BASIC_INFORMATION ထဲမှာလည်း ClientId အနေနဲ့ ပြန်ပါတယ်။
