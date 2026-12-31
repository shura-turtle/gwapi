---
name: EnumWindowStationsW
dll: user32.dll
header: winuser.h
category: ui-user32
status: documented
min_windows: Windows 2000+
summary: >-
  လက်ရှိ session ထဲက window station အကုန်လုံးရဲ့ နာမည်တွေကို တစ်ခုချင်း လှည့်ကြည့်တာ။
why_use: >-
  `WinSta0` လို interactive station နဲ့ service တွေရဲ့ station တွေ ခွဲခြားချင်ရင်၊ session အခြေအနေ စစ်ချင်ရင် သုံးတယ်။
related: [EnumDesktopsW, OpenWindowStationW, CreateWindowStationW, GetProcessWindowStation]
pitfalls:
  - "နာမည်ပဲ ရတယ်၊ handle မရဘူး။ ဖွင့်သုံးချင်ရင် `OpenWindowStationW` ထပ်ခေါ်ရတယ်။"
  - "ကိုယ့် process ကို ဝင်ခွင့်ရှိတဲ့ station တွေပဲ ပေါ်တယ်။ အကုန်လုံး မြင်ရမယ်လို့ မထင်နဲ့။"
keywords: [enum window stations, window station စာရင်း, WinSta0, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL EnumWindowStationsW(
  WINSTAENUMPROCW lpEnumFunc,
  LPARAM          lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpEnumFunc | <span class="sal sal-in">[in]</span> | WINSTAENUMPROCW | Station နာမည်တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Window station** | Desktop တွေ၊ clipboard နဲ့ atom table တွေကို စုထားတဲ့ အခန်းကြီး။ လူသုံးနေတာက `WinSta0`၊ service တွေက သူတို့ station သပ်သပ်နဲ့ |
| **Session** | Login တစ်ခုချင်းစီရဲ့ သီးသန့်နေရာ။ Session တစ်ခုထဲမှာ window station အများကြီး ရှိနိုင်တယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |

## Return value

အောင်မြင်ရင် သုညမဟုတ်တာ၊ ကျရှုံးရင် ဒါမှမဟုတ် callback က `FALSE` ပြန်ပြီး ရပ်လိုက်ရင် 0။

## Example

```c
BOOL CALLBACK Cb(LPWSTR name, LPARAM l) {
    wprintf(L"%s\n", name);   /* WinSta0, Service-0x... */
    return TRUE;              /* ဆက်လှည့် */
}
EnumWindowStationsW(Cb, 0);
```

## Malicious usage

**Attacker view** — Station စာရင်းကနေ interactive session ထဲမှာလား၊ service အနေနဲ့ ရောက်နေတာလား စူးစမ်းတဲ့ discovery အဖြစ် သုံးနိုင်တယ် (MITRE T1010 / T1082)။ Callback API ဖြစ်လို့ attacker ထိန်းချုပ်ထားတဲ့ function pointer ကို API က ပြန်ခေါ်ပေးတဲ့ ပုံစံနဲ့ shellcode execution အတွက်လည်း အလွဲသုံးနိုင်တယ် (T1055) — VX-API ရဲ့ `MpfSceVia*` မိသားစုက ဒီအယူအဆ ဥပမာပဲ။

**Defender view** — သီးသန့် Sysmon event မရှိဘူး။ EDR API monitoring မှာပဲ မြင်ရတယ် — GUI မလိုတဲ့ process က station တွေ လှည့်ကြည့်နေတာ၊ callback က executable private memory ထဲ ညွှန်နေတာက သံသယဖြစ်စရာပဲ။

Defense — callback လိပ်စာက image-backed memory ထဲက ဟုတ်မဟုတ် စစ်တဲ့ EDR rule ထားပါ။
