---
title: "MsgWaitForMultipleObjects တန်ဖိုးများ"
api: "MsgWaitForMultipleObjects"
slug_ref: "msgwaitformultipleobjects"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwWakeMask — QS_* အဓိက flag များ

| Name | Hex | Meaning |
|---|---|---|
| `QS_KEY` | `0x0001` | Keyboard message |
| `QS_MOUSEMOVE` | `0x0002` | Mouse ရွေ့တဲ့ message |
| `QS_MOUSEBUTTON` | `0x0004` | Mouse ခလုတ် message |
| `QS_POSTMESSAGE` | `0x0008` | Post လုပ်ထားတဲ့ message |
| `QS_TIMER` | `0x0010` | Timer message |
| `QS_PAINT` | `0x0020` | Paint message |
| `QS_ALLINPUT` | `0x04FF` | Message အမျိုးအစား အကုန် |

## Return value

| Name | Hex | Meaning |
|---|---|---|
| `WAIT_OBJECT_0 + i` | `0 + i` | i နံပါတ် handle signaled ဖြစ်ပြီ |
| `WAIT_OBJECT_0 + nCount` | `—` | Message ရောက်လာပြီ |
| `WAIT_TIMEOUT` | `0x00000102 (258)` | အချိန်ကုန်သွားပြီ |
| `WAIT_FAILED` | `0xFFFFFFFF (-1)` | ကျတယ် — GetLastError() စစ် |
