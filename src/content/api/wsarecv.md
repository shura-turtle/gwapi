---
name: WSARecv
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  `recv()` ရဲ့ အစွမ်းပိုပါတဲ့ version။ Data ကို buffer အပိုင်းပိုင်းထဲ ခွဲထည့်ခိုင်းလို့ရပြီး overlapped (async) လက်ခံတာလည်း ရတယ်။
why_use: >-
  Data စောင့်နေတုန်း program မရပ်ချင်ရင်၊ ဒါမှမဟုတ် လာတဲ့ data ကို နေရာခွဲသိမ်းချင်ရင် သုံးတယ်။
related: [recv, WSASend, WSASocketW, WSAGetLastError]
pitfalls:
  - "Overlapped မှာ SOCKET_ERROR + WSA_IO_PENDING ပြန်တာ ကျတာ မဟုတ်ဘူး — လက်ခံနေဆဲပဲ၊ data ရမှ event/completion routine က အကြောင်းကြားမယ်။"
  - "ရတဲ့ byte က 0 ဆိုရင် တစ်ဖက်က connection ပိတ်သွားပြီ။ တစ်ခါတည်းနဲ့ message အပြည့်ရမယ်လို့လည်း မထင်နဲ့ — partial recv ပုံမှန်ပဲ။"
  - "Overlapped သုံးမယ့် socket ကို WSA_FLAG_OVERLAPPED နဲ့ ဆောက်ထားရမယ်။ ပြီးတဲ့အထိ buffer တွေကို အသက်ရှင်အောင်ထား။"
keywords: [wsarecv, recv, လက်ခံ, wsabuf, overlapped, scatter gather]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAAPI WSARecv(
  SOCKET                             s,
  LPWSABUF                           lpBuffers,
  DWORD                              dwBufferCount,
  LPDWORD                            lpNumberOfBytesRecvd,
  LPDWORD                            lpFlags,
  LPWSAOVERLAPPED                    lpOverlapped,
  LPWSAOVERLAPPED_COMPLETION_ROUTINE lpCompletionRoutine
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | ချိတ်ထားတဲ့ socket |
| lpBuffers | <span class="sal sal-inout">[in, out]</span> | LPWSABUF | လက်ခံမယ့် `WSABUF` array။ တစ်ခုချင်းမှာ `buf` နဲ့ `len` ပါတယ် |
| dwBufferCount | <span class="sal sal-in">[in]</span> | DWORD | `WSABUF` အရေအတွက် |
| lpNumberOfBytesRecvd | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPDWORD | ရတဲ့ byte အရေအတွက် ပြန်ပေးတယ်။ Overlapped မှာ `NULL` ထားလို့ရတယ် |
| lpFlags | <span class="sal sal-inout">[in, out]</span> | LPDWORD | Flag တွေရဲ့ pointer။ ပုံမှန် `0` ထည့်ထားတဲ့ variable ရဲ့ လိပ်စာ ပေး |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSAOVERLAPPED | Async လက်ခံဖို့ overlapped struct။ Blocking ဆို `NULL` |
| lpCompletionRoutine | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPWSAOVERLAPPED_COMPLETION_ROUTINE | ရပြီးရင် ခေါ်မယ့် function။ မလိုရင် `NULL` |

## Values

**[flags (MSG_*) Values →](/gwapi/api/wsarecv/values/)**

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
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **Flags** | ရွေးချယ်စရာတွေကို bit တစ်ခုချင်းနဲ့ ဖွင့်/ပိတ် သတ်မှတ်တာ။ `|` (OR) နဲ့ ပေါင်းပေးရတယ်၊ ဥပမာ `GENERIC_READ | GENERIC_WRITE` |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR`။ Overlapped မှာ `WSAGetLastError()` က `WSA_IO_PENDING` ဆိုရင် စတင်ပြီးပြီ၊ ပြီးဖို့ စောင့်ရုံပဲ။ တခြား error ဆိုမှ တကယ်ကျတာ။

## Example

```c
char buf[4096];
WSABUF wbuf = { sizeof(buf), buf };
DWORD got = 0, flags = 0;
if (WSARecv(s, &wbuf, 1, &got, &flags, NULL, NULL) == SOCKET_ERROR) {
    printf("fail: %d\n", WSAGetLastError());
} else if (got == 0) {
    /* တစ်ဖက်က ပိတ်သွားပြီ */
}
// got byte ရတယ် — လိုသေးရင် loop နဲ့ စုဖတ်
```


## Malicious usage

**Attacker view** — **Technique — C2 အမိန့်လက်ခံခြင်း (MITRE ATT&CK T1071) နဲ့ tool ချယူခြင်း (T1105)။** `WSARecv` က overlapped ပုံစံနဲ့ data လက်ခံတဲ့ function ဖြစ်လို့ malware က တိုက်ခိုက်သူရဲ့ အမိန့်တွေကို စောင့်ယူတဲ့နေရာမှာ သုံးတယ်။ Async ဖြစ်လို့ အမိန့်စောင့်နေရင်း တခြားအလုပ်လည်း လုပ်နေနိုင်တယ်။ နောက်အဆင့် payload ဒါမှမဟုတ် hacking tool ကိုလည်း ဒီလမ်းကနေ ချယူပြီး memory ထဲမှာပဲ run တတ်လို့ disk ပေါ်မှာ ဖိုင်မကျန်တာလည်း ရှိတယ်။

**Defender view** — Sysmon Event ID 3 (NetworkConnect) ပြီးနောက် Event ID 1 (ProcessCreate) ဒါမှမဟုတ် Event ID 11 (FileCreate) နဲ့ executable အသစ် ပေါ်လာတဲ့ ဆက်စပ်မှုကို ကြည့်ပါ။ Proxy log မှာ download ပမာဏနဲ့ မသိတဲ့ destination တွေကိုလည်း စစ်ပါ။

Defense — download တွေကို proxy မှာ စစ်ဆေးပြီး မသိတဲ့ source က executable run တာကို application control နဲ့ တားထားပါ။
