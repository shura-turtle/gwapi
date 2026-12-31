---
name: WTSGetActiveConsoleSessionId
dll: kernel32.dll
header: winbase.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  စက်ရဲ့ physical console (ကီးဘုတ်/မော်နီတာ တိုက်ရိုက်ချိတ်ထားတဲ့ မျက်နှာပြင်) မှာ
  အခု login ဝင်နေတဲ့ session ရဲ့ နံပါတ်ကို ယူတာ။ Session ဆိုတာ user တစ်ယောက်ရဲ့
  login အခန်း တစ်ခုချင်းစီ — Remote Desktop နဲ့ဝင်ရင် session သပ်သပ်ရတယ်။
why_use: >-
  Service (session 0 မှာ run တဲ့ နောက်ခံ program) ကနေ "အခု စက်ရှေ့မှာ ထိုင်နေတဲ့
  user က ဘယ် session လဲ" သိချင်ရင် သုံးတယ်။ ဥပမာ service ကနေ user ရဲ့ desktop ပေါ်
  program ဖွင့်ပေးချင်ရင် အရင် ဒီ session နံပါတ်ကို ယူရတယ်။
related: [ProcessIdToSessionId, WTSQueryUserToken, GetCurrentProcessId]
pitfalls:
  - "Console မှာ ဘယ် session မှ မချိတ်ထားရင် 0xFFFFFFFF ပြန်တယ်။ ဒါကို session နံပါတ် အစစ်လို့ မထင်နဲ့ — အရင် စစ်ရတယ်။"
  - "Remote Desktop session က console session မဟုတ်ဘူး။ RDP နဲ့ဝင်နေတဲ့ user ကို ဒီ API က မပြဘူး။"
keywords: [session, console, wts, remote desktop, session နံပါတ်, login session]
last_updated: "2026-12-30"
---

## Prototype

```c
DWORD WTSGetActiveConsoleSessionId(void);
```

Parameter မရှိဘူး။ ခေါ်လိုက်တာနဲ့ အဖြေ တိုက်ရိုက်ပြန်တယ်။

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| (မရှိ) | <span class="sal sal-in">[in]</span> | — | ဘာမှ ပေးစရာမလိုဘူး |

## Values

| ပြန်လာတဲ့ တန်ဖိုး | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| ပုံမှန် session နံပါတ် | `0x00000001`, `0x00000002` စသည် | Console မှာ login ဝင်နေတဲ့ session ရဲ့ နံပါတ်။ ပုံမှန် desktop user က 1 ကနေစတယ် |
| `0` | `0x00000000` | Session 0 — service တွေ run တဲ့ session။ Vista နောက်ပိုင်းမှာ user desktop က session 0 မဟုတ်တော့ဘူး |
| Session မရှိဘူး | `0xFFFFFFFF` | Console မှာ ဘယ် session မှ မချိတ်ထားဘူး (ဥပမာ login screen မှာ ဘယ်သူမှ မဝင်ရသေးဘူး) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295) |
| **Session** | User တစ်ယောက် login ဝင်ထားတဲ့ "အခန်း" တစ်ခု။ တစ်ခန်းချင်းစီမှာ ကိုယ့် desktop၊ ကိုယ့် program တွေ သပ်သပ်ရှိတယ် |
| **Console** | စက်ကိုယ်တိုင်ရဲ့ ကီးဘုတ်/မော်နီတာ။ Network ကနေ ဝင်တဲ့ Remote Desktop နဲ့ မတူဘူး |
| **Service** | User login မဝင်ခင်ကတည်းက နောက်ခံမှာ run နေတဲ့ program။ Session 0 မှာ နေတယ် |
| `0xFFFFFFFF` | DWORD အများဆုံးတန်ဖိုး (-1 လို့လည်း မြင်ရတယ်)။ "မရှိဘူး/ကျရှုံး" လို့ ပြတဲ့ အထူးတန်ဖိုး |

## Return value

Console session ရဲ့ နံပါတ်။ Console မှာ session မချိတ်ထားရင် `0xFFFFFFFF`။
`GetLastError` နဲ့ စစ်စရာမလိုဘူး — ဒီတန်ဖိုးကိုပဲ စစ်ရတယ်။

## Example

```c
#include <windows.h>
#include <stdio.h>

int main(void) {
    DWORD sid = WTSGetActiveConsoleSessionId();
    if (sid == 0xFFFFFFFF) {
        printf("console session မရှိဘူး\n");
        return 1;
    }
    printf("console session = %lu\n", sid);
    return 0;
}
```
