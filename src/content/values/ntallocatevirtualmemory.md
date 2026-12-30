---
title: "NtAllocateVirtualMemory တန်ဖိုးများ"
api: "NtAllocateVirtualMemory"
slug_ref: "ntallocatevirtualmemory"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## flAllocationType — MEM_* တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `MEM_COMMIT` | `0x00001000` | နေရာကို တကယ်သုံးလို့ရအောင် commit လုပ် (RAM/pagefile မှာ နေရာယူတယ်) |
| `MEM_RESERVE` | `0x00002000` | Address နေရာပဲ ဦးထား၊ တကယ် မပေးသေးဘူး |
| `MEM_REPLACE_PLACEHOLDER` | `0x00004000` | Placeholder နေရာကို တကယ့် allocation နဲ့ အစားထိုး |
| `MEM_RESERVE_PLACEHOLDER` | `0x00040000` | Placeholder အဖြစ် reserve လုပ် (နောက်မှ ခွဲလို့ရတယ်) |
| `MEM_RESET` | `0x00080000` | Page တွေရဲ့ data ကို မလိုတော့ဘူးလို့ ပြော (နေရာက ဆက်ရှိတယ်) |
| `MEM_TOP_DOWN` | `0x00100000` | Address အမြင့်ဆုံးကနေ စပြီး နေရာရှာ |
| `MEM_WRITE_WATCH` | `0x00200000` | ဘယ် page တွေ ရေးခံရလဲ မှတ်ထား (GetWriteWatch နဲ့ ကြည့်) |
| `MEM_PHYSICAL` | `0x00400000` | Physical page တွေ တိုက်ရိုက် (AWE သုံး၊ SeLockMemoryPrivilege လိုတယ်) |
| `MEM_ROTATE` | `0x00800000` | Physical page တွေကို လှည့်သုံး (AWE သုံး) |
| `MEM_RESET_UNDO` | `0x01000000` | MEM_RESET လုပ်ထားတာကို ပြန်ဖျက်ဖို့ ကြိုးစား |
| `MEM_LARGE_PAGES` | `0x20000000` | Large page (2MB) နဲ့ ပေး။ SeLockMemoryPrivilege လိုတယ် |
| `MEM_4MB_PAGES` | `0x80000000` | 4MB page (driver/အထူးသုံး) |

ပုံမှန် `MEM_COMMIT | MEM_RESERVE` = `0x3000` တွဲသုံးတယ်။

## flProtect — PAGE_* protection အကုန်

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

အခြေခံ protection ၈ ခုထဲက တစ်ခုပဲ ရွေးရတယ်။ `PAGE_GUARD` / `PAGE_NOCACHE` / `PAGE_WRITECOMBINE` က modifier အနေနဲ့ `|` တွဲထည့်ရတာ။
