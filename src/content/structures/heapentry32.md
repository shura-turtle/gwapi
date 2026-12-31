---
name: HEAPENTRY32
header: tlhelp32.h
summary: >-
  Process heap ထဲက block တစ်ခု အချက်အလက် — Heap32First/Next က ဖြည့်ပေးတယ်။
related: [CreateToolhelp32Snapshot, Heap32First, Heap32Next]
last_updated: "2026-12-31"
---

TH32CS_SNAPHEAPLIST snapshot ကနေ Heap32ListFirst နဲ့ heap စာရင်းယူ၊ ပြီးမှ heap တစ်ခုချင်းစီရဲ့ block တွေကို လျှောက်ကြည့်တယ်။ Debug/leak ရှာဖို့ အဓိက သုံးတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct tagHEAPENTRY32 {
  SIZE_T    dwSize;
  HANDLE    hHandle;
  ULONG_PTR dwAddress;
  SIZE_T    dwBlockSize;
  DWORD     dwFlags;
  DWORD     dwLockCount;
  DWORD     dwResvd;
  DWORD     th32ProcessID;
  ULONG_PTR th32HeapID;
} HEAPENTRY32;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `dwSize` | SIZE_T | ခေါ်သူက sizeof ထားရမယ် |
| `dwAddress` | ULONG_PTR | Block စတဲ့ address |
| `dwBlockSize` | SIZE_T | Block အရွယ် (byte) |
| `dwFlags` | DWORD | LF32_FIXED / LF32_FREE / LF32_MOVEABLE |
| `th32ProcessID / th32HeapID` | DWORD / ULONG_PTR | ပိုင်ရှင် PID / heap ID |

## Pitfalls (သတိထားစရာ)

- တခြား process ရဲ့ heap ကို ကြည့်ရင် address တွေက အဲဒီ process ရဲ့ address တွေ။
- ခေတ်သစ် heap (segment heap) မှာ အချက်အလက် မပြည့်စုံနိုင်ဘူး။
