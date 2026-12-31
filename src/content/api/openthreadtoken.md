---
name: OpenThreadToken
dll: advapi32.dll
header: processthreadsapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Thread တစ်ခုရဲ့ <b>impersonation token</b> ကို ဖွင့်ယူတာ။ ပုံမှန် thread က
  process ရဲ့ token ကိုပဲ သုံးတယ်။ ဒါပေမဲ့ thread က တခြား user အဖြစ်
  ဟန်ဆောင်ထားရင် (impersonate လုပ်ထားရင်) သူ့မှာ သီးခြား token တစ်ခု ရှိတယ် —
  အဲဒါကို ယူတဲ့ API။
why_use: >-
  Server program တွေက client အဖြစ် impersonate လုပ်ပြီး အလုပ်လုပ်တယ်။
  အဲဒီ thread က အခုဘယ်သူအဖြစ် run နေလဲ စစ်ချင်ရင် ဒီ API သုံးရတယ်။
related: [OpenProcessToken, ImpersonateLoggedOnUser, RevertToSelf, GetTokenInformation]
pitfalls:
  - "Thread က impersonate မလုပ်ထားရင် ERROR_NO_TOKEN (1008) ကျတယ်။ ဒါက error အစစ်မဟုတ်ဘူး — 'သီးခြား token မရှိဘူး၊ process token ပဲသုံးနေ' လို့ အဓိပ္ပာယ်ရတာ။"
  - "OpenAsSelf ကို နားမလည်ဘဲ FALSE ထားရင် impersonate လုပ်ထားတဲ့ အခွင့်နဲ့ ဖွင့်တာမို့ ကျတတ်တယ်။"
keywords: [thread token, impersonation token, ERROR_NO_TOKEN, OpenThreadToken]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL OpenThreadToken(
  HANDLE  ThreadHandle,
  DWORD   DesiredAccess,
  BOOL    OpenAsSelf,
  PHANDLE TokenHandle
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| ThreadHandle | <span class="sal sal-in">[in]</span> | HANDLE | Token ယူချင်တဲ့ thread ရဲ့ handle။ ကိုယ့် thread ဆိုရင် `GetCurrentThread()` |
| DesiredAccess | <span class="sal sal-in">[in]</span> | DWORD | `TOKEN_QUERY` စတဲ့ token access rights။ OpenProcessToken နဲ့ အတူတူပဲ |
| OpenAsSelf | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = process ရဲ့ အခွင့်နဲ့ ဖွင့်၊ `FALSE` = thread impersonate လုပ်ထားတဲ့ user ရဲ့ အခွင့်နဲ့ ဖွင့်။ ပုံမှန် `TRUE` ထားတာ ပိုစိတ်ချရတယ် |
| TokenHandle | <span class="sal sal-out">[out]</span> | PHANDLE | token ရဲ့ handle ပြန်ရမယ့် variable ရဲ့ address |

## Values

**[DesiredAccess (TOKEN_*) Values →](/gwapi/api/openthreadtoken/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`ThreadHandle`** — thread ရဲ့ handle။ ရတဲ့နေရာ: CreateThread / OpenThread (NT ဆို NtOpenThread)။ လိုတဲ့အခွင့်: တောင်းထားတဲ့ THREAD_* access အတွင်းပဲ။
- **`TokenHandle`** — token ရဲ့ handle။ ရတဲ့နေရာ: OpenProcessToken / LogonUserW။ လိုတဲ့အခွင့်: TOKEN_QUERY / TOKEN_DUPLICATE စတဲ့ တောင်းထားတဲ့ access အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `PHANDLE` | Handle handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| **Access rights** | လက်မှတ် (handle) ယူတဲ့အချိန်မှာ တောင်းတဲ့ လုပ်ခွင့်တွေ။ တောင်းထားတာထက် ပိုလုပ်လို့ မရဘူး။ လိုတာပဲ တောင်းရင် အောင်မြင်ဖို့ ပိုများတယ် |
| **Token** | user တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ။ ဘယ်သူအနေနဲ့ run နေလဲ ဆိုတာ ဒါက ဆုံးဖြတ်တယ် |

## Return value

အောင်မြင်ရင် `TRUE`, ကျရင် `FALSE`။ အရေးကြီးဆုံး error က `ERROR_NO_TOKEN` (1008) — thread မှာ impersonation token မရှိဘူး။ အဲဒီအခါ process token ကို `OpenProcessToken` နဲ့ ယူသုံးရတယ်။

## Example

```c
HANDLE hToken;
if (!OpenThreadToken(GetCurrentThread(), TOKEN_QUERY, TRUE, &hToken)) {
    if (GetLastError() == ERROR_NO_TOKEN) {
        /* impersonate မလုပ်ထား — process token သုံး */
        OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY, &hToken);
    } else {
        printf("fail: %lu\n", GetLastError());
        return 1;
    }
}
CloseHandle(hToken);
```
