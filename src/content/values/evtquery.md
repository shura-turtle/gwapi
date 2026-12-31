---
title: "EvtQuery တန်ဖိုးများ"
api: "EvtQuery"
slug_ref: "evtquery"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## Flags တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `EvtQueryChannelPath` | `0x00000001` | Path က channel နာမည် (ပုံမှန် သုံးတာ) |
| `EvtQueryFilePath` | `0x00000002` | Path က .evtx ဖိုင်လမ်းကြောင်း |
| `EvtQueryForwardDirection` | `0x00000100` | အဟောင်းကနေ အသစ်ဘက် (ပုံမှန်) |
| `EvtQueryReverseDirection` | `0x00000200` | အသစ်ကနေ အဟောင်းဘက် |
| `EvtQueryTolerateQueryErrors` | `0x00001000` | Query အပိုင်းတစ်ခု မှားလည်း ကျန်တာ ဆက်ဖတ် |

ChannelPath/FilePath ထဲက တစ်ခု မဖြစ်မနေ ပါရတယ်။ ဥပမာ Security log အသစ်ဆုံးက စဖတ် — `EvtQueryChannelPath | EvtQueryReverseDirection`။
