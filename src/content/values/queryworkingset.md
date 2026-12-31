---
title: "QueryWorkingSet တန်ဖိုးများ"
api: "QueryWorkingSet"
slug_ref: "queryworkingset"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

## PSAPI_WORKING_SET_BLOCK bit တွေ

| Name | Hex | Meaning |
|---|---|---|
| `Protection` | `bit 0–4` | Page ရဲ့ protection (PAGE_READWRITE စသဖြင့်) ကို ကိုယ်စားပြုတဲ့ ကိန်း |
| `ShareCount` | `bit 5–7` | ဒီ page ကို မျှသုံးနေတဲ့ process အရေအတွက် (7 မှာ ရပ်တယ်) |
| `Shared` | `bit 8` | 1 ဆိုရင် shared page |
| `VirtualPage` | `bit 12– (x64 မှာ 52 bit)` | Page ရဲ့ virtual လိပ်စာကို page size နဲ့ စားထားတဲ့ တန်ဖိုး — လိပ်စာရဖို့ 4096 နဲ့ မြှောက် |

## အဖြေ structure နဲ့ error

| Name | Hex | Meaning |
|---|---|---|
| `NumberOfEntries` | `ULONG_PTR` | Buffer ထိပ်ဆုံးမှာ — page အရေအတွက်။ Buffer သေးရင်လည်း လိုတဲ့ အရေအတွက် ဒီမှာ ရေးပေးတယ် |
| `WorkingSetInfo[]` | `array` | NumberOfEntries ခု ရှိတဲ့ block array |
| `ERROR_BAD_LENGTH` | `0x18 (24)` | Buffer မလောက်ရင် ဒီ error — buffer ကြီးပြီး ထပ်ခေါ် |
| `ERROR_ACCESS_DENIED` | `0x5 (5)` | Access မလောက်ရင် ဒီ error |
