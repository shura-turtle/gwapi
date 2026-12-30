---
title: "NtCreateEvent တန်ဖိုးများ"
api: "NtCreateEvent"
slug_ref: "ntcreateevent"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## EventType — အမျိုးအစား

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `NotificationEvent` | `0` | Manual-reset — set လုပ်ရင် စောင့်နေတဲ့သူ အကုန် နိုးတယ်၊ ကိုယ်တိုင် reset ပြန်လုပ်ရတယ် |
| `SynchronizationEvent` | `1` | Auto-reset — စောင့်နေတဲ့သူ တစ်ယောက်ပဲ နိုးပြီး အလိုအလျောက် ပြန်ပိတ်တယ် |

## DesiredAccess — EVENT_* access

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `EVENT_QUERY_STATE` | `0x0001` | အခြေအနေ မေးခွင့် |
| `EVENT_MODIFY_STATE` | `0x0002` | Set/reset လုပ်ခွင့် |
| `EVENT_ALL_ACCESS` | `0x001F0003` | အကုန် |
| `SYNCHRONIZE` | `0x00100000` | စောင့်ခွင့် (wait) |

## ObjectAttributes.Attributes — OBJ_* flag

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `OBJ_INHERIT` | `0x00000002` | Child process က ဆက်ခံနိုင်တယ် |
| `OBJ_PERMANENT` | `0x00000010` | Handle အကုန်ပိတ်လည်း object ကျန်တယ် (privilege လို) |
| `OBJ_EXCLUSIVE` | `0x00000020` | တစ်ယောက်ပဲ ဖွင့်ခွင့် |
| `OBJ_CASE_INSENSITIVE` | `0x00000040` | နာမည် အကြီး/အသေး မခွဲဘူး |
| `OBJ_OPENIF` | `0x00000080` | ရှိပြီးသားဆို အဲဒါကိုပဲ ဖွင့် (STATUS_OBJECT_NAME_EXISTS ပြန်တယ်) |
| `OBJ_OPENLINK` | `0x00000100` | Symbolic link ကိုယ်တိုင် ဖွင့် |
| `OBJ_KERNEL_HANDLE` | `0x00000200` | Kernel handle (kernel-mode သာ) |
| `OBJ_FORCE_ACCESS_CHECK` | `0x00000400` | Access check အတင်း လုပ် |
| `OBJ_IGNORE_IMPERSONATED_DEVICEMAP` | `0x00000800` | Impersonated device map လျစ်လျူရှု |
| `OBJ_DONT_REPARSE` | `0x00001000` | Reparse မလိုက်နဲ့ |
