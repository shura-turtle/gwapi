---
name: RevertToSelf
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Impersonation ကို ဖြုတ်ပြီး ကိုယ့် thread ကို process ရဲ့ မူလ user
  အဖြစ်ကို ပြန်ထားတာ။ ImpersonateLoggedOnUser ရဲ့ အတွဲဖက် — ဟန်ဆောင်တာ
  စရင် ဒါနဲ့ အဆုံးသတ်ရတယ်။
why_use: >-
  Client အဖြစ် အလုပ်လုပ်ပြီးရင် ကိုယ့် service အခွင့်နဲ့ ပြန်အလုပ်လုပ်ဖို့။
  မဖြုတ်မိရင် နောက်လာမယ့် အလုပ်တွေပါ client အခွင့်နဲ့ မှား run မယ်။
related: [ImpersonateLoggedOnUser, OpenThreadToken]
pitfalls:
  - "Impersonate မလုပ်ထားဘဲ ခေါ်ရင်လည်း TRUE ပဲ ပြန်တယ် — error မကျဘူး။ ဒါကြောင့် cleanup နေရာမှာ စိတ်ချလက်ချ ခေါ်လို့ရတယ်။"
  - "Thread pool သုံးရင် အထူးသတိထားရတယ် — thread ကို pool ထဲ ပြန်မထည့်ခင် RevertToSelf မလုပ်မိရင် နောက် task က တခြား user အဖြစ် run သွားမယ်။"
keywords: [revert, impersonation, RevertToSelf]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL RevertToSelf(void);
```

## Parameter များ

Parameter မရှိဘူး။ လက်ရှိ thread ရဲ့ impersonation token ကို ဖြုတ်ပစ်တယ်။

## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TRUE` | `0x1` | အောင်မြင်တယ် — ကိုယ့် token ပြန်သုံးပြီ |
| `FALSE` | `0x0` | ကျတယ် |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Token** | user တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ။ ဘယ်သူအနေနဲ့ run နေလဲ ဆိုတာ ဒါက ဆုံးဖြတ်တယ် |

## Return value

အောင်မြင်ရင် `TRUE`။ ပုံမှန်အားဖြင့် မကျသလောက်ပဲ။ Impersonate မလုပ်ထားရင်လည်း `TRUE` ပဲ။

## Example

```c
ImpersonateLoggedOnUser(hToken);
/* ... client အဖြစ် အလုပ် ... */
RevertToSelf();  /* ကိုယ့်အဖြစ်ကို ပြန် */
```
