---
name: recv
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  ချိတ်ထားတဲ့ socket ကနေ data လက်ခံတာ။ တစ်ဖက်က ပို့သလောက်၊ buffer ဆန့်သလောက်ပဲ တစ်ခါရတယ်။
why_use: >-
  Server/client နှစ်ဖက်လုံး data ဖတ်ဖို့ သုံးတယ်။ Message တစ်ခုလုံး ရဖို့ loop နဲ့ စုဖတ်ရတာ များတယ်။
related: [send, accept, connect]
pitfalls:
  - "Return 0 ဆိုရင် တစ်ဖက်က connection ပိတ်သွားပြီ — error မဟုတ်ဘူး၊ ဒါပေမယ့် loop က ထွက်ရမယ်။"
  - "တစ်ခါ recv လုပ်ရုံနဲ့ message အပြည့်ရမယ်လို့ မထင်နဲ့ — partial recv ပုံမှန်ပဲ။ အရှည်သိတဲ့ protocol နဲ့ စုဖတ်။"
keywords: [recv, လက်ခံ, ဖတ်, partial recv]
last_updated: "2026-12-30"
---

## Prototype

```c
int recv(
  SOCKET s,
  char   *buf,
  int    len,
  int    flags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | ချိတ်ထားတဲ့ socket |
| buf | <span class="sal sal-out">[out]</span> | char* | လက်ခံမယ့် buffer |
| len | <span class="sal sal-in">[in]</span> | int | Buffer အရွယ်အစား |
| flags | <span class="sal sal-in">[in]</span> | int | ပုံမှန် `0`။ `MSG_PEEK` ဆိုရင် မဖျက်ဘဲ ကြည့်ရုံ |

## Values

**[flags (MSG_*) Values →](/gwapi/api/recv/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Flags** | ရွေးချယ်စရာတွေကို bit တစ်ခုချင်းနဲ့ ဖွင့်/ပိတ် သတ်မှတ်တာ။ `|` (OR) နဲ့ ပေါင်းပေးရတယ်၊ ဥပမာ `GENERIC_READ | GENERIC_WRITE` |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |

## Return value

ရတဲ့ byte အရေအတွက်။ `0` = တစ်ဖက်က ပိတ်သွားပြီ။ `SOCKET_ERROR` = ကျတယ်၊ `WSAGetLastError()` စစ်။

## Example

```c
char buf[4096];
int n = recv(s, buf, sizeof(buf), 0);
if (n > 0) { /* n byte ရတယ် */ }
else if (n == 0) { /* တစ်ဖက်က ပိတ်သွားပြီ */ }
else { printf("recv fail: %d\n", WSAGetLastError()); }
```



## Malicious usage

**Attacker view** — **Technique — C2 အမိန့်နဲ့ payload လက်ခံခြင်း (MITRE ATT&CK T1071, T1105 Ingress Tool Transfer)။** `recv` က server ကနေ data လက်ခံတဲ့ function ဖြစ်လို့ malware က တိုက်ခိုက်သူရဲ့ အမိန့် (ဖိုင်ခိုးပါ၊ screenshot ရိုက်ပါ၊ နောက်ထပ် tool ချပါ စသဖြင့်) ကို ဒီကနေ စောင့်ယူတယ်။ နောက်အဆင့် malware ဒါမှမဟုတ် hacking tool ကိုယ်တိုင်ကိုလည်း ဒီလမ်းကြောင်းကနေ ချယူနိုင်တယ်။ လက်ခံရရှိတဲ့ data ကို encrypt လုပ်ထားတတ်လို့ network မှာ ကြည့်ရုံနဲ့ အမိန့်ကို မမြင်ရဘူး။

**Defender view** — Sysmon Event ID 3 (NetworkConnect) မှာ မသိတဲ့ destination က connection တွေ၊ ပြီးနောက် Sysmon Event ID 11 (FileCreate) နဲ့ executable ဖိုင်အသစ် ပေါ်လာတာ၊ Event ID 1 (ProcessCreate) နဲ့ process အသစ် စလာတာတွေ ဆက်တိုက်ဖြစ်ရင် သံသယရှိရမယ်။ Proxy log မှာ download ပမာဏနဲ့ content type ကိုလည်း စစ်ပါ။

Defense — မသိတဲ့ destination က download တွေကို proxy မှာ စစ်ဆေးပြီး executable ချယူမှုကို ကန့်သတ်ထားပါ။
