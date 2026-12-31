---
name: EnumDesktopsW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  Window station တစ်ခုထဲက desktop အကုန်လုံးရဲ့ နာမည်တွေကို တစ်ခုချင်း လှည့်ကြည့်တာ။ Desktop တစ်ခုချင်းစီအတွက် ကိုယ့် callback ကို ခေါ်ပေးတယ်။
why_use: >-
  ကိုယ့် session ထဲမှာ desktop ဘယ်နှခု ရှိလဲ သိချင်ရင်၊ `Default` / `Winlogon` လို desktop တွေ ခွဲခြားချင်ရင် သုံးတယ်။
related: [EnumWindowStationsW, EnumDesktopWindows, OpenDesktopW, CreateDesktopW, GetProcessWindowStation]
pitfalls:
  - "နာမည်ပဲ ရတယ်၊ handle မရဘူး။ ဖွင့်သုံးချင်ရင် `OpenDesktopW` ထပ်ခေါ်ရတယ်။"
  - "Callback က `FALSE` ပြန်ရင် လှည့်တာ ရပ်သွားတယ်။"
keywords: [enum desktops, desktop စာရင်း, window station, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumDesktopsW(
  HWINSTA          hwinsta,
  DESKTOPENUMPROCW lpEnumFunc,
  LPARAM           lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hwinsta | <span class="sal sal-in">[in]</span> | HWINSTA | ကြည့်ချင်တဲ့ window station ရဲ့ handle။ ပုံမှန်ဆို `GetProcessWindowStation()` ကရတာ သုံးတယ် |
| lpEnumFunc | <span class="sal sal-in">[in]</span> | DESKTOPENUMPROCW | Desktop နာမည်တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HWINSTA` | Window station တစ်ခုရဲ့ handle။ Desktop တွေ၊ clipboard နဲ့ atom table တွေကို စုထားတဲ့ အခန်းကြီးလို သဘောထားလို့ရတယ် |
| **Desktop** | Window တွေ နေတဲ့ မျက်နှာပြင် အလွှာ။ ပုံမှန်သုံးနေတာက `Default`၊ login မျက်နှာပြင်က `Winlogon` |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရှုံးရင် ဒါမှမဟုတ် callback က `FALSE` ပြန်ပြီး ရပ်လိုက်ရင် 0။

## Example

```c
BOOL CALLBACK Cb(LPWSTR name, LPARAM l) {
    wprintf(L"%s\n", name);   /* Default, Winlogon, ... */
    return TRUE;              /* ဆက်လှည့် */
}
EnumDesktopsW(GetProcessWindowStation(), Cb, 0);
```

## Malicious usage

**Attacker view** — Desktop စာရင်းကို ကြည့်ပြီး ဘယ် session/desktop ထဲမှာ ရောက်နေလဲ၊ login desktop လို ထိခိုက်လွယ်တဲ့ နေရာ ရှိမရှိ အရင် စူးစမ်းတဲ့ discovery အဖြစ် သုံးနိုင်တယ် (MITRE T1010 / T1082)။ Callback API ဖြစ်လို့၊ attacker ထိန်းချုပ်ထားတဲ့ function pointer ကို API က ပြန်ခေါ်ပေးတဲ့ ပုံစံနဲ့ shellcode execution အတွက်လည်း အလွဲသုံးကြတယ် (T1055) — VX-API ရဲ့ `MpfSceVia*` မိသားစုက ဒီအယူအဆကို သုံးတဲ့ ဥပမာပဲ။

**Defender view** — ဒီ API အတွက် သီးသန့် Sysmon event မရှိဘူး။ EDR ရဲ့ API monitoring မှာပဲ မြင်ရတတ်တယ် — GUI မလိုတဲ့ process က desktop တွေ လှည့်ကြည့်နေတာ၊ ဒါမှမဟုတ် callback လိပ်စာက module တစ်ခုခုထဲက မဟုတ်ဘဲ executable private memory ထဲကို ညွှန်နေတာက သံသယဖြစ်စရာပဲ။

Defense — callback လိပ်စာက image-backed memory ထဲက ဟုတ်မဟုတ် စစ်တဲ့ EDR rule ထားပါ။
