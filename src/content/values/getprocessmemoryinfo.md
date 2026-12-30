---
title: "GetProcessMemoryInfo တန်ဖိုးများ"
api: "GetProcessMemoryInfo"
slug_ref: "getprocessmemoryinfo"
---

## PROCESS_MEMORY_COUNTERS_EX struct ရဲ့ field များ

```c
typedef struct _PROCESS_MEMORY_COUNTERS_EX {
  DWORD  cb;
  DWORD  PageFaultCount;
  SIZE_T PeakWorkingSetSize;
  SIZE_T WorkingSetSize;
  SIZE_T QuotaPeakPagedPoolUsage;
  SIZE_T QuotaPagedPoolUsage;
  SIZE_T QuotaPeakNonPagedPoolUsage;
  SIZE_T QuotaNonPagedPoolUsage;
  SIZE_T PagefileUsage;
  SIZE_T PeakPagefileUsage;
  SIZE_T PrivateUsage;
} PROCESS_MEMORY_COUNTERS_EX;
```

| Field | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|
| cb | Struct ရဲ့ အရွယ်အစား (byte)။ ခေါ်ခင် ကိုယ်တိုင် ဖြည့်ထားရတယ် |
| PageFaultCount | Page fault ဖြစ်ခဲ့တဲ့ အကြိမ်အရေအတွက်။ Memory page ကို RAM ထဲ ပြန်တင်ရတဲ့ အကြိမ်တွေ |
| PeakWorkingSetSize | Working set အများဆုံး ဖြစ်ခဲ့တဲ့ အရွယ်အစား (byte) |
| WorkingSetSize | အခု RAM ပေါ်မှာ တကယ်ရှိနေတဲ့ ဒီ process ရဲ့ memory အရွယ်အစား (byte)။ Shared DLL page တွေလည်း ပါတယ်။ RAM ဖိအားများရင် Windows က ဒါကို လျှော့ချတတ်တယ် |
| QuotaPeakPagedPoolUsage | Paged pool (kernel memory အမျိုးအစားတစ်ခု) အများဆုံး သုံးခဲ့တဲ့ ပမာဏ (byte) |
| QuotaPagedPoolUsage | အခု paged pool သုံးနေတဲ့ ပမာဏ (byte) |
| QuotaPeakNonPagedPoolUsage | Nonpaged pool (RAM ကနေ ဘယ်တော့မှ မချတဲ့ kernel memory) အများဆုံး သုံးခဲ့တဲ့ ပမာဏ (byte) |
| QuotaNonPagedPoolUsage | အခု nonpaged pool သုံးနေတဲ့ ပမာဏ (byte) |
| PagefileUsage | Commit charge (byte) — ဒီ process အတွက် Windows က အာမခံထားတဲ့ ကိုယ်ပိုင် memory ပမာဏ။ နာမည်မှာ Pagefile ပါပေမယ့် pagefile ထဲ ရောက်နေတာချည်း မဟုတ်ဘူး |
| PeakPagefileUsage | Commit charge အများဆုံး ဖြစ်ခဲ့တဲ့ ပမာဏ (byte) |
| PrivateUsage | PagefileUsage နဲ့ အတူတူပဲ — commit charge (byte)။ `PROCESS_MEMORY_COUNTERS_EX` မှာမှ ပါတဲ့ field။ Leak ရှာရင် ဒါကို စောင့်ကြည့်တယ် |

## Process handle မှာ လိုတဲ့ access rights

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Process အချက်အလက် မေးခွင့် (ဒါမှမဟုတ် အောက်က limited) |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | အချက်အလက် အချို့ပဲ မေးခွင့် — ဒီ API အတွက် ဒါလည်း ရတယ် |
| `PROCESS_VM_READ` | `0x0010` | သူ့ memory ဖတ်ခွင့်။ ဒါလည်း လိုတယ် |
