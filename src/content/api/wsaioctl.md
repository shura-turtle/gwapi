---
name: WSAIoctl
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  Socket ရဲ့ အထူးအပြုအမူတွေကို control code နဲ့ ခိုင်းတာ။ Nonblocking ပြောင်းတာ၊ network traffic အကုန်ဖမ်းတာလို ကိစ္စတွေမှာ သုံးတယ်။
why_use: >-
  ပုံမှန် API တွေနဲ့ မရတဲ့ socket setting/လုပ်ဆောင်ချက်လိုရင် သုံးတယ်။ ဥပမာ `FIONBIO` နဲ့ nonblocking ပြောင်းတာ၊ `SIO_RCVALL` နဲ့ packet ဖမ်းတာ။
related: [WSASocketW, socket, WSAEventSelect, WSAGetLastError]
pitfalls:
  - "SIO_RCVALL က admin အခွင့်အရေး လိုတယ်၊ ပြီးတော့ raw socket မှာ သုံးရတယ် — သာမန် user နဲ့ run ရင် ကျမယ်။"
  - "Control code တစ်ခုချင်းစီက input/output buffer ပုံစံ မတူဘူး — code အလိုက် သေချာစစ်၊ မှားရင် ကျတတ်တယ်။"
  - "Overlapped မှာ WSA_IO_PENDING ပြန်တာ ကျတာ မဟုတ်ဘူး — လုပ်နေဆဲပဲ။"
keywords: [wsaioctl, ioctl, fionbio, nonblocking, sio_rcvall, packet capture]
last_updated: "2026-12-30"
---

## Prototype

```c
int WSAAPI WSAIoctl(
  SOCKET                             s,
  DWORD                              dwIoControlCode,
  LPVOID                             lpvInBuffer,
  DWORD                              cbInBuffer,
  LPVOID                             lpvOutBuffer,
  DWORD                              cbOutBuffer,
  LPDWORD                            lpcbBytesReturned,
  LPWSAOVERLAPPED                    lpOverlapped,
  LPWSAOVERLAPPED_COMPLETION_ROUTINE lpCompletionRoutine
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| s | <span class="sal sal-in">[in]</span> | SOCKET | ထိန်းချင်တဲ့ socket |
| dwIoControlCode | <span class="sal sal-in">[in]</span> | DWORD | Control code။ ဥပမာ `FIONBIO`၊ `SIO_RCVALL`၊ `SIO_KEEPALIVE_VALS` |
| lpvInBuffer | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | Code ကို ပေးမယ့် input data။ မလိုရင် `NULL` |
| cbInBuffer | <span class="sal sal-in">[in]</span> | DWORD | Input buffer အရွယ်အစား (byte) |
| lpvOutBuffer | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPVOID | အဖြေ လက်ခံမယ့် buffer။ မလိုရင် `NULL` |
| cbOutBuffer | <span class="sal sal-in">[in]</span> | DWORD | Output buffer အရွယ်အစား (byte) |
| lpcbBytesReturned | <span class="sal sal-out">[out]</span> | LPDWORD | Output မှာ တကယ်ရတဲ့ byte အရေအတွက် ပြန်ပေးတယ် |
| lpOverlapped | <span class="sal sal-inout">[in, out]</span> <span class="sal sal-optional">[optional]</span> | LPWSAOVERLAPPED | Async လုပ်ဖို့ overlapped struct။ Blocking ဆို `NULL` |
| lpCompletionRoutine | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPWSAOVERLAPPED_COMPLETION_ROUTINE | ပြီးရင် ခေါ်မယ့် function။ မလိုရင် `NULL` |

## Values

**[dwIoControlCode (SIO_*) Values →](/gwapi/api/wsaioctl/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `SOCKET` | Network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle နဲ့ ဆင်ပေမဲ့ handle မဟုတ် — ပိတ်ရင် closesocket သုံးရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `LPDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| `LPWSAOVERLAPPED` | Winsock async I/O struct ရဲ့ လိပ်စာ |
| `LPWSAOVERLAPPED_COMPLETION_ROUTINE` | Async I/O ပြီးရင် Windows က ပြန်ခေါ်ပေးမယ့် ကိုယ့် function (callback) ရဲ့ လိပ်စာ |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `u_long` | 32-bit အပေါင်းကိန်း — IP address မှာ သုံးတယ် |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ ဥပမာ PROCESS_INFORMATION ထဲမှာ handle နဲ့ PID ပါတယ်။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **Socket** | network ချိတ်ဆက်မှုရဲ့ နံပါတ်။ Handle မဟုတ်၊ closesocket နဲ့ ပိတ်ရတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `0`၊ ကျရင် `SOCKET_ERROR`။ အကြောင်းရင်း `WSAGetLastError()` နဲ့ စစ်။ Overlapped မှာ `WSA_IO_PENDING` ဆိုရင် လုပ်နေဆဲ။

## Example

```c
// Socket ကို nonblocking ပြောင်းတာ
u_long on = 1;
DWORD returned = 0;
if (WSAIoctl(s, FIONBIO, &on, sizeof(on),
             NULL, 0, &returned, NULL, NULL) == SOCKET_ERROR) {
    printf("fail: %d\n", WSAGetLastError());
}
// on = 0 ဆိုရင် blocking ပြန်ဖြစ်တယ်
```
