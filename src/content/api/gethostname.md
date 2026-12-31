---
name: gethostname
dll: ws2_32.dll
header: winsock2.h
category: network
status: documented
min_windows: Windows XP+
summary: >-
  ကိုယ့် computer ရဲ့ နာမည်ကို ယူတာ။ IP address မဟုတ်ဘူး — စက်နာမည် စာသားပဲ ပြန်တယ်။
why_use: >-
  Log မှာ ဘယ်စက်က run နေလဲ မှတ်ချင်ရင်၊ ဒါမှမဟုတ် စက်နာမည်ကို ပြချင်ရင် သုံးတယ်။ IP လိုချင်ရင် ဒီနာမည်ကို getaddrinfo နဲ့ ထပ်ပြောင်းရတယ်။
related: [WSAStartup, getaddrinfo]
pitfalls:
  - "WSAStartup() အရင်ခေါ်ရတယ် — မခေါ်ဘဲ သုံးရင် ကျတယ်။"
  - "ပြန်ရတာ IP မဟုတ်ဘူး၊ domain အပြည့်အစုံ (FQDN) ဖြစ်မယ်လို့လည်း မသေချာဘူး။"
  - "Buffer သေးလွန်းရင် ကျတယ် — 256 byte လောက် ပေးထားတာ စိတ်ချရတယ်။"
keywords: [hostname, စက်နာမည်, computer name]
last_updated: "2026-12-30"
---

## Prototype

```c
int gethostname(
  char *name,
  int  namelen
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| name | <span class="sal sal-out">[out]</span> | char* | စက်နာမည် ထည့်ပေးမယ့် buffer |
| namelen | <span class="sal sal-in">[in]</span> | int | Buffer အရွယ်အစား (byte) |






## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

အောင်မြင်ရင် `0`၊ buffer ထဲမှာ null-terminated စက်နာမည် ရတယ်။ ကျရင် `SOCKET_ERROR` ပြန်ပြီး `WSAGetLastError()` စစ်ရတယ်။

## Example

```c
char name[256];
if (gethostname(name, sizeof(name)) == 0) {
    printf("host: %s\n", name);
} else {
    printf("fail: %d\n", WSAGetLastError());
}
```
