---
name: MEMORYSTATUSEX
header: sysinfoapi.h (Windows.h)
summary: >-
  Physical/virtual memory ဘယ်လောက်ကျန်လဲ ပြတဲ့ struct — GlobalMemoryStatusEx က ဖြည့်ပေးတယ်။
related: [GlobalMemoryStatusEx, GetSystemInfo]
last_updated: "2026-12-31"
---

RAM အခြေအနေ ကြည့်ချင်ရင် ဒါကိုသုံးတယ်။ မခေါ်ခင် `dwLength` ကို `sizeof(MEMORYSTATUSEX)` ထားရမယ် — မထားရင် API က fail ဖြစ်တယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _MEMORYSTATUSEX {
  DWORD     dwLength;
  DWORD     dwMemoryLoad;
  DWORDLONG ullTotalPhys;
  DWORDLONG ullAvailPhys;
  DWORDLONG ullTotalPageFile;
  DWORDLONG ullAvailPageFile;
  DWORDLONG ullTotalVirtual;
  DWORDLONG ullAvailVirtual;
  DWORDLONG ullAvailExtendedVirtual;
} MEMORYSTATUSEX;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `dwLength` | DWORD | ခေါ်သူက ဖြည့်ရမယ် — sizeof(MEMORYSTATUSEX) |
| `dwMemoryLoad` | DWORD | Memory သုံးနေတဲ့ ရာခိုင်နှုန်း (0–100) |
| `ullTotalPhys / ullAvailPhys` | DWORDLONG | RAM စုစုပေါင်း / လွတ်နေတာ (byte) |
| `ullTotalPageFile / ullAvailPageFile` | DWORDLONG | Commit limit စုစုပေါင်း / ကျန်တာ |
| `ullTotalVirtual / ullAvailVirtual` | DWORDLONG | Process ရဲ့ virtual address space စုစုပေါင်း / လွတ်တာ |
| `ullAvailExtendedVirtual` | DWORDLONG | ပုံမှန် 0 — extended virtual အတွက် |

## Pitfalls (သတိထားစရာ)

- 32-bit process မှာ ullTotalVirtual က 2 GB (ဒါမှမဟုတ် 4 GB) ပဲ ပြတယ် — စက်ရဲ့ RAM အစစ် မဟုတ်ဘူး။
- ullAvailPhys က free + standby cache ပါဝင်တယ် — Task Manager ရဲ့ 'available' နဲ့ တူတယ်။
