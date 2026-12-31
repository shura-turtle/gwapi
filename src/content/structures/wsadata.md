---
name: WSADATA
header: winsock2.h
summary: >-
  WSAStartup က ပြန်ပေးတဲ့ Winsock version နဲ့ အချက်အလက် struct။
related: [WSAStartup, WSACleanup]
last_updated: "2026-12-31"
---

Winsock သုံးခင် WSAStartup(MAKEWORD(2,2), &wsa) ခေါ်ရပြီး ဒီထဲကို version စသည် ရေးပေးတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct WSAData {
  WORD   wVersion;
  WORD   wHighVersion;
  unsigned short iMaxSockets;
  unsigned short iMaxUdpDg;
  char   *lpVendorInfo;
  char   szDescription[WSADESCRIPTION_LEN+1];   // 257
  char   szSystemStatus[WSASYS_STATUS_LEN+1];   // 129
} WSADATA;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `wVersion` | WORD | ရတဲ့ Winsock version (တောင်းထားတာနဲ့ ကိုက်ရမယ်) |
| `wHighVersion` | WORD | DLL က support လုပ်တဲ့ အမြင့်ဆုံး version |
| `iMaxSockets` | unsigned short | ခေတ်ဟောင်း field — လျစ်လျူရှု |
| `iMaxUdpDg` | unsigned short | ခေတ်ဟောင်း field — လျစ်လျူရှု |
| `lpVendorInfo` | char* | ခေတ်ဟောင်း field — လျစ်လျူရှု |
| `szDescription` | char[257] | Winsock implementation ဖော်ပြချက် စာသား |
| `szSystemStatus` | char[129] | System status စာသား |

## Pitfalls (သတိထားစရာ)

- WSAStartup မခေါ်ဘဲ socket သုံးရင် WSANOTINITIALISED (10093) ကျတယ်။
- ပြီးရင် WSACleanup ခေါ်ရတယ် — startup တစ်ခါအတွက် cleanup တစ်ခါ။
