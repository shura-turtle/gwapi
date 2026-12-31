---
name: WSASend
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  `send()` ရဲ့ အစွမ်းပိုပါတဲ့ version။ Buffer အပိုင်းပိုင်းကို တစ်ခါတည်း စုပို့လို့ရပြီး overlapped (async) ပို့တာလည်း ရတယ်။
why_use: >-
  Header နဲ့ body လို အပိုင်းခွဲထားတဲ့ data ကို copy မလုပ်ဘဲ တစ်ခါတည်းပို့ချင်ရင်၊ ဒါမှမဟုတ် မပို့ပြီးခင် program မရပ်ချင်ရင် သုံးတယ်။
related: [send, WSARecv, WSASocketW, WSAGetLastError]
pitfalls:
  - "Overlapped မှာ SOCKET_ERROR + WSA_IO_PENDING ပြန်တာ ကျတာ မဟုတ်ဘူး — ပို့နေဆဲပဲ၊ ပြီးမှ event/completion routine က အကြောင်းကြားမယ်။"
  - "တစ်ခါတည်းနဲ့ အကုန်ပို့ပြီးမယ်လို့ မထင်နဲ့ — partial send ဖြစ်နိုင်တယ်၊ ပို့ပြီးတဲ့ byte အရေအတွက် စစ်။"
  - "Overlapped သုံးမယ့် socket ကို WSA_FLAG_OVERLAPPED နဲ့ ဆောက်ထားရမယ်။ ပြီးတဲ့အထိ buffer တွေကို မဖျက်နဲ့၊ မပြင်နဲ့။"
keywords: [wsasend, send, ပို့, wsabuf, overlapped, scatter gather]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAAPI WSASend(
  SOCKET                             s,
  LPWSABUF                           lpBuffers,
  DWORD                              dwBufferCount,
  LPDWORD                            lpNumberOfBytesSent,
  DWORD                              dwFlags,
  LPWSAOVERLAPPED                    lpOverlapped,
  LPWSAOVERLAPPED_COMPLETION_ROUTINE lpCompletionRoutine
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | ချိတ်ထားတဲ့ socket |
| lpBuffers | <span class="sal sal-in">[in]</span> | LPWSABUF | ပို့မယ့် `WSABUF` array။ တစ်ခုချင်းမှာ `buf` နဲ့ `len` ပါတယ် |
| dwBufferCount | <span class="sal sal-in">[in]</span> | DWORD | `WSABUF` အရေအတွက် |
| lpNumberOfBytesSent | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | ပို့ပြီးတဲ့ byte အရေအတွက် ပြန်ပေးတယ်။ Overlapped မှာ `NULL` ထားလို့ရတယ် |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန် `0` |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSAOVERLAPPED | Async ပို့ဖို့ overlapped struct။ Blocking ဆို `NULL` |
| lpCompletionRoutine | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPWSAOVERLAPPED_COMPLETION_ROUTINE | ပို့ပြီးရင် ခေါ်မယ့် function။ မလိုရင် `NULL` |

## Values

**[flags (MSG_*) Values →](/gwapi/api/wsasend/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `LPWSABUF` | Winsock buffer struct (အရွယ် + လိပ်စာ) ရဲ့ လိပ်စာ — အပိုင်းလိုက် data ပို့/လက်ခံဖို့ |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `LPWSAOVERLAPPED` | Winsock async I/O struct ရဲ့ လိပ်စာ |
| `LPWSAOVERLAPPED_COMPLETION_ROUTINE` | Async I/O ပြီးရင် Windows က ပြန်ခေါ်ပေးမယ့် ကိုယ့် function (callback) ရဲ့ လိပ်စာ |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR`။ Overlapped မှာ `WSAGetLastError()` က `WSA_IO_PENDING` ဆိုရင် စတင်ပြီးပြီ၊ ပြီးဖို့ စောင့်ရုံပဲ။ တခြား error ဆိုမှ တကယ်ကျတာ။

## Example

```c
char header[] = "HELLO ";
char body[] = "world";
WSABUF bufs[2] = {
    { sizeof(header) - 1, header },
    { sizeof(body) - 1, body }
};
DWORD sent = 0;
if (WSASend(s, bufs, 2, &sent, 0, NULL, NULL) == SOCKET_ERROR) {
    printf("fail: %d\n", WSAGetLastError());
}
// sent ကို စစ် — အကုန်မပို့ရသေးရင် ကျန်တာ ထပ်ပို့
```


## Malicious usage

**Attacker view** — **Technique — Exfiltration Over C2 Channel (MITRE ATT&CK T1041)။** `WSASend` က overlapped ပုံစံနဲ့ data ပို့တဲ့ function ဖြစ်ပြီး malware က ခိုးထားတဲ့ data ကို တိုက်ခိုက်သူဆီ ပို့ရာမှာ သုံးတယ်။ Buffer အများကြီးကို တစ်ခါတည်း ပို့နိုင်လို့ ဖိုင်ကြီးတွေကို အပိုင်းလိုက် ခွဲပို့ဖို့ အဆင်ပြေတယ်။ ပို့ခါနီး encrypt/compress လုပ်ထားတတ်လို့ network မှာ ကြည့်ရုံနဲ့ ဘာပို့နေမှန်း မသိရဘူး။ Beacon အသေးပို့တာလည်း ဒီ function နဲ့ပဲ ဖြစ်နိုင်တယ်။

**Defender view** — Proxy/firewall log မှာ process အလိုက် bytes-out ပမာဏကို ကြည့်ပါ — upload ပုံမှန်မလုပ်သင့်တဲ့ process က data အများကြီး ပို့တာ၊ အထွက်က အဝင်ထက် အဆမတန် များတာက အချက်ပြပါ။ Sysmon Event ID 3 က ဘယ် process က ဘယ်ကို ချိတ်တယ်ဆိုတာ တွဲပေးတယ်။

Defense — outbound ပမာဏကို စောင့်ကြည့်ပြီး DLP နဲ့ egress filtering ကို တွဲသုံးပါ။
