---
title: "RegQueryValueExW တန်ဖိုးများ"
api: "RegQueryValueExW"
slug_ref: "regqueryvalueexw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## samDesired — KEY_* access rights အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `KEY_QUERY_VALUE` | `0x0001` | Value တွေ ဖတ်ခွင့် |
| `KEY_SET_VALUE` | `0x0002` | Value တွေ ရေး/ဖျက်ခွင့် |
| `KEY_CREATE_SUB_KEY` | `0x0004` | Subkey အသစ် လုပ်ခွင့် |
| `KEY_ENUMERATE_SUB_KEYS` | `0x0008` | Subkey စာရင်း ကြည့်ခွင့် |
| `KEY_NOTIFY` | `0x0010` | Key ပြောင်းလဲရင် အသိပေးခိုင်းခွင့် |
| `KEY_CREATE_LINK` | `0x0020` | Symbolic link key လုပ်ခွင့် |
| `KEY_WOW64_64KEY` | `0x0100` | 64-bit registry view ကို ဖွင့် (32-bit program ကနေ) |
| `KEY_WOW64_32KEY` | `0x0200` | 32-bit registry view (WOW6432Node) ကို ဖွင့် |
| `KEY_READ` | `0x20019` | ဖတ်ခွင့် အစုံ = READ_CONTROL \| QUERY_VALUE \| ENUMERATE_SUB_KEYS \| NOTIFY |
| `KEY_WRITE` | `0x20006` | ရေးခွင့် အစုံ = READ_CONTROL \| SET_VALUE \| CREATE_SUB_KEY |
| `KEY_EXECUTE` | `0x20019` | KEY_READ နဲ့ တူတူပဲ |
| `KEY_ALL_ACCESS` | `0xF003F` | လုပ်ခွင့် အကုန် (SYNCHRONIZE မပါ) |

## hKey — ကြိုသတ်မှတ်ထားတဲ့ HKEY_* root များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `HKEY_CLASSES_ROOT` | `0x80000000` | File type / COM class မှတ်ပုံတင်ထားတဲ့နေရာ (HKCR) |
| `HKEY_CURRENT_USER` | `0x80000001` | လက်ရှိ user ရဲ့ setting တွေ (HKCU) |
| `HKEY_LOCAL_MACHINE` | `0x80000002` | စက်တစ်ခုလုံးရဲ့ setting တွေ (HKLM) — ရေးဖို့ admin လိုတတ်တယ် |
| `HKEY_USERS` | `0x80000003` | User အားလုံးရဲ့ setting တွေ (HKU) |
| `HKEY_PERFORMANCE_DATA` | `0x80000004` | Performance counter data (ဖိုင်ထဲမှာ တကယ်မရှိ) |
| `HKEY_CURRENT_CONFIG` | `0x80000005` | လက်ရှိ hardware profile (HKCC) |
| `HKEY_DYN_DATA` | `0x80000006` | Dynamic data (Windows 9x ခေတ်ဟောင်း) |
| `HKEY_CURRENT_USER_LOCAL_SETTINGS` | `0x80000007` | User ရဲ့ local-only setting တွေ |
| `HKEY_PERFORMANCE_TEXT` | `0x80000050` | Performance counter နာမည်တွေ (English) |
| `HKEY_PERFORMANCE_NLSTEXT` | `0x80000060` | Performance counter နာမည်တွေ (ဒေသဘာသာ) |

## Value အမျိုးအစား — REG_* type အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `REG_NONE` | `0x0` | အမျိုးအစား မသတ်မှတ်ထားဘူး |
| `REG_SZ` | `0x1` | စာသား (null နဲ့ အဆုံးသတ်တဲ့ Unicode string) |
| `REG_EXPAND_SZ` | `0x2` | စာသား — %PATH% လို environment variable တွေ ဖြန့်ပေးရတယ် |
| `REG_BINARY` | `0x3` | Byte အစုံ (binary data) |
| `REG_DWORD / REG_DWORD_LITTLE_ENDIAN` | `0x4` | 32-bit ကိန်း (little-endian) |
| `REG_DWORD_BIG_ENDIAN` | `0x5` | 32-bit ကိန်း (big-endian) |
| `REG_LINK` | `0x6` | Symbolic link (Unicode လမ်းကြောင်း) |
| `REG_MULTI_SZ` | `0x7` | စာသားစာရင်း — တစ်ခုချင်းကို null နဲ့ခြား၊ အဆုံးမှာ null နှစ်လုံး |
| `REG_RESOURCE_LIST` | `0x8` | Hardware resource စာရင်း (driver သုံး) |
| `REG_FULL_RESOURCE_DESCRIPTOR` | `0x9` | Hardware resource အပြည့်အစုံ (driver သုံး) |
| `REG_RESOURCE_REQUIREMENTS_LIST` | `0xA` | Hardware resource လိုအပ်ချက် စာရင်း (driver သုံး) |
| `REG_QWORD / REG_QWORD_LITTLE_ENDIAN` | `0xB` | 64-bit ကိန်း (little-endian) |

## ulOptions / dwOptions — REG_OPTION_* flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `REG_OPTION_NON_VOLATILE` | `0x00000000` | ပုံမှန် — စက်ပိတ်လည်း key ဆက်ရှိတယ် (ဖိုင်ထဲ သိမ်းတယ်) |
| `REG_OPTION_VOLATILE` | `0x00000001` | Memory ထဲမှာပဲ — စက်ပိတ်ရင် ပျောက်တယ် |
| `REG_OPTION_CREATE_LINK` | `0x00000002` | Symbolic link key အဖြစ် လုပ် |
| `REG_OPTION_BACKUP_RESTORE` | `0x00000004` | Backup/restore privilege နဲ့ ဖွင့် (access စစ်တာ ကျော်တယ်) |
| `REG_OPTION_OPEN_LINK` | `0x00000008` | Link ဆိုရင် link ကိုယ်တိုင်ကို ဖွင့် |

## lpdwDisposition — RegCreateKeyExW က ပြန်ပေးတဲ့ အဖြေ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `REG_CREATED_NEW_KEY` | `0x00000001` | Key အသစ် လုပ်လိုက်တယ် |
| `REG_OPENED_EXISTING_KEY` | `0x00000002` | ရှိပြီးသား key ကို ဖွင့်လိုက်တယ် |
