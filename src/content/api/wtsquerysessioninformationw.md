---
name: WTSQuerySessionInformationW
dll: wtsapi32.dll
header: wtsapi32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Session တစ်ခုအကြောင်း အချက်တစ်ခု — user နာမည်၊ domain၊ client နာမည်၊
  အခြေအနေ စသဖြင့် — ကို မေးတာ။ ဘာလိုချင်လဲ ဆိုတာကို WTSInfoClass နဲ့
  ရွေးရတယ်။
why_use: >-
  Session ID ပဲ သိပြီး အဲဒီ session မှာ ဘယ် user ရှိလဲ သိချင်ရင်
  WTSUserName နဲ့ မေးတယ်။ Service တွေက logon ဝင်ထားသူကို စစ်တဲ့နေရာမှာ
  အသုံးများတယ်။
related: [WTSEnumerateSessionsW, WTSQueryUserToken, WTSGetActiveConsoleSessionId]
pitfalls:
  - "ရလာတဲ့ buffer ကို WTSFreeMemory နဲ့ လွှတ်ရတယ်။"
  - "အဖြေ type က class ပေါ် မူတည်တယ် — တချို့က စာသား၊ တချို့က DWORD၊ တချို့က structure။ Class မှားရင် အဖြေကို မှားဖတ်မိတယ်။"
  - "SessionId ကို WTS_CURRENT_SESSION (-1) ပေးရင် ကိုယ့် session။ hServer ကို NULL ပေးရင် ဒီစက်။"
  - "User မရှိတဲ့ session (ဥပမာ session 0) မှာ WTSUserName က စာသားအလွတ် ပြန်တယ် — error မဟုတ်ဘူး။"
keywords: [session user နာမည်, WTSUserName, WTS_INFO_CLASS, logon user စစ်]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WTSQuerySessionInformationW(
  HANDLE         hServer,
  DWORD          SessionId,
  WTS_INFO_CLASS WTSInfoClass,
  LPWSTR         *ppBuffer,
  DWORD          *pBytesReturned
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hServer | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Server handle။ ဒီစက်ဆို `NULL` |
| SessionId | <span class="sal sal-in">[in]</span> | DWORD | မေးချင်တဲ့ session နံပါတ်။ ကိုယ့် session ဆို `WTS_CURRENT_SESSION` (-1) |
| WTSInfoClass | <span class="sal sal-in">[in]</span> | WTS_INFO_CLASS | ဘာအချက်လိုချင်လဲ ရွေးတဲ့ တန်ဖိုး — အောက်က Values မှာ အကုန်ရှိတယ် |
| ppBuffer | <span class="sal sal-out">[out]</span> | LPWSTR* | အဖြေ buffer ရဲ့ လိပ်စာ ပြန်ရေးပေးမယ့်နေရာ။ `WTSFreeMemory` နဲ့ လွှတ် |
| pBytesReturned | <span class="sal sal-out">[out]</span> | DWORD* | အဖြေ အရွယ်အစား (byte) ပြန်ရေးပေးမယ့်နေရာ |

## Values

**[WTSInfoClass (WTS_INFO_CLASS) တန်ဖိုးအကုန် Values →](/gwapi/api/wtsquerysessioninformationw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hServer`** — Remote Desktop server ရဲ့ handle။ ဒီစက်ဆို `NULL` ပေးရုံပဲ။ တခြားစက်ဆို `WTSOpenServerW` ကရပြီး `WTSCloseServer` နဲ့ ပိတ်ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — handle အမျိုးအစား မတူရင် နံပါတ်တူနေရင်တောင် error ကျတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ် |
| **Session** | Logon တစ်ခုစာ သီးခြား အခန်း။ Service တွေက session 0၊ user တွေက session 1 ကနေ စတယ် |
| `LPWSTR*` | Unicode စာသား buffer ရဲ့ လိပ်စာကို ပြန်ရေးပေးမယ့် လိပ်စာ — လိပ်စာရဲ့ လိပ်စာ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ `*ppBuffer` မှာ အဖြေ၊ `*pBytesReturned` မှာ byte အရွယ် ရတယ်။ ကျရင် `FALSE` + `GetLastError()`။ Buffer ကို `WTSFreeMemory` နဲ့ လွှတ်ပါ။

## Example

```c
#include <windows.h>
#include <wtsapi32.h>
#include <stdio.h>
#pragma comment(lib, "wtsapi32.lib")

LPWSTR user = NULL;
DWORD bytes = 0;
if (WTSQuerySessionInformationW(NULL, WTS_CURRENT_SESSION,
        WTSUserName, &user, &bytes)) {
    wprintf(L"user: %s\n", user);
    WTSFreeMemory(user);
}
```

## Malicious usage

**Attacker view** — **Technique — System Owner/User Discovery (T1033)။** Session တစ်ခုချင်းစီရဲ့ user/domain/client အချက်တွေကို စုပြီး ဘယ်သူ logon ဝင်ထားလဲ၊ ဘယ်စက်က RDP ချိတ်ထားလဲ သိအောင် လုပ်တဲ့ discovery အဆင့်မှာ တွေ့ရတယ်။

**Defender view** — သီးသန့် event log မရှိဘူး။ EDR telemetry မှာ session enumeration နဲ့ တွဲပြီး ကြည့်ပါ။

Defense — Discovery chain ကို EDR မှာ စောင့်ကြည့်ပြီး မလိုတဲ့ remote session access ကို ကန့်သတ်ထားပါ။
