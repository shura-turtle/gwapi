---
title: "GetProcessHeap တန်ဖိုးများ"
api: "GetProcessHeap"
slug_ref: "getprocessheap"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags — HEAP_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `HEAP_NO_SERIALIZE` | `0x00000001` | Lock မချဘူး — thread တစ်ခုတည်းကပဲ သုံးမှ၊ မြန်တယ် |
| `HEAP_GROWABLE` | `0x00000002` | Heap ကြီးလာလို့ရတယ် (HeapCreate) |
| `HEAP_GENERATE_EXCEPTIONS` | `0x00000004` | ကျရင် NULL အစား exception ထုတ် |
| `HEAP_ZERO_MEMORY` | `0x00000008` | ရတဲ့ memory ကို 0 ဖြည့်ပေး |
| `HEAP_REALLOC_IN_PLACE_ONLY` | `0x00000010` | နေရာမရွှေ့ဘဲ ကြီးလို့ရမှ realloc လုပ် |
| `HEAP_TAIL_CHECKING_ENABLED` | `0x00000020` | အဆုံးမှာ စစ်ဆေးချက် ထည့် (debug) |
| `HEAP_FREE_CHECKING_ENABLED` | `0x00000040` | လွှတ်တဲ့အခါ စစ်ဆေး (debug) |
| `HEAP_DISABLE_COALESCE_ON_FREE` | `0x00000080` | လွှတ်တဲ့အခါ အလွတ်နေရာ မပေါင်းနဲ့ |
| `HEAP_CREATE_ALIGN_16` | `0x00010000` | 16-byte align လုပ် |
| `HEAP_CREATE_ENABLE_TRACING` | `0x00020000` | Tracing ဖွင့် |
| `HEAP_CREATE_ENABLE_EXECUTE` | `0x00040000` | Heap memory ကို execute လုပ်ခွင့်ပေး (DEP ကျော်) |
