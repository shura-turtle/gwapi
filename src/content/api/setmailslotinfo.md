---
name: SetMailslotInfo
dll: kernel32.dll
header: winbase.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Mailslot ရဲ့ read timeout ကို ပြောင်းပေးတာ — ReadFile က message ကို ဘယ်လောက်ကြာကြာ စောင့်မလဲ ဆိုတာ။
why_use: >-
  ဆောက်တုန်းက သတ်မှတ်ထားတဲ့ timeout ကို နောက်မှ ပြောင်းချင်ရင် — ဥပမာ ထာဝရစောင့်ရာကနေ မစောင့်တဲ့ ပုံစံ (polling) ပြောင်းဖို့။
related: [CreateMailslotW, GetMailslotInfo, ReadFile]
pitfalls:
  - "Timeout 0 ပေးရင် ReadFile က message မရှိရင် ချက်ချင်း ပြန်တယ် (ERROR_SEM_TIMEOUT 121 လာနိုင်တယ်)။ CPU စားတဲ့ loop မဖြစ်အောင် Sleep နဲ့ တွဲသုံး။"
  - "MAILSLOT_WAIT_FOREVER (-1) ဆိုရင် message လာမှ ပြန်တယ် — thread ပိတ်မိနေနိုင်တယ်။"
keywords: [mailslot timeout, စောင့်ချိန်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL SetMailslotInfo(
  HANDLE hMailslot,
  DWORD  lReadTimeout
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hMailslot | <span class="sal sal-in">[in]</span> | HANDLE | Mailslot handle |
| lReadTimeout | <span class="sal sal-in">[in]</span> | DWORD | စောင့်မယ့် အချိန် (ms)။ 0 = မစောင့်၊ `MAILSLOT_WAIT_FOREVER` = ထာဝရ |

## Values

**[Mailslot Values →](/gwapi/api/setmailslotinfo/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Mailslot** | စာတိုပုံး လိုပဲ — ဆောက်သူက ဖတ်ပဲဖတ်တယ်၊ ပို့သူက နာမည်နဲ့ ဖွင့်ပြီး message တိုတွေ ပစ်ထည့်တယ်။ အဖြေပြန်ပို့တဲ့ လမ်းမရှိဘူး (one-way) |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အမျိုးအစားမတူရင် နံပါတ်တူနေလည်း ရောသုံးမရ။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |
| `BOOL` | `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး။ ကျရင် `GetLastError()` နဲ့ အကြောင်းရင်း စစ် |

## Return value

အောင်မြင်ရင် `TRUE`။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
/* 1 စက္ကန့်ပဲ စောင့် */
SetMailslotInfo(hSlot, 1000);
char buf[512]; DWORD got = 0;
if (!ReadFile(hSlot, buf, sizeof(buf), &got, NULL))
    printf("no message: %lu\n", GetLastError());
```
