---
name: WSASetLastError
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  ဒီ thread ရဲ့ Winsock error code ကို ကိုယ်တိုင် သတ်မှတ်ပေးတာ။ နောက်မှ `WSAGetLastError()` ခေါ်ရင် ဒီ code ပဲ ပြန်ရမယ်။
why_use: >-
  ကိုယ့် library/function ထဲမှာ error ဖြစ်တဲ့အခါ ခေါ်တဲ့သူက `WSAGetLastError()` နဲ့ စစ်လို့ရအောင် code ထားပေးချင်ရင် သုံးတယ်။ သာမန် program တွေမှာ သိပ်မလိုဘူး။
related: [WSAGetLastError, socket]
pitfalls:
  - "Error code က thread တစ်ခုချင်းစီအတွက် သီးသန့်ပဲ — ဒီ thread မှာ သတ်မှတ်တာ တခြား thread ကို မထိဘူး။"
  - "သတ်မှတ်ထားတဲ့ code က နောက် Winsock function တစ်ခုခု ကျရင် အသစ်နဲ့ အစားထိုးခံရမယ်။"
  - "Winsock error အတွက်ပဲ သုံး — သာမန် Windows error ဆိုရင် SetLastError() သုံး။"
keywords: [wsasetlasterror, error code သတ်မှတ်, winsock error]
last_updated: "2026-12-30"
---

## Prototype

```c
void WSAAPI WSASetLastError(
  int iError
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| iError | <span class="sal sal-in">[in]</span> | int | သတ်မှတ်မယ့် error code။ ဥပမာ `WSAEINVAL`၊ `WSAECONNREFUSED` |

## Values

**[WSA error code အကုန် Values →](/gwapi/api/wsasetlasterror/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |

## Return value

ဘာမှ ပြန်မပေးဘူး (`void`)။ သတ်မှတ်ထားတဲ့ code ကို `WSAGetLastError()` နဲ့ ပြန်ဖတ်လို့ရတယ်။

## Example

```c
// ကိုယ့် function ထဲမှာ error ထားပေးတာ
if (s == INVALID_SOCKET) {
    WSASetLastError(WSAEINVAL);
    return SOCKET_ERROR;
}
// ခေါ်တဲ့သူက WSAGetLastError() နဲ့ စစ်လို့ရပြီ
```
