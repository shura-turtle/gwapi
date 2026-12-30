---
title: "DrawTextW တန်ဖိုးများ"
api: "DrawTextW"
slug_ref: "drawtextw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## format (DT_*)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `DT_TOP` | `0x00000000` | အပေါ်ကပ် |
| `DT_LEFT` | `0x00000000` | ဘယ်ကပ် |
| `DT_CENTER` | `0x00000001` | အလျားလိုက် အလယ်ချ |
| `DT_RIGHT` | `0x00000002` | ညာကပ် |
| `DT_VCENTER` | `0x00000004` | ဒေါင်လိုက် အလယ်ချ (DT_SINGLELINE လို) |
| `DT_BOTTOM` | `0x00000008` | အောက်ကပ် (DT_SINGLELINE လို) |
| `DT_WORDBREAK` | `0x00000010` | ကွက်အကျယ် ပြည့်ရင် စာကြောင်းချိုး |
| `DT_SINGLELINE` | `0x00000020` | တစ်ကြောင်းတည်း အဖြစ် ဆွဲ |
| `DT_EXPANDTABS` | `0x00000040` | Tab ကို ချဲ့ပြ |
| `DT_TABSTOP` | `0x00000080` | Tab အကွာ သတ်မှတ် (အပေါ် byte) |
| `DT_NOCLIP` | `0x00000100` | ကွက်အပြင် ထွက်လည်း ဆွဲ |
| `DT_EXTERNALLEADING` | `0x00000200` | စာကြောင်း အကွာမှာ external leading ထည့်တွက် |
| `DT_CALCRECT` | `0x00000400` | မဆွဲဘူး — လိုတဲ့ ကွက်အရွယ် တွက်ပေး |
| `DT_NOPREFIX` | `0x00000800` | & ကို shortcut မလုပ်နဲ့ |
| `DT_INTERNAL` | `0x00001000` | System font metric သုံး |
| `DT_EDITCONTROL` | `0x00002000` | Edit control လို ဆွဲ |
| `DT_PATH_ELLIPSIS` | `0x00004000` | လမ်းကြောင်း ရှည်ရင် ... နဲ့ ချုံ့ |
| `DT_END_ELLIPSIS` | `0x00008000` | အဆုံး ရှည်ရင် ... ထည့် |
| `DT_MODIFYSTRING` | `0x00010000` | စာသားကို တကယ် ပြင်ချ (buffer လို) |
| `DT_RTLREADING` | `0x00020000` | ညာကနေ ဘယ် ဖတ်တဲ့ ဘာသာ |
| `DT_WORD_ELLIPSIS` | `0x00040000` | စာလုံးဖြတ်ပြီး ... ထည့် |
| `DT_HIDEPREFIX` | `0x00100000` | & underline ကို ဖျောက်ထား |
| `DT_PREFIXONLY` | `0x00200000` | Underline ပဲ ဆွဲ |
