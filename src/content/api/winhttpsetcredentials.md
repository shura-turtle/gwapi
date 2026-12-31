---
name: WinHttpSetCredentials
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Server ဒါမှမဟုတ် proxy authentication အတွက် username/password ပေးတာ။
why_use: >-
  401 (server) / 407 (proxy) challenge ရပြီးနောက် credential ထည့်ပြီး request ပြန်ပို့ဖို့။
related: [WinHttpQueryHeaders, WinHttpSendRequest]
pitfalls:
  - "Basic auth ဆိုရင် password က base64 ပဲ — HTTPS မဟုတ်ရင် လမ်းမှာ ဖတ်လို့ရတယ်။"
  - "Scheme ကို server က လက်ခံတာနဲ့ ကိုက်အောင် ရွေး — မကိုက်ရင် auth ထပ်ကျတယ်။"
keywords: [winhttp, auth, password, "401", "407"]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpSetCredentials(
  HINTERNET hRequest,
  DWORD     AuthTargets,
  DWORD     AuthScheme,
  LPCWSTR   pwszUserName,
  LPCWSTR   pwszPassword,
  LPVOID    pAuthParams
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle |
| AuthTargets | <span class="sal sal-in">[in]</span> | DWORD | ဘယ်သူ့အတွက်လဲ — `WINHTTP_AUTH_TARGET_SERVER` ဒါမှမဟုတ် `WINHTTP_AUTH_TARGET_PROXY` |
| AuthScheme | <span class="sal sal-in">[in]</span> | DWORD | Auth scheme — `WINHTTP_AUTH_SCHEME_BASIC` / `NTLM` / `DIGEST` / `NEGOTIATE` စသည်။ Values page ကြည့် |
| pwszUserName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Username စာသား။ Optional — default credential သုံးချင်ရင် NULL |
| pwszPassword | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Password စာသား။ Optional — NULL ဆိုရင် default / password မရှိ |
| pAuthParams | <span class="sal sal-reserved">[reserved]</span> | LPVOID | အမြဲ NULL (reserved) |

## Values

**[AuthTargets, AuthScheme Values →](/gwapi/api/winhttpsetcredentials/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WinHttpSetCredentials(req, WINHTTP_AUTH_TARGET_SERVER,
    WINHTTP_AUTH_SCHEME_BASIC, L"user", L"pass", NULL);
```

## Malicious usage

**Attacker view** — **Technique — Valid Accounts / credential use (MITRE ATT&CK T1078)။** ခိုးထားတဲ့ credential ကို ဒီ function နဲ့ ထည့်ပြီး internal server / proxy ကို ဝင်တာ ဖြစ်နိုင်တယ်။ NTLM/Negotiate ဆိုရင် hash relay နဲ့လည်း ဆက်စပ်တယ်။

**Defender view** — ပုံမှန်မဟုတ်တဲ့ process ကနေ auth challenge အများကြီး fail ဖြစ်တာ၊ မသိတဲ့ server ကို NTLM auth ပို့တာ။

Defense — Basic auth ပိတ်ပြီး MFA/SSO သုံး၊ outbound NTLM ကို ကန့်သတ်ပါ။
