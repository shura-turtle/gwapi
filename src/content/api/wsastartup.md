---
name: WSAStartup
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Winsock ကို စဖွင့်တာ။ Windows မှာ network socket သုံးမယ်ဆိုရင် တခြား socket API တွေ မခေါ်ခင် ဒါကို အရင်ဆုံး တစ်ခါ ခေါ်ရတယ်။ မခေါ်ဘဲ socket() ခေါ်ရင် ကျတယ်။
why_use: >-
  Linux နဲ့ မတူတဲ့ Windows အထာပဲ။ Version ညှိပြီး Winsock DLL ကို process ထဲ စတင်ပေးတာ။ Program စစချင်း တစ်ခါခေါ်၊ ပြီးရင် WSACleanup နဲ့ ပိတ်ရတယ်။
related: [WSACleanup, socket]
pitfalls:
  - "WSAStartup မခေါ်ဘဲ socket သုံးရင် WSAENOTINITIALISED (10093) ကျတယ် — beginner အမှား အများဆုံး။"
  - "Error ကို GetLastError နဲ့ မစစ်နဲ့။ WSAStartup ကိုယ်တိုင်က error code ကို return ပြန်ပေးတယ်၊ WSAGetLastError လည်း မသုံးရဘူး။"
keywords: [winsock စဖွင့်, network အစ, wsadata]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAStartup(
  WORD      wVersionRequired,
  LPWSADATA lpWSAData
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| wVersionRequired | <span class="sal sal-in">[in]</span> | WORD | လိုချင်တဲ့ Winsock version။ ပုံမှန် `MAKEWORD(2,2)` |
| lpWSAData | <span class="sal sal-out">[out]</span> | LPWSADATA | Version အချက်အလက် ပြန်ထည့်ပေးမယ့် struct။ ပုံမှန် ကြည့်စရာ မလိုဘူး |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### wVersionRequested — Winsock version

| Name | Hex | Meaning |
|---|---|---|
| `MAKEWORD(2,2)` | `0x0202` | Winsock 2.2 — အသုံးအများဆုံး |
| `MAKEWORD(2,0)` | `0x0200` | Winsock 2.0 |
| `MAKEWORD(1,1)` | `0x0101` | Winsock 1.1 (ခေတ်ဟောင်း) |
| `MAKEWORD(1,0)` | `0x0100` | Winsock 1.0 |

အနိမ့် byte က major version၊ အမြင့် byte က minor version။

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `0`။ ကျရင် error code ကိုယ်တိုင် return ပြန်တယ် (ဥပမာ `WSAVERNOTSUPPORTED`)။ ဒီ API တစ်ခုတည်း ထူးခြားတာ — `WSAGetLastError()` မသုံးရဘူး။

## Example

```c
WSADATA wsa;
int r = WSAStartup(MAKEWORD(2, 2), &wsa);
if (r != 0) { printf("WSAStartup fail: %d\n", r); return 1; }
/* ... socket သုံးလို့ရပြီ ... */
WSACleanup();
```

