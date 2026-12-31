---
name: WSABUF
header: winsock2.h
summary: >-
  Winsock overlapped I/O အတွက် buffer တစ်ခု (pointer + length)။
related: [WSASend, WSARecv, WSASendTo, WSARecvFrom]
last_updated: "2026-12-31"
---

WSASend/WSARecv က WSABUF array လက်ခံတယ် — scatter-gather I/O လုပ်လို့ရတယ် (header နဲ့ body ကို ကူးစရာမလိုဘဲ တစ်ခါတည်း ပို့တာ)။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _WSABUF {
  ULONG len;
  CHAR *buf;
} WSABUF;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `len` | ULONG | Buffer အရွယ် (byte) |
| `buf` | CHAR* | Data ကို ညွှန်တဲ့ pointer |

## Pitfalls (သတိထားစရာ)

- Overlapped operation မပြီးမချင်း buf ကို မလွှတ်ရ/မပြင်ရဘူး။
- WSARecv မှာ len က capacity — တကယ်ရတဲ့ byte က completion က ပြောတယ်။
