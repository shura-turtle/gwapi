---
name: GetGuiResources
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Process တစ်ခု သုံးနေတဲ့ GUI object (ပုံဆွဲပစ္စည်း GDI နဲ့ window ပစ္စည်း USER)
  အရေအတွက်ကို ရေတွက်ပေးတာ။
why_use: >-
  GDI/USER object leak ရှာဖို့ သုံးတယ်။ Pen၊ brush၊ bitmap၊ window တွေ
  ဖန်တီးပြီး ပြန်မဖျက်မိရင် အရေအတွက် တက်လာပြီး နောက်ဆုံး window အသစ်
  ဖွင့်မရ၊ ပုံဆွဲမရ ဖြစ်သွားတတ်တယ်။
related: [GetProcessHandleCount, DeleteObject, DestroyWindow]
pitfalls:
  - "Peak (အများဆုံး ရောက်ခဲ့တဲ့) တန်ဖိုးတွေက Windows 7 ကမှ ရတယ်။ အဟောင်း Windows မှာ 0 ပြန်တယ်။"
  - "0 ပြန်လာတိုင်း ကျရှုံးတာ မဟုတ်ဘူး — တကယ် 0 ဖြစ်နေတာလည်း ဖြစ်နိုင်တယ်။ သံသယရှိရင် ခေါ်ခင် SetLastError(0) လုပ်ထားပြီး ပြီးမှ GetLastError စစ်ရတယ်။"
keywords: [gdi, user objects, gui resources, leak, gdi အရေအတွက်]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD GetGuiResources(
  HANDLE hProcess,
  DWORD  uiFlags
);
```

Link လုပ်ရင် `user32.lib` လိုတယ်။

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProcess | <span class="sal sal-in">[in]</span> | HANDLE | Process ရဲ့ handle။ `PROCESS_QUERY_INFORMATION` (`0x0400`) access ပါရမယ်။ ကိုယ့် process ဆိုရင် `GetCurrentProcess()` |
| uiFlags | <span class="sal sal-in">[in]</span> | DWORD | ဘယ်အမျိုးအစား ရေတွက်မလဲ ရွေးတာ။ အောက်က table ကြည့် |

## Values

### uiFlags — ရေတွက်မယ့် အမျိုးအစား

| တန်ဖိုးနာမည် | တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `GR_GDIOBJECTS` | `0` | အခု သုံးနေတဲ့ GDI object အရေအတွက် (pen၊ brush၊ font၊ bitmap၊ DC စသည်) |
| `GR_USEROBJECTS` | `1` | အခု သုံးနေတဲ့ USER object အရေအတွက် (window၊ menu၊ cursor၊ hook စသည်) |
| `GR_GDIOBJECTS_PEAK` | `2` | GDI object အများဆုံး ရောက်ခဲ့တဲ့ အရေအတွက် (Windows 7+) |
| `GR_USEROBJECTS_PEAK` | `4` | USER object အများဆုံး ရောက်ခဲ့တဲ့ အရေအတွက် (Windows 7+) |

တစ်ခါခေါ်ရင် တစ်မျိုးပဲ ရတယ် — လေးမျိုးလုံး လိုချင်ရင် လေးခါ ခေါ်ရတယ်။
Process တစ်ခုအတွက် GDI/USER object ကန့်သတ်ချက်က ပုံမှန် 10,000 စီလောက် ရှိတယ်။

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ အရာကိုယ်တိုင်မဟုတ် — "ဒီဟာကို သုံးမယ်" လို့ ပြတဲ့ နံပါတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295) |
| **GDI object** | ပုံဆွဲဖို့ သုံးတဲ့ ပစ္စည်းတွေ — pen (မျဉ်းဆွဲ)၊ brush (အရောင်ဖြည့်)၊ font၊ bitmap (ပုံ) စသည်။ သုံးပြီးရင် DeleteObject နဲ့ ဖျက်ရတယ် |
| **USER object** | Window စနစ်ရဲ့ ပစ္စည်းတွေ — window၊ menu၊ cursor (mouse မြှား) စသည် |
| **Peak** | အခုအချိန်အထိ အများဆုံး ရောက်ခဲ့တဲ့ တန်ဖိုး |

## Return value

ရွေးထားတဲ့ အမျိုးအစားရဲ့ အရေအတွက်။ ကျရင် `0` ပြန်ပြီး
`GetLastError()` မှာ အကြောင်းရင်း ရှိတယ်။

## Example

```c
#include <windows.h>
#include <stdio.h>
/* link: user32.lib */

int main(void) {
    HANDLE h = GetCurrentProcess();
    printf("GDI  = %lu (peak %lu)\n",
           GetGuiResources(h, GR_GDIOBJECTS),
           GetGuiResources(h, GR_GDIOBJECTS_PEAK));
    printf("USER = %lu (peak %lu)\n",
           GetGuiResources(h, GR_USEROBJECTS),
           GetGuiResources(h, GR_USEROBJECTS_PEAK));
    return 0;
}
```
