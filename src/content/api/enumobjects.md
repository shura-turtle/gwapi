---
name: EnumObjects
dll: gdi32.dll
header: wingdi.h
category: gdi
status: documented
min_windows: Windows 2000+
summary: >-
  Device context (DC) တစ်ခုထဲက pen တွေ၊ brush တွေကို တစ်ခုချင်း လှည့်ကြည့်တာ။ တစ်ခုချင်းစီအတွက် ကိုယ့် callback ကို ခေါ်ပေးတယ်။
why_use: >-
  Printer/screen DC က ထောက်ပံ့တဲ့ pen/brush အမျိုးအစားတွေ စာရင်းလိုချင်ရင် သုံးတယ်။ အခုခေတ်မှာ သိပ်မသုံးတော့ပေမယ့် GDI အဟောင်း code တွေမှာ တွေ့ရတယ်။
related: [GetDC, CreatePen, CreateSolidBrush, GetObjectW]
pitfalls:
  - "`type` က `OBJ_PEN` ဒါမှမဟုတ် `OBJ_BRUSH` ပဲ ရတယ်။ တခြား GDI object အကုန် လှည့်ပေးတာ မဟုတ်ဘူး။"
  - "Callback က သုညမဟုတ်တာ ပြန်ရင် ဆက်လှည့်တယ်၊ 0 ပြန်ရင် ရပ်တယ်။"
keywords: [enum objects, gdi pen brush စာရင်း, device context, callback]
last_updated: "2026-12-31"
---

## Prototype

```c
int EnumObjects(
  HDC          hdc,
  int          type,
  GOBJENUMPROC lpFunc,
  LPARAM       lParam
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hdc | <span class="sal sal-in">[in]</span> | HDC | ကြည့်မယ့် device context ရဲ့ handle |
| type | <span class="sal sal-in">[in]</span> | int | `OBJ_PEN` = pen တွေ၊ `OBJ_BRUSH` = brush တွေ |
| lpFunc | <span class="sal sal-in">[in]</span> | GOBJENUMPROC | Object တစ်ခုချင်းစီအတွက် ခေါ်ပေးမယ့် callback function |
| lParam | <span class="sal sal-in">[in]</span> | LPARAM | Callback ဆီ ဆက်ပို့ပေးမယ့် ကိုယ့် data |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HDC` | Device context ရဲ့ handle။ Screen/printer ပေါ် ဆွဲဖို့ Windows ပေးတဲ့ လက်မှတ်နံပါတ်လို ဟာ |
| `LPARAM` | Callback ဆီ ဆက်ပို့တဲ့ ကိုယ့် data ကိန်း/လိပ်စာ။ အဓိပ္ပာယ်ကို ကိုယ်ပဲ သတ်မှတ်တယ် |
| **Callback** | ကိုယ်ရေးထားတဲ့ function ကို Windows က အချိန်တန်ရင် ပြန်ခေါ်ပေးတာ။ ကိုယ်က လိပ်စာပေးထား၊ Windows က ခေါ်တယ် |
| **LOGPEN / LOGBRUSH** | Pen/brush ရဲ့ အချက်အလက် (အရောင်၊ အထူ၊ ပုံစံ) ပါတဲ့ struct။ Callback ထဲ ဒီ struct ရဲ့ လိပ်စာ ရတယ် |

## Return value

Callback က နောက်ဆုံး ပြန်ခဲ့တဲ့ တန်ဖိုး။ လှည့်စရာ object မရှိရင် 0 ပြန်တယ်။

## Example

```c
int CALLBACK Cb(LPVOID obj, LPARAM l) {
    LOGPEN *pen = (LOGPEN *)obj;
    printf("pen style=%u width=%ld color=%06lX\n",
           pen->lopnStyle, pen->lopnWidth.x, pen->lopnColor);
    return 1;   /* ဆက်လှည့် */
}
HDC hdc = GetDC(NULL);
EnumObjects(hdc, OBJ_PEN, Cb, 0);
ReleaseDC(NULL, hdc);
```

## Malicious usage

**Attacker view** — Callback API တွေကို shellcode execution အတွက် အလွဲသုံးတတ်တယ် — API က attacker ထိန်းထားတဲ့ function pointer ကို ခေါ်ပေးတာကိုး (concept အနေနဲ့ VX-API ရဲ့ `MpfSceVia*` မိသားစုလို ပုံစံ)။ MITRE ATT&CK T1055 (Process Injection) အောက်က နည်းလမ်းတစ်ခုပဲ။

**Defender view** — ဒီ API အတွက် သီးသန့် Sysmon event မရှိဘူး။ EDR ရဲ့ API monitoring နဲ့ပဲ မြင်နိုင်တယ် — callback လိပ်စာက ပုံမှန် module ထဲမှာ မဟုတ်ဘဲ executable private memory ထဲ ညွှန်နေတာ၊ ပုံမှန်မဟုတ်တဲ့ process က GDI enum ခေါ်တာမျိုးက သံသယဖြစ်စရာပဲ။

Defense — EDR မှာ callback လိပ်စာ executable private memory ထဲ ညွှန်နေတဲ့ enum API ခေါ်ဆိုမှုတွေကို alert ထားပါ။
