---
name: GetConsoleCP
dll: kernel32.dll
header: wincon.h
category: console
status: documented
min_windows: Windows XP+
summary: >-
  Console input အတွက် လက်ရှိ code page နံပါတ်ကို ပြန်ပေးတယ်။
  Code page က byte တွေကို စာလုံးအဖြစ် ဘယ်လို ဖတ်မလဲ ဆုံးဖြတ်တယ်။
why_use: >-
  Input စာသား ပျက်နေရင် code page ကြောင့်လား စစ်ဖို့၊ UTF-8 (65001) ဟုတ်မဟုတ် သိဖို့ သုံးတယ်။
related: [SetConsoleOutputCP, WriteConsoleW, ReadConsoleW, GetConsoleMode]
pitfalls:
  - "ဒါက input code page — output အတွက် GetConsoleOutputCP သီးသန့် ရှိတယ်။ နှစ်ခု မတူနိုင်ဘူး။"
  - "Unicode API (ReadConsoleW) သုံးရင် code page ပြဿနာ မရှိဘူး — code page က ANSI (A) API တွေအတွက်ပဲ။"
keywords: [console, code page, utf-8, "65001", စာပျက်]
last_updated: "2026-12-31"
---

## Prototype

```c
UINT GetConsoleCP(void);
```

## Parameters

Parameter မရှိဘူး။

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### အသုံးများတဲ့ code page များ / common code pages

| Name | Hex | Meaning |
|---|---|---|
| `65001` | `0xFDE9` | UTF-8 (အကြံပြုထား) |
| `437` | `0x01B5` | US English OEM (ပုံမှန် အဟောင်း) |
| `1252` | `0x04E4` | Western European Windows |
| `874` | `0x036A` | Thai |
| `932` | `0x03A4` | Japanese Shift-JIS |
| `936` | `0x03A8` | Simplified Chinese GBK |
| `949` | `0x03B5` | Korean |
| `950` | `0x03B6` | Traditional Chinese Big5 |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `UINT` | unsigned int — အပေါင်းကိန်း။ Code page နံပါတ်လို နေရာမှာ သုံးတယ် |

## Return value

Code page နံပါတ် ပြန်တယ် (ဥပမာ UTF-8 ဆို `65001`)။

## Example

```c
UINT cp = GetConsoleCP();
printf("input code page: %u\n", cp);
```
