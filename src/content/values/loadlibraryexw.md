---
title: "LoadLibraryExW တန်ဖိုးများ"
api: "LoadLibraryExW"
slug_ref: "loadlibraryexw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags — LOAD_LIBRARY_* / LOAD_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `0` | `0x00000000` | Flag မရှိ — LoadLibraryW နဲ့ အတူတူပဲ |
| `DONT_RESOLVE_DLL_REFERENCES` | `0x00000001` | DLL ကို map ပဲလုပ်၊ သူ့မှီခို DLL တွေ မခေါ်နဲ့၊ DllMain မခေါ်နဲ့ |
| `LOAD_LIBRARY_AS_DATAFILE` | `0x00000002` | Execute မလုပ်ဘဲ data အနေနဲ့ map လုပ် (resource ဖတ်ဖို့) |
| `LOAD_WITH_ALTERED_SEARCH_PATH` | `0x00000008` | DLL ရှိတဲ့ folder ကနေ စရှာ (ခေတ်ဟောင်းနည်း) |
| `LOAD_IGNORE_CODE_AUTHZ_LEVEL` | `0x00000010` | Code authorization အဆင့် စစ်တာ ကျော် |
| `LOAD_LIBRARY_AS_IMAGE_RESOURCE` | `0x00000020` | AS_DATAFILE လိုပဲ၊ resource section ကို ပုံမှန် image လို ပြင်ပေးထားတယ် |
| `LOAD_LIBRARY_AS_DATAFILE_EXCLUSIVE` | `0x00000040` | Datafile အဖြစ် တစ်ယောက်တည်းပဲ ဖွင့်ခွင့်ရ |
| `LOAD_LIBRARY_REQUIRE_SIGNED_TARGET` | `0x00000080` | Microsoft လက်မှတ်ထိုးထားတဲ့ DLL ပဲ load ခွင့်ပြု |
| `LOAD_LIBRARY_SEARCH_DLL_LOAD_DIR` | `0x00000100` | Load လုပ်မယ့် DLL ရှိတဲ့ folder ထဲမှာ သူ့မှီခို DLL ရှာ (path အပြည့်ပေးမှ) |
| `LOAD_LIBRARY_SEARCH_APPLICATION_DIR` | `0x00000200` | ကိုယ့် .exe ရှိတဲ့ folder ထဲမှာပဲ ရှာ |
| `LOAD_LIBRARY_SEARCH_USER_DIRS` | `0x00000400` | AddDllDirectory နဲ့ ထည့်ထားတဲ့ folder တွေထဲမှာ ရှာ |
| `LOAD_LIBRARY_SEARCH_SYSTEM32` | `0x00000800` | System32 ထဲမှာပဲ ရှာ — Windows DLL အတွက် အလုံခြုံဆုံး |
| `LOAD_LIBRARY_SEARCH_DEFAULT_DIRS` | `0x00001000` | Application dir + System32 + user dir ပေါင်းရှာ (PATH/current dir မပါ) |
| `LOAD_LIBRARY_SAFE_CURRENT_DIRS` | `0x00002000` | Current directory ကို လုံခြုံတဲ့ နေရာတွေရဲ့ နောက်မှာပဲ ရှာ |
| `LOAD_LIBRARY_SEARCH_SYSTEM32_NO_FORWARDER` | `0x00004000` | System32 ထဲမှာပဲ ရှာ၊ forwarder DLL မလိုက် (SDK အသစ်) |

SEARCH flag တစ်ခုခု သုံးရင် current directory နဲ့ PATH ကို မရှာတော့ဘူး — DLL အတု ထည့်တိုက်ခိုက်တာ (DLL hijacking) ကာကွယ်တဲ့ အဓိကနည်းပဲ။
