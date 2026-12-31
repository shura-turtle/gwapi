---
name: SetLocalTime
dll: kernel32.dll
header: sysinfoapi.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  စက်ရဲ့ နာရီကို local အချိန်နဲ့ သတ်မှတ်ပေးတာ။ စက်တစ်ခုလုံးရဲ့ အချိန် ပြောင်းသွားတယ်။
why_use: >-
  နာရီ မှားနေတဲ့ စက်ကို ပြင်ဖို့၊ ဒါမှမဟုတ် စမ်းသပ်ဖို့ အချိန် ရွှေ့ကြည့်ဖို့။ ပုံမှန် app တွေ သုံးစရာ မလိုဘူး။
related: [GetLocalTime, GetTimeZoneInformation]
pitfalls:
  - "Admin အခွင့် + SE_SYSTEMTIME_NAME privilege လိုတယ်။ ပုံမှန် user နဲ့ ခေါ်ရင် ERROR_PRIVILEGE_NOT_HELD (1314) ကျတယ်။"
  - "စက်တစ်ခုလုံးကို သက်ရောက်တယ် — တခြား program တွေ၊ log တွေ၊ certificate စစ်တာတွေ အကုန် လွဲသွားနိုင်တယ်။ စမ်းပြီးရင် ပြန်ပြင်ဖို့ မမေ့နဲ့။"
  - "Input က local အချိန်။ UTC ထည့်ပေးမိရင် timezone အကွာအဝေးအတိုင်း လွဲသွားမယ်။"
keywords: [set time, နာရီပြင်, admin, privilege]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetLocalTime(
  const SYSTEMTIME *lpSystemTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSystemTime | <span class="sal sal-in">[in]</span> | const SYSTEMTIME* | သတ်မှတ်မယ့် local အချိန် |

## Values

**[SYSTEMTIME field များ, FILETIME Values →](/gwapi/api/setlocaltime/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SYSTEMTIME` | နှစ်၊ လ၊ ရက်၊ နာရီ၊ မိနစ်၊ စက္ကန့်၊ millisecond ခွဲထားတဲ့ struct။ လူဖတ်ဖို့ လွယ်တယ်။ `wDayOfWeek` 0=တနင်္ဂနွေ … 6=စနေ |
| **Privilege** | အထူးလုပ်ပိုင်ခွင့်။ Admin token မှာ ပါပေမယ့် AdjustTokenPrivileges နဲ့ ဖွင့်ပေးရသေးတယ် |
| `BOOL` | `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ် |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
/* Admin အနေနဲ့ run မှ ရမယ် */
SYSTEMTIME st;
GetLocalTime(&st);
st.wHour = 12; st.wMinute = 0; st.wSecond = 0;
if (!SetLocalTime(&st))
    printf("fail: %lu\n", GetLastError()); /* 1314 ဆို privilege မရှိ */
```
