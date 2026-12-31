---
name: GetMailslotInfo
dll: kernel32.dll
header: winbase.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Mailslot မှာ message ဘယ်နှခု စောင့်နေလဲ၊ နောက် message က ဘယ်လောက်ကြီးလဲ ဆိုတာ ပြောပေးတာ။ မဖတ်ဘဲ အရင် ကြည့်တာ။
why_use: >-
  ReadFile မခေါ်ခင် message ရှိမရှိ၊ buffer ဘယ်လောက် လိုမလဲ စစ်ဖို့။ Polling (ခဏခဏ စစ်ကြည့်) လုပ်တဲ့ ပုံစံမှာ သုံးတယ်။
related: [CreateMailslotW, SetMailslotInfo, ReadFile, PeekNamedPipe]
pitfalls:
  - "lpNextSize က MAILSLOT_NO_MESSAGE (-1) ဆိုရင် message မရှိသေးဘူး — ReadFile ခေါ်ရင် timeout အထိ စောင့်နေလိမ့်မယ်။"
  - "မလိုတဲ့ output ကို NULL ပေးလို့ရတယ်။"
  - "စစ်ပြီးမှ ဖတ်တဲ့ကြားမှာ message အသစ် ရောက်လာနိုင်တယ် — ကိန်းတွေက အဲဒီအချိန် ခဏရဲ့ အခြေအနေပဲ။"
keywords: [mailslot info, message ရှိ, poll]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetMailslotInfo(
  HANDLE  hMailslot,
  LPDWORD lpMaxMessageSize,
  LPDWORD lpNextSize,
  LPDWORD lpMessageCount,
  LPDWORD lpReadTimeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hMailslot | <span class="sal sal-in">[in]</span> | HANDLE | Mailslot handle |
| lpMaxMessageSize | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | Message အကြီးဆုံး အရွယ် (မလိုရင် NULL) |
| lpNextSize | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | နောက် message ရဲ့ အရွယ်။ မရှိရင် `MAILSLOT_NO_MESSAGE` |
| lpMessageCount | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | စောင့်နေတဲ့ message အရေအတွက် |
| lpReadTimeout | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | လက်ရှိ read timeout (ms) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Mailslot တန်ဖိုးများ

| Name | Hex | Meaning |
|---|---|---|
| `MAILSLOT_WAIT_FOREVER` | `0xFFFFFFFF (-1)` | Message လာတဲ့အထိ ထာဝရ စောင့် |
| `MAILSLOT_NO_MESSAGE` | `0xFFFFFFFF (-1)` | နောက် message မရှိဘူး (GetMailslotInfo မှာ) |
| `INVALID_HANDLE_VALUE` | `0xFFFFFFFF (-1)` | ဆောက်တာ ကျသွားတယ် |
| `GENERIC_WRITE` | `0x40000000` | ပို့သူက CreateFileW မှာ သုံးတဲ့ access |
| `FILE_SHARE_READ` | `0x00000001` | ပို့သူက မျှဝေဖွင့်ဖို့ |
| `OPEN_EXISTING` | `0x00000003 (3)` | ရှိပြီးသား mailslot ကို ဖွင့် |

နာမည်ပုံစံ: `\\.\mailslot\နာမည်` (local)၊ `\\*\mailslot\နာမည်` ဆို domain အတွင်း broadcast။

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Mailslot** | စာတိုပုံး လိုပဲ — ဆောက်သူက ဖတ်ပဲဖတ်တယ်၊ ပို့သူက နာမည်နဲ့ ဖွင့်ပြီး message တိုတွေ ပစ်ထည့်တယ်။ အဖြေပြန်ပို့တဲ့ လမ်းမရှိဘူး (one-way) |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — အဖြေ ရေးပေးဖို့။ မလိုရင် `NULL` |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
DWORD nextSize = 0, count = 0;
if (GetMailslotInfo(hSlot, NULL, &nextSize, &count, NULL) &&
    nextSize != MAILSLOT_NO_MESSAGE) {
    printf("%lu messages, next=%lu bytes\n", count, nextSize);
    /* အခု ReadFile ခေါ်လို့ရပြီ */
}
```
