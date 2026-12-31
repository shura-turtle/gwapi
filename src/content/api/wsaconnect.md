---
name: WSAConnect
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  `connect()` ရဲ့ အစွမ်းပိုပါတဲ့ version။ Server ဆီ ချိတ်တဲ့အပြင် ချိတ်နေတုန်း data အနည်းငယ် ပို့/လက်ခံ တာနဲ့ QOS သတ်မှတ်တာပါ လုပ်လို့ရတယ်။
why_use: >-
  Caller/callee data ဒါမှမဟုတ် QOS လိုမှ သုံးတယ်။ ပုံမှန် TCP ချိတ်ရုံဆိုရင် `connect()` က ပိုရိုးရှင်းတယ်။
related: [connect, socket, WSASocketW, WSAGetLastError]
pitfalls:
  - "Nonblocking socket မှာ SOCKET_ERROR + WSAEWOULDBLOCK ပြန်တာ ကျတာ မဟုတ်ဘူး — ချိတ်နေဆဲပဲ။ FD_CONNECT ဒါမှမဟုတ် select() နဲ့ ပြီးမပြီး စောင့်။"
  - "Caller/callee data နဲ့ QOS ကို protocol တော်တော်များများ မပံ့ပိုးဘူး — မလိုရင် NULL ထား။"
keywords: [wsaconnect, connect, ချိတ်, qos, caller data]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAAPI WSAConnect(
  SOCKET                s,
  const struct sockaddr *name,
  int                   namelen,
  LPWSABUF              lpCallerData,
  LPWSABUF              lpCalleeData,
  LPQOS                 lpSQOS,
  LPQOS                 lpGQOS
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | မချိတ်ရသေးတဲ့ socket |
| name | <span class="sal sal-in">[in]</span> | const sockaddr* | ချိတ်မယ့် server ရဲ့ address နဲ့ port |
| namelen | <span class="sal sal-in">[in]</span> | int | `name` ရဲ့ အရွယ်အစား (byte) |
| lpCallerData | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPWSABUF | ချိတ်နေတုန်း ပို့ချင်တဲ့ data။ မလိုရင် `NULL` |
| lpCalleeData | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSABUF | တစ်ဖက်က ပြန်ပို့တဲ့ data လက်ခံဖို့။ မလိုရင် `NULL` |
| lpSQOS | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPQOS | ဒီ connection အတွက် QOS။ မလိုရင် `NULL` |
| lpGQOS | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPQOS | Socket group အတွက် QOS။ မလိုရင် `NULL` |

## Values

**[INVALID_*, SOCKET_*, AF_*, INADDR_* Values →](/gwapi/api/wsaconnect/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `sockaddr` | Network လိပ်စာ struct — IP + port စုထားတာ |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `LPWSABUF` | Winsock buffer struct (အရွယ် + လိပ်စာ) ရဲ့ လိပ်စာ — အပိုင်းလိုက် data ပို့/လက်ခံဖို့ |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR`။ အကြောင်းရင်း `WSAGetLastError()` နဲ့ စစ်။ Nonblocking မှာ `WSAEWOULDBLOCK` ဆိုရင် ချိတ်နေဆဲလို့ မှတ်။

## Example

```c
struct sockaddr_in addr = {0};
addr.sin_family = AF_INET;
addr.sin_port = htons(80);
inet_pton(AF_INET, "127.0.0.1", &addr.sin_addr);

if (WSAConnect(s, (struct sockaddr*)&addr, sizeof(addr),
               NULL, NULL, NULL, NULL) == SOCKET_ERROR) {
    printf("fail: %d\n", WSAGetLastError());
}
```


## Malicious usage

**Attacker view** — **Technique — C2 beaconing (MITRE ATT&CK T1071.001/.004)။** `WSAConnect` က overlapped I/O နဲ့ server ကို ချိတ်တဲ့ Winsock function ဖြစ်ပြီး malware ရဲ့ C2 စက်ဝန်းမှာ `connect` နေရာမှာ သုံးတယ်။ Beaconing ပုံစံက အတူတူပဲ — အချိန်ခြားပြီး server ကို ပြန်ပြန်ချိတ်၊ jitter ထည့်ပြီး ပုံမှန်အချိန်မှန်မှုကို ဖုံးထားတယ်။ Connect data အဖြစ် ပထမဆုံး packet ထဲမှာ စက်အချက်အလက်လို data ကို တစ်ခါတည်း ထည့်ပို့နိုင်တာကလည်း malware အတွက် အဆင်ပြေစေတယ်။

**Defender view** — Sysmon Event ID 3 (NetworkConnect) မှာ တူညီတဲ့ destination ကို ထပ်ခါထပ်ခါ ချိတ်တဲ့ pattern၊ proxy/DNS log မှာ မသိတဲ့ domain တွေ။ အချိန်ခြား ပျမ်းမျှ မှန်နေပြီး jitter နည်းနည်းပဲ ကွာရင် beacon ဖြစ်ဖို့ များတယ်။

Defense — egress ကို proxy ဖြတ်ခိုင်းပြီး ပုံမှန်အချိန်ခြား ပြန်ချိတ်တဲ့ connection တွေကို monitoring မှာ alert ထားပါ။
