---
name: socket
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Socket အသစ်တစ်ခု ဆောက်တာ။ Socket ဆိုတာ network ဆက်သွယ်ဖို့ လက်မှတ်လိုဟာ — file handle လိုပဲ၊ ဒါရမှ connect/send/recv လုပ်လို့ရတယ်။
why_use: >-
  TCP client/server, UDP program အားလုံး ဒီကနေစတယ်။ ဘယ် protocol သုံးမလဲ ဆိုတာ ဒီမှာ ရွေးရတယ်။
related: [WSAStartup, connect, bind, closesocket]
pitfalls:
  - "Return ကို NULL နဲ့ မစစ်နဲ့။ ကျရင် INVALID_SOCKET ပြန်တယ်။"
  - "SOCKET က HANDLE မဟုတ်ဘူး — CloseHandle မသုံးနဲ့၊ closesocket သုံး။"
keywords: [socket ဆောက်, tcp, udp, af_inet]
last_updated: "2026-12-30"
---

## Prototype

```c
SOCKET socket(
  int af,
  int type,
  int protocol
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| af | <span class="sal sal-in">[in]</span> | int | Address family။ IPv4 ဆို `AF_INET`၊ IPv6 ဆို `AF_INET6` |
| type | <span class="sal sal-in">[in]</span> | int | TCP ဆို `SOCK_STREAM`၊ UDP ဆို `SOCK_DGRAM` |
| protocol | <span class="sal sal-in">[in]</span> | int | ပုံမှန် `IPPROTO_TCP` / `IPPROTO_UDP`၊ ဒါမှမဟုတ် `0` (type ကနေ မှန်းပေးတယ်) |

## Values

**[af (AF_*), type (SOCK_*), protocol (IPPROTO_*) Values →](/gwapi/api/socket/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

အောင်မြင်ရင် `SOCKET`၊ ကျရင် `INVALID_SOCKET`။ အကြောင်းရင်း `WSAGetLastError()` နဲ့ စစ် — Winsock error တွေက `GetLastError()` မဟုတ်ဘူး။

## Example

```c
SOCKET s = socket(AF_INET, SOCK_STREAM, IPPROTO_TCP);
if (s == INVALID_SOCKET) {
    printf("fail: %d\n", WSAGetLastError());
    return 1;
}
```



## Malicious usage

**Attacker view** — **Technique — Command and Control (MITRE ATT&CK T1071.001 Web Protocols / T1071.004 DNS, T1095 Non-Application Layer Protocol)။** `socket` က network ဆက်သွယ်မှုရဲ့ အခြေခံအကျဆုံး အဆင့်ဖြစ်လို့ malware တိုင်းနီးပါး C2 server နဲ့ ချိတ်ဖို့၊ data ခိုးပို့ဖို့ (T1041) ဒါမှမဟုတ် reverse shell ဖွင့်ဖို့ socket တစ်ခု အရင် ဖန်တီးရတယ်။ Raw socket သုံးရင် HTTP မဟုတ်တဲ့ ကိုယ်ပိုင် protocol နဲ့လည်း စကားပြောနိုင်လို့ proxy စစ်ဆေးမှုကို ကျော်သွားနိုင်တယ်။ ဒါပေမယ့် socket ဖန်တီးတာတစ်ခုတည်းက ပုံမှန် app တိုင်းလည်း လုပ်တာမို့ အပြစ်မဟုတ်ဘူး — ဘယ်ကို ချိတ်တယ်၊ ဘာပို့တယ် ဆိုတာကသာ အရေးကြီးတယ်။

**Defender view** — Sysmon Event ID 3 (NetworkConnect) မှာ process နာမည်၊ destination IP/port ကို မှတ်ထားနိုင်ပြီး Windows Filtering Platform Event ID 5156 မှာလည်း connection ခွင့်ပြုမှုတွေ ပေါ်တယ်။ ပုံမှန် network မသုံးသင့်တဲ့ process (ဥပမာ document reader, script host) က socket ဖွင့်တာက သံသယအချက်ပြပါ။

Defense — outbound firewall ကို default-deny ထားပြီး ခွင့်ပြုထားတဲ့ process နဲ့ destination ကိုသာ ဖွင့်ပေးပါ။
