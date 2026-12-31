---
name: OVERLAPPED
header: minwinbase.h (Windows.h)
summary: >-
  Async (overlapped) I/O တစ်ခုချင်းစီရဲ့ အခြေအနေနဲ့ offset ကို မှတ်ထားတဲ့ struct။
related: [ReadFile, WriteFile, GetOverlappedResult, CreateFileW]
last_updated: "2026-12-31"
---

FILE_FLAG_OVERLAPPED နဲ့ ဖွင့်ထားတဲ့ file/pipe မှာ ReadFile/WriteFile ကို async လုပ်ဖို့ သုံးတယ်။ Operation မပြီးမချင်း struct ကို မထိရဘူး။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _OVERLAPPED {
  ULONG_PTR Internal;
  ULONG_PTR InternalHigh;
  union {
    struct { DWORD Offset; DWORD OffsetHigh; };
    PVOID Pointer;
  };
  HANDLE hEvent;
} OVERLAPPED;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `Internal` | ULONG_PTR | OS သုံး — status code မှတ်တယ်။ ကိုယ်တိုင် မထိနဲ့ |
| `InternalHigh` | ULONG_PTR | OS သုံး — လွှဲပြီးတဲ့ byte အရေအတွက် |
| `Offset / OffsetHigh` | DWORD | File ထဲက စဖတ်/စရေးမယ့် နေရာ (64-bit offset ကို နှစ်ပိုင်း) |
| `hEvent` | HANDLE | Operation ပြီးရင် signal ပေးမယ့် event handle။ NULL လည်း ရတယ် |

## Pitfalls (သတိထားစရာ)

- Async operation မပြီးခင် struct/buffer ကို လွှတ်လိုက်ရင် crash ဖြစ်တယ်။
- တစ်ချိန်တည်း operation တစ်ခုချင်းစီအတွက် OVERLAPPED သီးခြား တစ်ခုစီ လိုတယ် — မျှမသုံးနဲ့။
- စသုံးခင် struct ကို 0 ဖြည့်ရတယ် (hEvent ကလွဲလို့)။
