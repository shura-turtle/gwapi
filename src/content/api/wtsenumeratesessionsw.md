---
name: WTSEnumerateSessionsW
dll: wtsapi32.dll
header: wtsapi32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  စက်ပေါ်က session အားလုံးရဲ့ စာရင်း — session ID၊ WinStation နာမည်၊
  အခြေအနေ — ကို ပေးတာ။ Session ဆိုတာ user တစ်ယောက် logon လုပ်ထားတဲ့
  အခန်းတစ်ခန်းလိုပဲ — service တွေက session 0 မှာ run ပြီး user တွေက
  session 1, 2 စသဖြင့် သီးခြား ရှိတယ်။
why_use: >-
  SYSTEM service က user desktop ပေါ် program ဖွင့်ပေးချင်ရင် အရင် ဘယ်
  session မှာ user တကယ် ရှိလဲ ရှာရတယ်။ ဒီ API က အဲဒီ စာရင်းကို ပေးတယ်၊
  ပြီးမှ WTSQueryUserToken နဲ့ token ယူတယ်။
related: [WTSQuerySessionInformationW, WTSQueryUserToken, WTSGetActiveConsoleSessionId, WTSSendMessageW]
pitfalls:
  - "Reserved ကို 0၊ Version ကို 1 ပေးရတယ်။ တခြားတန်ဖိုး ပေးရင် ကျတယ်။"
  - "ရလာတဲ့ array ကို WTSFreeMemory နဲ့ ပြန်လွှတ်ရတယ် — free() / HeapFree မသုံးနဲ့။"
  - "hServer ကို NULL (WTS_CURRENT_SERVER_HANDLE) ပေးရင် ဒီစက်ပဲ။ တခြားစက်ဆို WTSOpenServerW ကရတဲ့ handle ပေး။"
  - "Session 0 က service တွေရဲ့ session — user မရှိဘူး။ WTSActive ဖြစ်ပြီး ID က 0 မဟုတ်တဲ့ session ကို ရှာပါ။"
keywords: [session စာရင်း, WTSEnumerateSessions, logon session, RDP session]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WTSEnumerateSessionsW(
  HANDLE             hServer,
  DWORD              Reserved,
  DWORD              Version,
  PWTS_SESSION_INFOW *ppSessionInfo,
  DWORD              *pCount
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hServer | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Server handle။ ဒီစက်ဆို `NULL` (`WTS_CURRENT_SERVER_HANDLE`) |
| Reserved | <span class="sal sal-reserved">[reserved]</span> | DWORD | အမြဲ `0` ပေး |
| Version | <span class="sal sal-in">[in]</span> | DWORD | အမြဲ `1` ပေး |
| ppSessionInfo | <span class="sal sal-out">[out]</span> | PWTS_SESSION_INFOW* | Session array ရဲ့ လိပ်စာ ပြန်ရေးပေးမယ့်နေရာ။ သုံးပြီးရင် `WTSFreeMemory` နဲ့ လွှတ် |
| pCount | <span class="sal sal-out">[out]</span> | DWORD* | Session အရေအတွက် ပြန်ရေးပေးမယ့်နေရာ |

## Values

**[State (WTS_CONNECTSTATE_CLASS) တန်ဖိုးအကုန် နဲ့ WTS_SESSION_INFOW field တွေ Values →](/gwapi/api/wtsenumeratesessionsw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hServer`** — Remote Desktop server ရဲ့ handle။ ဒီစက်ဆို `NULL` ပေးရုံပဲ၊ handle တကယ် မလိုဘူး။ တခြားစက်ဆို `WTSOpenServerW` ကရပြီး `WTSCloseServer` နဲ့ ပိတ်ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — handle အမျိုးအစား မတူရင် နံပါတ်တူနေရင်တောင် error ကျတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ် |
| **Session** | Logon တစ်ခုစာ သီးခြား အခန်း။ Service တွေက session 0၊ user တွေက session 1 ကနေ စတယ် |
| **WinStation** | Session တစ်ခုရဲ့ desktop/window station နာမည် — Console ဆို စက်ရှေ့က screen၊ RDP-Tcp#0 ဆို remote ချိတ်ထားတာ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ `*ppSessionInfo` မှာ array၊ `*pCount` မှာ အရေအတွက် ရတယ်။ ကျရင် `FALSE` + `GetLastError()`။ Array ကို `WTSFreeMemory` နဲ့ လွှတ်ဖို့ မမေ့ပါနဲ့။

## Example

```c
#include <windows.h>
#include <wtsapi32.h>
#include <stdio.h>
#pragma comment(lib, "wtsapi32.lib")

PWTS_SESSION_INFOW info = NULL;
DWORD count = 0;
if (WTSEnumerateSessionsW(NULL, 0, 1, &info, &count)) {
    for (DWORD i = 0; i < count; i++)
        wprintf(L"session %lu  %s  state %d\n",
                info[i].SessionId, info[i].pWinStationName,
                info[i].State);
    WTSFreeMemory(info);
}
```

## Malicious usage

**Attacker view** — **Technique — System Owner/User Discovery (MITRE ATT&CK T1033) / session discovery။** Malware နဲ့ lateral movement tool တွေက ဘယ် user တွေ logon ဝင်ထားလဲ၊ RDP session ရှိမရှိ ဒီ API နဲ့ စစ်ပြီး session hijack လုပ်ဖို့ ဒါမှမဟုတ် token ယူဖို့ target ရွေးတယ်။

**Defender view** — သီးသန့် event log မရှိဘူး။ EDR API telemetry နဲ့ နောက်ဆက်တွဲ `WTSQueryUserToken` / token အသုံးပြုမှုကို တွဲကြည့်ပါ။

Defense — Session enumeration ကနေ token အသုံးပြုမှုအထိ chain ကို EDR မှာ detect လုပ်ထားပါ။
