---
name: DuplicateToken
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  ရှိပြီးသား token ကို ပွားပြီး impersonation token အသစ် တစ်ခုလုပ်တာ။
  ပွားတဲ့အခါ impersonation အဆင့် (ဘယ်လောက် ယုံကြည်ခွင့်ပေးမလဲ) ကို
  ရွေးပေးရတယ်။
why_use: >-
  Thread ကို တခြား user အဖြစ် ခဏ run စေချင်တဲ့အခါ (ImpersonateLoggedOnUser /
  SetThreadToken) သုံးဖို့ token ပွားယူတာ။ Primary token လိုချင်ရင်တော့
  DuplicateTokenEx သုံးရတယ် — ဒီ API က impersonation token ပဲ ထုတ်ပေးတယ်။
related: [DuplicateTokenEx, ImpersonateLoggedOnUser, OpenThreadToken]
pitfalls:
  - "ဒီ API က impersonation token ပဲ ထုတ်တယ်။ CreateProcessAsUserW အတွက် primary token လိုရင် DuplicateTokenEx သုံး။"
  - "မူလ token handle မှာ TOKEN_DUPLICATE access ပါရမယ်။"
  - "ပွားရလာတဲ့ token handle ကို သုံးပြီးရင် CloseHandle လုပ်ရတယ်။"
  - "SecurityIdentification အဆင့်နဲ့ ပွားထားတဲ့ token ကို impersonate လုပ်လို့ မရဘူး — ဘယ်သူလဲ သိရုံပဲ ရတယ်။"
keywords: [duplicate token, impersonation level, token ပွား, DuplicateToken]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DuplicateToken(
  HANDLE                       ExistingTokenHandle,
  SECURITY_IMPERSONATION_LEVEL ImpersonationLevel,
  PHANDLE                      DuplicateTokenHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ExistingTokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | ပွားမယ့် မူလ token ရဲ့ handle။ `TOKEN_DUPLICATE` access လိုတယ် |
| ImpersonationLevel | <span class="sal sal-in">[in]</span> | SECURITY_IMPERSONATION_LEVEL | ပွားလာမယ့် token ရဲ့ ယုံကြည်ခွင့် အဆင့် — အောက်က enum table ကြည့် |
| DuplicateTokenHandle | <span class="sal sal-out">[out]</span> | PHANDLE | [out] token အသစ်ရဲ့ handle ပြန်ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (`&hNew`) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### SECURITY_IMPERSONATION_LEVEL enum အကုန်

Impersonation ဆိုတာ တခြား user အဖြစ် ခဏ ဟန်ဆောင်ပြီး run တာ။ အဆင့်မြင့်လေ ဟန်ဆောင်သူက ပိုလုပ်ခွင့်ရလေ။

| တန်ဖိုးနာမည် | နံပါတ် | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `SecurityAnonymous` | 0 | ဘယ်သူလဲတောင် မသိရ။ အနိမ့်ဆုံး အဆင့် |
| `SecurityIdentification` | 1 | ဘယ်သူလဲ သိခွင့်ရတယ် (နာမည်/group စစ်လို့ရတယ်) ဒါပေမယ့် သူ့အဖြစ် run လို့ မရဘူး |
| `SecurityImpersonation` | 2 | ဒီစက်ပေါ်မှာပဲ သူ့အဖြစ် run လို့ရတယ်။ ပုံမှန် သုံးတဲ့အဆင့် |
| `SecurityDelegation` | 3 | တခြားစက် (network) အထိပါ သူ့အဖြစ် ဆက်သွားလို့ရတယ်။ အမြင့်ဆုံး၊ အန္တရာယ်အများဆုံး အဆင့် |

မူလ token ရဲ့ အဆင့်ထက် ပိုမြင့်အောင် ပွားလို့ မရဘူး — နိမ့်အောင်ပဲ လျှော့လို့ရတယ်။

### မူလ token မှာ လိုတဲ့ access

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_DUPLICATE` | `0x0002` | Token ကို ပွားယူခွင့် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ Token ကိုယ်တိုင်မဟုတ်။ ရတဲ့နေရာ: OpenProcessToken / OpenThreadToken / LogonUserW။ သုံးပြီးရင် CloseHandle။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PHANDLE` | Handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ။ `HANDLE hNew;` ကြေညာပြီး `&hNew` ပေးရတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **Impersonation token** | Thread က ခဏယူဝတ်တဲ့ တခြားသူရဲ့ အထောက်အထား။ Process ရဲ့ ကိုယ်ပိုင် primary token နဲ့ မတူဘူး |
| **Enum** | နာမည်ပေးထားတဲ့ နံပါတ်စာရင်း။ နံပါတ်အစား နာမည်နဲ့ ရေးလို့ရအောင် လုပ်ထားတာ |

## Return value

အောင်မြင်ရင် `TRUE` နဲ့ DuplicateTokenHandle မှာ token အသစ် ရတယ်။ ကျရင် `FALSE` — အများဆုံးက `TOKEN_DUPLICATE` access မပါတာ (`ERROR_ACCESS_DENIED` 5)။

## Example

```c
HANDLE hImp = NULL;
if (!DuplicateToken(hToken, SecurityImpersonation, &hImp)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
ImpersonateLoggedOnUser(hImp);
/* ... အဲဒီ user အဖြစ် အလုပ်လုပ် ... */
RevertToSelf();
CloseHandle(hImp);
```


## Malicious usage

**Attacker view** — Access Token Manipulation — Token Impersonation/Theft (T1134.001) ရဲ့ အဓိက API ဖြစ်တယ်။ သဘောတရားအရ တိုက်ခိုက်သူက admin/SYSTEM process တစ်ခုရဲ့ token ကို ဒီ API နဲ့ မိတ္တူကူးယူပြီး အဲဒီ user အဖြစ် ဟန်ဆောင်လုပ်ဆောင်နိုင်သွားတယ် — ဥပမာ SYSTEM အဖြစ် command run တာ၊ တခြား user ရဲ့ ဖိုင်တွေ ဝင်ကြည့်တာမျိုးပါ။ ဒါက privilege escalation ရဲ့ အသုံးအများဆုံး လမ်းကြောင်းတစ်ခုပါ။

**Defender view** — Security Event ID 4624 (Logon) မှာ Logon Type 9 (NewCredentials) / Type 2 နဲ့ ပုံမှန်မဟုတ်တဲ့ အကောင့်ပြောင်းမှုတွေ၊ 4672 (Special Logon) ကို ကြည့်ပါ။ Sysmon Event ID 10 (ProcessAccess) မှာ token ယူဖို့ တခြား process ကို ဖွင့်တဲ့ process တွေလည်း အရိပ်အယောင် ဖြစ်တယ်။

Defense — admin/SYSTEM token တွေကို ကာကွယ်ဖို့ LSA Protection ဖွင့်ပါ၊ admin အကောင့်နဲ့ နေ့စဉ် အလုပ်မလုပ်ပါနဲ့၊ SeImpersonatePrivilege ကို service အကောင့်တွေမှာပဲ ကန့်သတ်ထားပါ။
