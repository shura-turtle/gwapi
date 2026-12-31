---
name: EnumDisplayMonitors
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  တပ်ထားတဲ့ monitor တွေကို တစ်ခုချင်း လှည့်ကြည့်တာ။ Monitor တစ်ခုချင်းစီရဲ့ handle နဲ့ နေရာအကျယ်အဝန်း (rect) ရတယ်။
why_use: >-
  Monitor ဘယ်နှလုံး တပ်ထားလဲ၊ တစ်ခုချင်းစီ ဘယ်နေရာမှာ ဘယ်လောက်ကြီးလဲ သိချင်ရင် သုံးတယ်။ Multi-monitor app တွေရဲ့ အခြေခံပဲ။
related: [EnumWindows, GetWindowRect, GetDC, ReleaseDC]
pitfalls:
  - "Primary monitor ရဲ့ ဘယ်/အပေါ်ဘက်က monitor တွေရဲ့ coordinate က အနှုတ်ကိန်း ဖြစ်နိုင်တယ်။"
  - "Callback ထဲ ရတဲ့ `HDC` ကို ကိုယ်တိုင် မဖျက်ရဘူး။ `hdc` ကို `NULL` ပေးခဲ့ရင် callback ထဲမှာလည်း `NULL` ပဲ ရတယ်။"
keywords: [enum display monitors, monitor စာရင်း, multi monitor, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumDisplayMonitors(
  HDC             hdc,
  LPCRECT         lprcClip,
  MONITORENUMPROC lpfnEnum,
  LPARAM          dwData
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | Device context။ `NULL` ဆို virtual screen တစ်ခုလုံးကို ကြည့်တယ် |
| lprcClip | <span class="sal sal-in">[in]</span> | LPCRECT | ဒီ rect နဲ့ ထိတဲ့ monitor တွေပဲ လိုချင်ရင် ပေးတယ်။ `NULL` ဆို အကုန်လုံး |
| lpfnEnum | <span class="sal sal-in">[in]</span> | MONITORENUMPROC | Monitor တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback |
| dwData | <span class="sal sal-in">[in]</span> | LPARAM | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HMONITOR` | Monitor တစ်ခုရဲ့ handle။ အသေးစိတ်လိုရင် ဒီ handle နဲ့ ထပ်မေးရတယ် |
| **Virtual screen** | Monitor အကုန်လုံးပေါင်းထားတဲ့ စိတ်ကူးမျက်နှာပြင်ကြီး။ Coordinate တွေက ဒီအပေါ်မှာ ရှိတယ် |
| `RECT` | ထောင့်မှန်စတုဂံ နေရာ — ဘယ်၊ အပေါ်၊ ညာ၊ အောက် coordinate လေးခု |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရှုံးရင် ဒါမှမဟုတ် callback က `FALSE` ပြန်ပြီး ရပ်လိုက်ရင် 0။

## Example

```c
BOOL CALLBACK Cb(HMONITOR mon, HDC hdc, LPRECT rc, LPARAM l) {
    printf("%p  %ld,%ld - %ld,%ld\n", mon,
           rc->left, rc->top, rc->right, rc->bottom);
    return TRUE;   /* ဆက်လှည့် */
}
EnumDisplayMonitors(NULL, NULL, Cb, 0);
```

## Malicious usage

**Attacker view** — Monitor အရေအတွက်နဲ့ အရွယ်က စက်ကို fingerprint လုပ်ဖို့၊ sandbox စစ်ဖို့ သုံးနိုင်တယ် — monitor တစ်လုံးတည်း၊ အရွယ်သေးသေးဆိုရင် စမ်းသပ်စက် ဖြစ်ဖို့များတယ် (MITRE T1082)။ Screen capture ပစ်မှတ် ရွေးဖို့လည်း ကူညီတယ် (T1113)။ Callback API ဖြစ်လို့ attacker ထိန်းချုပ်ထားတဲ့ function pointer ကို API က ပြန်ခေါ်ပေးတဲ့ ပုံစံနဲ့ shellcode execution အတွက်လည်း အလွဲသုံးနိုင်တယ် (T1055) — VX-API ရဲ့ `MpfSceVia*` မိသားစုက ဒီအယူအဆ ဥပမာပဲ။

**Defender view** — သီးသန့် Sysmon event မရှိဘူး။ EDR API monitoring မှာပဲ မြင်ရတယ် — display အချက်အလက် မလိုတဲ့ process က ခေါ်နေတာ၊ အထူးသဖြင့် callback က executable private memory ထဲ ညွှန်နေတာက သံသယဖြစ်စရာပဲ။

Defense — callback လိပ်စာက image-backed memory ထဲက ဟုတ်မဟုတ် စစ်တဲ့ EDR rule ထားပါ။
