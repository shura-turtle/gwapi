---
name: WSASocketW
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  `socket()` ရဲ့ အစွမ်းပိုပါတဲ့ version။ Socket ဆောက်တဲ့အပြင် overlapped I/O သုံးမလား၊ ဘယ် protocol provider သုံးမလဲ ဆိုတာပါ ရွေးလို့ရတယ်။
why_use: >-
  Async (overlapped) send/recv လုပ်ချင်ရင်၊ ဒါမှမဟုတ် protocol အသေးစိတ် ထိန်းချင်ရင် သုံးတယ်။ ပုံမှန် blocking ဆိုရင် `socket()` နဲ့ လုံလောက်တယ်။
related: [socket, WSASend, WSARecv, closesocket]
pitfalls:
  - "Overlapped သုံးချင်ရင် dwFlags မှာ WSA_FLAG_OVERLAPPED ထည့်ရမယ် — မထည့်ရင် WSASend/WSARecv ရဲ့ overlapped အလုပ်မလုပ်ဘူး။"
  - "Return ကို NULL နဲ့ မစစ်နဲ့။ ကျရင် INVALID_SOCKET ပြန်တယ်။"
  - "lpProtocolInfo ပေးရင် af/type/protocol ကို အဲဒီထဲကဟာနဲ့ ကိုက်အောင်ထား — မကိုက်ရင် ကျတတ်တယ်။"
keywords: [wsasocket, overlapped socket, socket ဆောက်, wsa_flag_overlapped]
last_updated: "2026-12-30"
---

## Prototype

```c
SOCKET WSAAPI WSASocketW(
  int                af,
  int                type,
  int                protocol,
  LPWSAPROTOCOL_INFOW lpProtocolInfo,
  GROUP              g,
  DWORD              dwFlags
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| af | int | Address family။ IPv4 ဆို `AF_INET`၊ IPv6 ဆို `AF_INET6` |
| type | int | TCP ဆို `SOCK_STREAM`၊ UDP ဆို `SOCK_DGRAM` |
| protocol | int | `IPPROTO_TCP` / `IPPROTO_UDP`၊ ဒါမှမဟုတ် `0` |
| lpProtocolInfo | LPWSAPROTOCOL_INFOW | သုံးချင်တဲ့ protocol provider ရဲ့ အချက်အလက်။ ပုံမှန် `NULL` |
| g | GROUP | Socket group အတွက်။ ပုံမှန် `0` |
| dwFlags | DWORD | Overlapped I/O ဆို `WSA_FLAG_OVERLAPPED`၊ မလိုရင် `0` |

## တန်ဖိုးများ

**[af (AF_*), type (SOCK_*), protocol (IPPROTO_*), dwFlags တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/wsasocketw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `SOCKET`၊ ကျရင် `INVALID_SOCKET`။ အကြောင်းရင်း `WSAGetLastError()` နဲ့ ချက်ချင်းစစ်။

## Example

```c
// Overlapped I/O သုံးလို့ရတဲ့ TCP socket
SOCKET s = WSASocketW(AF_INET, SOCK_STREAM, IPPROTO_TCP,
                      NULL, 0, WSA_FLAG_OVERLAPPED);
if (s == INVALID_SOCKET) {
    printf("fail: %d\n", WSAGetLastError());
    return 1;
}
```
