---
title: "GetUserProfileDirectoryW တန်ဖိုးများ"
api: "GetUserProfileDirectoryW"
slug_ref: "getuserprofiledirectoryw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## hToken မှာ လိုတဲ့ token access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TOKEN_QUERY` | `0x0008` | Token ထဲက အချက်အလက် (ဘယ် user လဲ စသည်) မေးခွင့်။ ဒီ API အတွက် ဒါပဲ လိုတယ် |
| `TOKEN_DUPLICATE` | `0x0002` | Token ကို ပွားခွင့် (ဒီ API မှာ မလို၊ LoadUserProfileW မှာ လိုတယ်) |
| `TOKEN_IMPERSONATE` | `0x0004` | ဒီ user အဖြစ် ဟန်ဆောင်ခွင့် (ဒီ API မှာ မလို၊ LoadUserProfileW မှာ လိုတယ်) |

## ကျတတ်တဲ့ error များ (GetLastError)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `ERROR_INSUFFICIENT_BUFFER` | `122` (`0x7A`) | Buffer သေးတယ်။ `lpcchSize` ထဲက အရွယ်နဲ့ ထပ်ခေါ်ပါ |
| `ERROR_INVALID_HANDLE` | `6` (`0x6`) | Token လက်မှတ်နံပါတ် မှားတယ် / ပိတ်ပြီးသား |
| `ERROR_ACCESS_DENIED` | `5` (`0x5`) | Token မှာ `TOKEN_QUERY` access မပါဘူး |
