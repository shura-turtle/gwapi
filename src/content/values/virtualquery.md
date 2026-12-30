---
title: "VirtualQuery တန်ဖိုးများ"
api: "VirtualQuery"
slug_ref: "virtualquery"
---

## MEMORY_BASIC_INFORMATION.State

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `MEM_COMMIT` | `0x00001000` | Commit လုပ်ထားပြီး သုံးလို့ရတယ် |
| `MEM_RESERVE` | `0x00002000` | Reserve ပဲလုပ်ထားတယ်၊ ထိရင် ကျမယ် |
| `MEM_FREE` | `0x00010000` | အလွတ် — ဘာမှ မရှိဘူး |

## MEMORY_BASIC_INFORMATION.Type

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `MEM_PRIVATE` | `0x00020000` | ကိုယ့် process အတွက် သီးသန့် memory |
| `MEM_MAPPED` | `0x00040000` | File mapping ကနေ map လုပ်ထားတာ |
| `MEM_IMAGE` | `0x01000000` | DLL/exe image ကနေ map လုပ်ထားတာ |

## Protect / AllocationProtect — PAGE_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `PAGE_NOACCESS` | `0x01` | ဘာမှ လုပ်ခွင့်မရ — ထိတာနဲ့ access violation ကျတယ် |
| `PAGE_READONLY` | `0x02` | ဖတ်ပဲရတယ် |
| `PAGE_READWRITE` | `0x04` | ဖတ် + ရေး ရတယ် (အသုံးအများဆုံး) |
| `PAGE_WRITECOPY` | `0x08` | ဖတ်ရတယ်၊ ရေးရင် copy အသစ် ခွဲထွက်တယ် (copy-on-write) |
| `PAGE_EXECUTE` | `0x10` | Code အဖြစ် run ပဲရတယ်၊ ဖတ်လို့တောင် မရ |
| `PAGE_EXECUTE_READ` | `0x20` | Run + ဖတ် ရတယ် (code section ပုံမှန်) |
| `PAGE_EXECUTE_READWRITE` | `0x40` | Run + ဖတ် + ရေး အကုန်ရ (RWX — လုံခြုံရေးအရ သံသယဝင်စရာ) |
| `PAGE_EXECUTE_WRITECOPY` | `0x80` | Run + ဖတ်၊ ရေးရင် copy ခွဲထွက် |
| `PAGE_GUARD` | `0x100` | Modifier — ထိတာနဲ့ တစ်ကြိမ် exception တက်ပြီး guard ပျောက်သွားတယ် (stack ကြီးဖို့ သုံးတယ်) |
| `PAGE_NOCACHE` | `0x200` | Modifier — CPU cache မသုံးနဲ့ (device memory အတွက်) |
| `PAGE_WRITECOMBINE` | `0x400` | Modifier — ရေးတာတွေကို စုပြီး တစ်ခါတည်းရေး (video memory အတွက်) |
| `PAGE_TARGETS_INVALID` | `0x40000000` | Modifier — CFG (Control Flow Guard) target အဖြစ် မသတ်မှတ်နဲ့ |
| `PAGE_TARGETS_NO_UPDATE` | `0x40000000` | Modifier — CFG target စာရင်း မပြင်နဲ့ (အပေါ်ကဟာနဲ့ တန်ဖိုးတူ) |
| `PAGE_ENCLAVE_THREAD_CONTROL` | `0x80000000` | Modifier — Enclave thread control page |
| `PAGE_ENCLAVE_UNVALIDATED` | `0x20000000` | Modifier — Enclave page ကို validate မလုပ်နဲ့ |
