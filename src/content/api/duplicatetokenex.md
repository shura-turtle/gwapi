---
name: DuplicateTokenEx
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Token တစ်ခုကို မိတ္တူကူးပြီး အမျိုးအစားပါ ပြောင်းလို့ရတာ။ Token မှာ
  အမျိုးအစား နှစ်မျိုးရှိတယ် — <b>primary token</b> (process စဖို့) နဲ့
  <b>impersonation token</b> (thread ဟန်ဆောင်ဖို့)။ တစ်ခုကနေ တစ်ခုကို
  ပြောင်းချင်ရင် ဒီ API သုံးရတယ်။
why_use: >-
  အသုံးအများဆုံးက impersonation token ကနေ primary token ပြောင်းပြီး
  CreateProcessAsUserW နဲ့ အဲဒီ user အဖြစ် process စတာ။ ဒါမှမဟုတ်
  token ရဲ့ privilege တွေ မထိခိုက်အောင် မိတ္တူကူးပြီး ပြင်တာ။
related: [CreateProcessAsUserW, ImpersonateLoggedOnUser, OpenProcessToken]
pitfalls:
  - "Impersonation level ကို SecurityImpersonation ထက် နိမ့်ထားရင် (Identification/Anonymous) process စလို့မရ, file access လည်း မရဘူး။ ပုံမှန် SecurityImpersonation သုံးတယ်။"
  - "မူလ token မှာ TOKEN_DUPLICATE access ရှိရမယ်။ မရှိရင် ERROR_ACCESS_DENIED ကျတယ်။"
keywords: [duplicate token, primary token, impersonation token, DuplicateTokenEx]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL DuplicateTokenEx(
  HANDLE                       hExistingToken,
  DWORD                        dwDesiredAccess,
  LPSECURITY_ATTRIBUTES        lpTokenAttributes,
  SECURITY_IMPERSONATION_LEVEL ImpersonationLevel,
  TOKEN_TYPE                   TokenType,
  PHANDLE                      phNewToken
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hExistingToken | <span class="sal sal-in">[in]</span> | HANDLE | မိတ္တူကူးချင်တဲ့ မူလ token (`TOKEN_DUPLICATE` access လို) |
| dwDesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | Token အသစ်အတွက် access rights။ 0 ထားရင် မူလ token ရဲ့ access အတိုင်းရတယ် |
| lpTokenAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPSECURITY_ATTRIBUTES | Security descriptor / inherit လုပ်မလား။ ပုံမှန် `NULL` |
| ImpersonationLevel | <span class="sal sal-in">[in]</span> | SECURITY_IMPERSONATION_LEVEL | ဘယ်လောက် ဟန်ဆောင်ခွင့်ပေးမလဲ။ ပုံမှန် `SecurityImpersonation` |
| TokenType | <span class="sal sal-in">[in]</span> | TOKEN_TYPE | `TokenPrimary` (process စဖို့) ဒါမှမဟုတ် `TokenImpersonation` (thread ဟန်ဆောင်ဖို့) |
| phNewToken | <span class="sal sal-out">[out]</span> | PHANDLE | Token အသစ် handle ပြန်ရမယ့် variable |

## Values

**[TokenType / ImpersonationLevel, dwDesiredAccess (TOKEN_*) Values →](/gwapi/api/duplicatetokenex/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hExistingToken`** — token ရဲ့ handle။ ရတဲ့နေရာ: OpenProcessToken / LogonUserW။ လိုတဲ့အခွင့်: `TOKEN_DUPLICATE` ပါရမယ်။
- **`phNewToken`** — token ရဲ့ handle။ ရတဲ့နေရာ: OpenProcessToken / LogonUserW။ လိုတဲ့အခွင့်: TOKEN_QUERY / TOKEN_DUPLICATE စတဲ့ တောင်းထားတဲ့ access အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPSECURITY_ATTRIBUTES` | Security သတ်မှတ်ချက်နဲ့ handle ကို child process ဆက်ပေးမလား ဆိုတာ စုထားတဲ့ struct ရဲ့ လိပ်စာ။ ပုံမှန်ဆို `NULL` ပေးရုံနဲ့ ရတယ် |
| `PHANDLE` | Handle handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **Token** | user တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ။ ဘယ်သူအနေနဲ့ run နေလဲ ဆိုတာ ဒါက ဆုံးဖြတ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`, ကျရင် `FALSE`။ Access မလုံလောက်ရင် `ERROR_ACCESS_DENIED` (5)။

## Example

```c
HANDLE hPrimary;
if (!DuplicateTokenEx(hImpersonationToken, TOKEN_ALL_ACCESS, NULL,
                      SecurityImpersonation, TokenPrimary, &hPrimary)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* hPrimary နဲ့ CreateProcessAsUserW ခေါ်လို့ရပြီ */
CloseHandle(hPrimary);
```


## Malicious usage

**Attacker view** — DuplicateToken ရဲ့ ပိုစုံတဲ့ ဗားရှင်းဖြစ်ပြီး Token Impersonation/Theft (T1134.001) နဲ့ Token နဲ့ process အသစ်ဖွင့်တဲ့ (T1134.002 Create Process with Token) နည်းလမ်းတွေမှာ သုံးတယ်။ သဘောတရားအရ တိုက်ခိုက်သူက ခိုးယူထားတဲ့ token ကို primary token အဖြစ် ပြောင်းကူးပြီး အဲဒီ user အဆင့်နဲ့ process အသစ် ဖွင့်နိုင်သွားတယ် — SYSTEM အဖြစ် shell ရသွားတာမျိုး ဖြစ်တယ်။

**Defender view** — Security 4624 (Logon Type 9/2), 4672 (Special Logon), 4688 (Process Creation — parent process နဲ့ user မကိုက်တာကို ကြည့်ပါ) တို့ကို စစ်ပါ။ Sysmon Event ID 1 (ProcessCreate) မှာ User field က parent နဲ့ မတူတဲ့ process တွေ သံသယဖြစ်ဖွယ်ပါ။

Defense — SeImpersonatePrivilege / SeAssignPrimaryTokenPrivilege ကို လိုအပ်တဲ့ service အကောင့်တွေမှာပဲ ထားပါ၊ admin အကောင့် အသုံးပြုမှုကို ကန့်သတ်ပြီး LSA Protection ဖွင့်ထားပါ။
