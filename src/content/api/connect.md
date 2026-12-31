---
name: connect
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Client ဘက်က server ဆီ connection စချိတ်တာ။ Server ရဲ့ IP + port ကို ပေးရတယ်။
why_use: >-
  TCP client program ရဲ့ အဓိကအဆင့်။ Connect အောင်မြင်မှ send/recv လုပ်လို့ရတယ်။
related: [socket, getaddrinfo, send, recv]
pitfalls:
  - "IP ကို စာသားအတိုင်း မပေးနဲ့ — sockaddr_in ထဲ inet_pton() နဲ့ ပြောင်းထည့်၊ ဒါမှမဟုတ် getaddrinfo သုံး။"
  - "Server ပိတ်ထားရင် WSAECONNREFUSED (10061) ကျတယ်။"
keywords: [connect, ချိတ်, client, tcp]
last_updated: "2026-12-30"
---

## Prototype

```c
int connect(
  SOCKET         s,
  const sockaddr *name,
  int            namelen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | socket() ကရတဲ့ socket |
| name | <span class="sal sal-in">[in]</span> | sockaddr* | Server ရဲ့ IP + port |
| namelen | <span class="sal sal-in">[in]</span> | int | Address struct အရွယ်အစား |

## Values

**[INVALID_*, SOCKET_*, AF_*, INADDR_* Values →](/gwapi/api/connect/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `sockaddr` | Network လိပ်စာ struct — IP + port စုထားတာ |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR` + `WSAGetLastError()`။

## Example

```c
sockaddr_in addr = {};
addr.sin_family = AF_INET;
addr.sin_port = htons(8080);
inet_pton(AF_INET, "127.0.0.1", &addr.sin_addr);
if (connect(s, (sockaddr*)&addr, sizeof(addr)) == SOCKET_ERROR) {
    printf("connect fail: %d\n", WSAGetLastError());
}
```



## Malicious usage

**Attacker view** — **Technique — C2 beaconing (MITRE ATT&CK T1071)။** `connect` က socket ကို တိုက်ခိုက်သူရဲ့ server ဆီ တကယ် ချိတ်ဆက်တဲ့ အဆင့်ပါ။ Malware က စက်ဖွင့်တိုင်း ဒါမှမဟုတ် မိနစ်အနည်းငယ်ခြားတိုင်း server ကို ပြန်ချိတ်ပြီး "ငါရှိနေသေးတယ်၊ အမိန့်ရှိလား" လို့ မေးတာကို beaconing လို့ ခေါ်တယ်။ ဖမ်းမိခက်အောင် အချိန်ကို အတိအကျမဟုတ်ဘဲ jitter (ကျပန်း အတိုးအလျှော့) ထည့်ထားတတ်တယ်။ Conceptual chain က — socket ဖန်တီး၊ server ကို connect လုပ်၊ အမိန့်စောင့်၊ လုပ်ဆောင်ပြီး ပြန်ချိတ် ဆိုတဲ့ စက်ဝန်းပါ။

**Defender view** — Sysmon Event ID 3 (NetworkConnect) နဲ့ firewall/proxy log တွေမှာ တူညီတဲ့ destination ကို ပုံမှန်အချိန်ခြားပြီး ထပ်ခါထပ်ခါ ချိတ်နေတဲ့ pattern ကို ရှာပါ။ Jitter ရှိရင်တောင် ပျမ်းမျှအချိန်ခြားက မှန်နေတတ်တယ်။ မသိတဲ့ IP၊ နိုင်ငံခြား hosting၊ ပုံမှန်မဟုတ်တဲ့ port တွေကလည်း အချက်ပြပါ။

Defense — egress filtering နဲ့ proxy ကို ဖြတ်ခိုင်းပြီး beacon လို ပုံမှန်အချိန်ခြား connection တွေကို network monitoring မှာ alert ထည့်ထားပါ။
