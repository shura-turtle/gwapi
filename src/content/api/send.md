---
name: send
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  ချိတ်ထားတဲ့ socket ကနေ data ပို့တာ။ TCP မှာ data က stream အနေနဲ့ သွားတယ် — ပို့လိုက်တဲ့ အပိုင်းအတိုင်း တစ်ဖက်က ပြန်ရမယ်လို့ အာမမခံဘူး။
why_use: >-
  Client/server နှစ်ဖက်လုံး data ပို့ဖို့ သုံးတယ်။
related: [recv, connect, accept]
pitfalls:
  - "Send က တောင်းသလောက် အကုန်ပို့မယ်လို့ အာမမခံဘူး — partial send ဖြစ်တတ်တယ်။ Return တန်ဖိုးကြည့်ပြီး ကျန်တာ loop နဲ့ ပြန်ပို့ရတယ်။"
  - "တစ်ဖက်က ပိတ်သွားရင် WSAECONNRESET (10054) ကျတတ်တယ်။"
keywords: [send, ပို့, tcp, partial send]
last_updated: "2026-12-30"
---

## Prototype

```c
int send(
  SOCKET     s,
  const char *buf,
  int        len,
  int        flags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | ချိတ်ထားတဲ့ socket |
| buf | <span class="sal sal-in">[in]</span> | const char* | ပို့မယ့် data |
| len | <span class="sal sal-in">[in]</span> | int | Byte အရေအတွက် |
| flags | <span class="sal sal-in">[in]</span> | int | ပုံမှန် `0` |

## Values

**[flags (MSG_*) Values →](/gwapi/api/send/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Flags** | ရွေးချယ်စရာတွေကို bit တစ်ခုချင်းနဲ့ ဖွင့်/ပိတ် သတ်မှတ်တာ။ `|` (OR) နဲ့ ပေါင်းပေးရတယ်၊ ဥပမာ `GENERIC_READ | GENERIC_WRITE` |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

တကယ်ပို့ရတဲ့ byte အရေအတွက်။ ကျရင် `SOCKET_ERROR` + `WSAGetLastError()`။ **အရေးကြီး:** တောင်းတာထက် နည်းပြီး ပြန်လာတတ်တယ် (partial send)။

## Example — အကုန်ပို့အောင် loop လုပ်

```c
int sent = 0;
while (sent < len) {
    int n = send(s, buf + sent, len - sent, 0);
    if (n == SOCKET_ERROR) { /* WSAGetLastError စစ် */ break; }
    sent += n;
}
```



## Malicious usage

**Attacker view** — **Technique — Exfiltration Over C2 Channel (MITRE ATT&CK T1041) နဲ့ C2 data ပို့ခြင်း (T1071)။** `send` က socket ကနေ data အပြင်ပို့တဲ့ function ဖြစ်လို့ ခိုးထားတဲ့ စာရွက်စာတမ်း၊ password၊ screenshot တွေကို တိုက်ခိုက်သူဆီ ပို့တဲ့နေရာမှာ သုံးတယ်။ ပို့ခါနီးမှာ data ကို encrypt ဒါမှမဟုတ် compress လုပ်ထားတတ်လို့ လမ်းမှာ ဖမ်းကြည့်ရင် အဓိပ္ပာယ် မပေါ်ဘူး။ Beacon အသေးလေးတွေ ပို့တာကလည်း ဒီ function နဲ့ပဲ ဖြစ်ပြီး data ပမာဏ ကြီးလာရင် exfiltration ဖြစ်ဖို့ များတယ်။

**Defender view** — Sysmon Event ID 3 က connection ကိုပဲ ပြပြီး ပမာဏကို မပြဘူး၊ ဒါကြောင့် proxy/firewall log မှာ bytes-out ပမာဏကို ကြည့်ရတယ်။ ပုံမှန် upload မလုပ်သင့်တဲ့ process က data အများကြီး ပို့နေတာ၊ အဝင်ထက် အထွက် အဆမတန် များနေတာက အချက်ပြပါ။ DLP tool တွေကလည်း ဒီနေရာမှာ ကူညီတယ်။

Defense — outbound data ပမာဏကို process အလိုက် စောင့်ကြည့်ပြီး ပုံမှန်မဟုတ်တဲ့ upload ကြီးတွေကို alert ထည့်ထားပါ။
