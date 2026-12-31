---
name: CreateMailslotW
dll: kernel32.dll
header: winbase.h
category: pipe-ipc
status: documented
min_windows: Windows XP+
summary: >-
  Mailslot တစ်ခု ဆောက်ပေးတာ — စာတိုပုံး လိုပဲ၊ ဆောက်သူက ဖတ်ပဲဖတ်တယ်၊ တခြား program တွေက နာမည်နဲ့ message တိုတွေ ပစ်ထည့်ကြတယ်။
why_use: >-
  တစ်ဖက်သတ် ကြေညာချက်/အချက်ပြမှုတွေ အတွက် ရိုးရှင်းတဲ့ IPC နည်းပဲ။ အဖြေပြန်စရာ မလိုတဲ့ နေရာမှာ pipe ထက် လွယ်တယ်။ ဒါပေမယ့် ခေတ်သစ် code မှာ သုံးတာ နည်းလာပြီ။
related: [GetMailslotInfo, SetMailslotInfo, CreateNamedPipeW, ReadFile, CreateFileW]
pitfalls:
  - "ပို့သူက CreateFileW နဲ့ mailslot နာမည်ကို GENERIC_WRITE နဲ့ ဖွင့်ပြီး WriteFile နဲ့ ပို့တယ်။ ဆောက်သူက ReadFile နဲ့ ဖတ်တယ်။"
  - "Message တစ်ခု 424 byte ထက် ကြီးရင် broadcast (\\*\\...) နဲ့ ပို့လို့မရဘူး။ Local ဆိုရင်လည်း nMaxMessageSize ကန့်သတ်ချက် ရှိတယ်။"
  - "အာမခံချက် မရှိဘူး — message ပျောက်သွားနိုင်တယ်၊ ရောက်ကြောင်း အတည်ပြုချက် မရဘူး။ အရေးကြီးတဲ့ data အတွက် မသုံးနဲ့။"
  - "နာမည်တူ mailslot ရှိပြီးသားဆို ကျတယ် (ERROR_ALREADY_EXISTS 183 လာနိုင်တယ်)။"
keywords: [mailslot, CreateMailslotA, IPC, စာတိုပုံး, broadcast]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE CreateMailslotW(
  LPCWSTR               lpName,
  DWORD                 nMaxMessageSize,
  DWORD                 lReadTimeout,
  LPSECURITY_ATTRIBUTES lpSecurityAttributes
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpName | <span class="sal sal-in">[in]</span> | LPCWSTR | Mailslot နာမည်။ ပုံစံ `\\.\mailslot\နာမည်` |
| nMaxMessageSize | <span class="sal sal-in">[in]</span> | DWORD | Message တစ်ခု အကြီးဆုံး အရွယ် (byte)။ 0 = ကန့်သတ်မထား |
| lReadTimeout | <span class="sal sal-in">[in]</span> | DWORD | ReadFile စောင့်မယ့် အချိန် (ms)။ `MAILSLOT_WAIT_FOREVER` = ထာဝရ၊ 0 = မစောင့် |
| lpSecurityAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | ပုံမှန် `NULL` |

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
| `LPCWSTR` | Unicode စာသားရဲ့ လိပ်စာ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 – 4,294,967,295)။ Flag၊ အရွယ်အစား၊ error code တွေမှာ သုံးတယ် |

## Return value

အောင်မြင်ရင် mailslot handle ပြန်ရတယ်။ ကျရင် `INVALID_HANDLE_VALUE` + `GetLastError()`။ သုံးပြီးရင် `CloseHandle` နဲ့ ပိတ်။

## Example

```c
HANDLE hSlot = CreateMailslotW(L"\\.\\mailslot\\myslot",
                               0, MAILSLOT_WAIT_FOREVER, NULL);
if (hSlot == INVALID_HANDLE_VALUE) {
    printf("fail: %lu\n", GetLastError()); return 1;
}
char buf[512]; DWORD got = 0;
ReadFile(hSlot, buf, sizeof(buf), &got, NULL); /* message စောင့်ဖတ် */
```
