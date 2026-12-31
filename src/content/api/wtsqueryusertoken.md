---
name: WTSQueryUserToken
dll: wtsapi32.dll
header: wtsapi32.h
category: security-token
status: documented
min_windows: Windows Vista+
summary: >-
  Session တစ်ခုမှာ logon လုပ်ထားတဲ့ user ရဲ့ primary token ကို ယူတာ။
  Session ဆိုတာ user တစ်ယောက် logon လုပ်ထားတဲ့ အခန်းတစ်ခန်း လိုမျိုး —
  service တွေက session 0 မှာ run ပြီး user က session 1, 2 စသဖြင့်
  သီးခြား ရှိတယ်။
why_use: >-
  SYSTEM service က logon လုပ်ထားတဲ့ user ရဲ့ desktop ပေါ်မှာ program
  ဖွင့်ပေးချင်ရင် အရင် ဒီ API နဲ့ user token ယူ, ပြီးမှ
  CreateProcessAsUserW နဲ့ အဲဒီ user အဖြစ် စရတယ်။ ဒါက service ကနေ
  user session ထဲ program ထည့်တဲ့ စံနည်းလမ်း ပဲ။
related: [CreateProcessAsUserW, LoadUserProfileW, DuplicateTokenEx]
pitfalls:
  - "ခေါ်တဲ့သူက LocalSystem အနေနဲ့ run နေရပြီး SeTcbPrivilege ရှိရမယ်။ Admin အနေနဲ့ run ရုံနဲ့ မရဘူး — ERROR_PRIVILEGE_NOT_HELD (1314) / ERROR_ACCESS_DENIED (5) ကျတယ်။"
  - "Session 0 က service တွေရဲ့ session — user logon မရှိတဲ့အတွက် token မရဘူး။ WTSGetActiveConsoleSessionId ဒါမှမဟုတ် WTSEnumerateSessionsW နဲ့ တကယ် user ရှိတဲ့ session ID အရင် ရှာပါ။"
  - "ပြန်ရတဲ့ token က primary token — CreateProcessAsUserW မှာ တိုက်ရိုက် သုံးလို့ရတယ်။ Impersonate လုပ်ချင်ရင် DuplicateTokenEx နဲ့ impersonation token အရင် ပွားရတယ်။"
  - "Token ကို သုံးပြီးရင် CloseHandle လုပ်ပါ။ Token leak ဖြစ်ရင် လုံခြုံရေး ပြဿနာ — တခြား process ကို မပေးနဲ့။"
  - "Admin user ဆိုရင်တောင် ပြန်ရတဲ့ token က UAC filtered (အခွင့်လျှော့ထားတဲ့) token ဖြစ်နိုင်တယ်။"
keywords: [WTSQueryUserToken, session token, LocalSystem, SeTcbPrivilege, service user session, session 0, token ယူ]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL WTSQueryUserToken(
  ULONG   SessionId,
  PHANDLE phToken
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| SessionId | <span class="sal sal-in">[in]</span> | ULONG | Token ယူချင်တဲ့ session ရဲ့ နံပါတ်။ ရှာတဲ့နည်း: `WTSGetActiveConsoleSessionId()` (လက်ရှိ console user) ဒါမှမဟုတ် `WTSEnumerateSessionsW` (session အကုန် စာရင်း) |
| phToken | <span class="sal sal-out">[out]</span> | PHANDLE | Token handle ပြန်ရေးပေးမယ့် HANDLE variable ရဲ့ လိပ်စာ။ အောင်မြင်ရင် primary token ရတယ် |

## Values

**[Session အထူးတန်ဖိုးများ, လိုတဲ့ privilege နဲ့ ကျတတ်တဲ့ error များ, ပြန်ရတဲ့ token မှာ ပါတဲ့ access Values →](/gwapi/api/wtsqueryusertoken/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`*phToken`** — ပြန်ရတဲ့ token ရဲ့ handle။ အမျိုးအစား: primary token handle။ ရတဲ့နေရာ: ဒီ API ကိုယ်တိုင်။ သုံးပြီးရင် `CloseHandle` နဲ့ ပိတ်ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — token လက်မှတ်ကို ဖိုင်/process နေရာမှာ ပေးရင် error ကျတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `ULONG` | 32-bit အပေါင်းကိန်း (DWORD နဲ့ အရွယ် တူတယ်) |
| `PHANDLE` | HANDLE variable ရဲ့ လိပ်စာ။ API က အဲဒီနေရာမှာ handle ပြန်ရေးပေးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **Session** | Logon တစ်ခုစာ သီးခြား အခန်း။ Service တွေက session 0, user တွေက session 1 ကနေ စတယ် |
| **LocalSystem** | Windows service တွေ run တဲ့ အမြင့်ဆုံး အခွင့်ရှိတဲ့ စက်အကောင့် (SYSTEM) |
| **Primary token** | Process တစ်ခုလုံး run တဲ့ user ကို သတ်မှတ်တဲ့ token။ Impersonation token က thread တစ်ခုစာပဲ |
| **Privilege** | Token ထဲက အထူးအခွင့် တစ်ခု (ဥပမာ SeTcbPrivilege)။ Access rights နဲ့ မတူဘူး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE`, `*phToken` ထဲမှာ user ရဲ့ primary token handle ရတယ်။ ကျရင် `FALSE` — LocalSystem မဟုတ်ရင် `ERROR_PRIVILEGE_NOT_HELD` (1314), session မှာ user မရှိရင် `ERROR_NO_TOKEN` (1008)။

## Example

```c
#include <windows.h>
#include <wtsapi32.h>
#include <stdio.h>
#pragma comment(lib, "wtsapi32.lib")

/* LocalSystem service အတွင်းက ခေါ်ရမယ် */
DWORD sessionId = WTSGetActiveConsoleSessionId();
HANDLE hToken = NULL;
if (!WTSQueryUserToken(sessionId, &hToken)) {
    printf("fail: %lu\n", GetLastError());  /* 1314 ဆိုရင် SYSTEM မဟုတ်ဘူး */
    return 1;
}
/* ... CreateProcessAsUserW(hToken, ...) နဲ့ user desktop မှာ program စ ... */
CloseHandle(hToken);
```


## Malicious usage

**Attacker view** — Token Theft (T1134.001) ရဲ့ လမ်းကြောင်းတစ်ခုဖြစ်တယ်။ သဘောတရားအရ SYSTEM အဆင့်ရှိတဲ့ တိုက်ခိုက်သူက ဒီ API နဲ့ logon ဝင်ထားတဲ့ user ရဲ့ token ကို တိုက်ရိုက်ယူပြီး အဲဒီ user အဖြစ် process ဖွင့်နိုင်တယ် — ဥပမာ SYSTEM service ကနေ user ရဲ့ desktop ပေါ်မှာ program ပြတာ၊ user ရဲ့ credential တွေကို ဝင်ယူတာမျိုးပါ။ Session hijacking ပုံစံ တိုက်ခိုက်မှုတွေမှာ တွေ့ရတယ်။

**Defender view** — Security 4624/4672 နဲ့ Sysmon 1 (ProcessCreate) မှာ SYSTEM parent ကနေ user အဖြစ် process ထွက်လာတာကို ကြည့်ပါ။ ဒီ API က SYSTEM ပဲ ခေါ်နိုင်တာမို့ ခေါ်တဲ့ process ကိုယ်တိုင်က အဆင့်မြင့်နေပြီ ဆိုတာ သတိပြုပါ။

Defense — SYSTEM/admin အဆင့် မရအောင် ကာကွယ်တာက အဓိကပါ — patch တင်ထားပါ၊ admin အကောင့် ကန့်သတ်ပါ၊ service တွေကို အခွင့်အရေးအနည်းဆုံးနဲ့ run ပါ။
