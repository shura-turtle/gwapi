---
name: STARTUPINFOEXW
header: winbase.h (Windows.h)
summary: >-
  STARTUPINFOW + attribute list — CreateProcessW မှာ parent process အတုလုပ်တာ စတဲ့ အဆင့်မြင့် option တွေအတွက်။
related: [CreateProcessW, InitializeProcThreadAttributeList, UpdateProcThreadAttribute]
last_updated: "2026-12-31"
---

EXTENDED_STARTUPINFO_PRESENT flag နဲ့ တွဲသုံးရတယ်။ lpAttributeList ထဲမှာ PROC_THREAD_ATTRIBUTE_PARENT_PROCESS စတာတွေ ထည့်လို့ရတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _STARTUPINFOEXW {
  STARTUPINFOW                 StartupInfo;
  LPPROC_THREAD_ATTRIBUTE_LIST lpAttributeList;
} STARTUPINFOEXW;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `StartupInfo` | STARTUPINFOW | ပုံမှန် startup အချက်အလက် — cb က sizeof(STARTUPINFOEXW) ထားရတယ် |
| `lpAttributeList` | LPPROC_THREAD_ATTRIBUTE_LIST | InitializeProcThreadAttributeList နဲ့ ဆောက်ထားတဲ့ list |

## Pitfalls (သတိထားစရာ)

- StartupInfo.cb ကို sizeof(STARTUPINFOEXW) မထားရင် attribute list ကို လျစ်လျူရှုတယ်။
- Attribute list ကို DeleteProcThreadAttributeList နဲ့ ပြန်ဖျက်ရမယ်။
- Parent process အတုလုပ်တာက PPID spoofing — EDR တွေ စောင့်ကြည့်တဲ့ technique ဖြစ်တယ် (defensive အမြင်)။
