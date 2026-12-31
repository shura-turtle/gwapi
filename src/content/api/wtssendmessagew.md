---
name: WTSSendMessageW
dll: wtsapi32.dll
header: wtsapi32.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  Session တစ်ခုရဲ့ desktop ပေါ်မှာ message box ပြပေးတာ။ Service က session
  0 ကနေ user session ထဲကို သတိပေးစာ ပြချင်ရင် ဒီနည်းပဲ သုံးရတယ် —
  MessageBoxW က ကိုယ့် session ထဲမှာပဲ ပေါ်တယ်။
why_use: >-
  Update/installer service တွေက “restart လုပ်တော့မယ်” လို သတိပေးစာကို
  logon ဝင်ထားတဲ့ user ကို ပြပြီး အဖြေ (OK/Cancel) ပြန်စောင့်ချင်ရင်
  သုံးတယ်။
related: [WTSEnumerateSessionsW, WTSGetActiveConsoleSessionId, MessageBoxW, WTSQuerySessionInformationW]
pitfalls:
  - "TitleLength နဲ့ MessageLength က စာလုံး အရေအတွက် မဟုတ်ဘူး — byte အရေအတွက်။ Unicode ဆို wcslen * sizeof(WCHAR)။"
  - "bWait ကို TRUE ပေးရင် user နှိပ်တဲ့အထိ (ဒါမှမဟုတ် Timeout ကုန်တဲ့အထိ) စောင့်တယ်။ FALSE ဆို ချက်ချင်း ပြန်ပြီး pResponse မှာ IDASYNC ရတယ်။"
  - "Timeout က စက္ကန့်။ 0 ပေးရင် အကန့်အသတ်မရှိ စောင့်တယ် (bWait TRUE ဖြစ်မှ)။"
  - "Session မှာ user မရှိရင် (session 0 လို) message က ဘယ်သူမှ မမြင်ရဘူး — အရင် session ရှာပါ။"
keywords: [session message, user ကို သတိပေး, service message box]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WTSSendMessageW(
  HANDLE hServer,
  DWORD  SessionId,
  LPWSTR pTitle,
  DWORD  TitleLength,
  LPWSTR pMessage,
  DWORD  MessageLength,
  DWORD  Style,
  DWORD  Timeout,
  DWORD  *pResponse,
  BOOL   bWait
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hServer | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | Server handle။ ဒီစက်ဆို `NULL` |
| SessionId | <span class="sal sal-in">[in]</span> | DWORD | Message ပြချင်တဲ့ session နံပါတ် |
| pTitle | <span class="sal sal-in">[in]</span> | LPWSTR | Message box ခေါင်းစဉ် စာသား |
| TitleLength | <span class="sal sal-in">[in]</span> | DWORD | ခေါင်းစဉ် အရှည် (byte) |
| pMessage | <span class="sal sal-in">[in]</span> | LPWSTR | Message စာသား |
| MessageLength | <span class="sal sal-in">[in]</span> | DWORD | Message အရှည် (byte) |
| Style | <span class="sal sal-in">[in]</span> | DWORD | ခလုတ်နဲ့ icon ရွေးတဲ့ `MB_*` flag တွေ — Values မှာ ကြည့် |
| Timeout | <span class="sal sal-in">[in]</span> | DWORD | စောင့်မယ့် စက္ကန့်။ 0 = အကန့်အသတ်မရှိ |
| pResponse | <span class="sal sal-out">[out]</span> | DWORD* | User နှိပ်လိုက်တဲ့ ခလုတ် ပြန်ရေးပေးမယ့်နေရာ (`IDOK` စသဖြင့်) |
| bWait | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` = အဖြေ စောင့်၊ `FALSE` = ပြပြီး ချက်ချင်း ပြန် |

## Values

**[Style (MB_*) flag တွေနဲ့ pResponse အဖြေတွေ Values →](/gwapi/api/wtssendmessagew/values/)**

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
| `LPWSTR` | Unicode စာသားရဲ့ လိပ်စာ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ `*pResponse` မှာ user နှိပ်တဲ့ ခလုတ် (ဒါမှမဟုတ် `IDTIMEOUT`/`IDASYNC`) ရတယ်။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
#include <windows.h>
#include <wtsapi32.h>
#pragma comment(lib, "wtsapi32.lib")

DWORD session = WTSGetActiveConsoleSessionId();
WCHAR title[] = L"Update";
WCHAR msg[] = L"Restart in 5 minutes. OK?";
DWORD response = 0;
WTSSendMessageW(NULL, session, title,
    (DWORD)(wcslen(title) * sizeof(WCHAR)),
    msg, (DWORD)(wcslen(msg) * sizeof(WCHAR)),
    MB_OKCANCEL | MB_ICONWARNING, 60, &response, TRUE);
```

## Malicious usage

**Attacker view** — Scareware/fake warning ပြတဲ့ malware က user session ထဲကို “စက် virus ဝင်နေပြီ၊ ဒီနံပါတ်ကို ဖုန်းဆက်ပါ” လို message တွေ ပြဖို့ သုံးတတ်တယ်။ Service အဆင့်ကနေ ပြတာမို့ ယုံကြည်စရာ ပိုကောင်းသလို ဖြစ်နေတယ်။

**Defender view** — သီးသန့် event log မရှိဘူး။ မသိတဲ့ service/process က session message ပြနေရင် စစ်ပါ။

Defense — User တွေကို သတိပေးထားပါ: Windows က ဖုန်းဆက်ခိုင်းတဲ့ message box မပြဘူး။
