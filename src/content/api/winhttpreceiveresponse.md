---
name: WinHttpReceiveResponse
dll: winhttp.dll
header: winhttp.h
category: network
status: documented
min_windows: Windows XP SP1+
summary: >-
  Request ပို့ပြီးနောက် server response ရဲ့ header တွေ စလက်ခံတာ။ ဒါမခေါ်ဘဲ body ဖတ်လို့မရဘူး။
why_use: >-
  WinINet နဲ့ အဓိကကွာတဲ့နေရာ — WinHTTP မှာ send နဲ့ receive က သီးခြား အဆင့်နှစ်ခု။
related: [WinHttpSendRequest, WinHttpQueryHeaders, WinHttpReadData]
pitfalls:
  - "Redirect / auth challenge (401/407) ကို ဒီအဆင့်မှာ သိရတယ် — status code ကို WinHttpQueryHeaders နဲ့ စစ်ပြီးမှ body ဖတ်။"
  - "Async mode မှာ ဒါက ချက်ချင်း ပြန်လာပြီး header ရရင် callback လာတယ်။"
keywords: [winhttp, response လက်ခံ, header]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL WinHttpReceiveResponse(
  HINTERNET hRequest,
  LPVOID    lpReserved
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hRequest | <span class="sal sal-in">[in]</span> | HINTERNET | Request handle — WinHttpOpenRequest ကရတာ၊ send လုပ်ပြီးသား ဖြစ်ရမယ် |
| lpReserved | <span class="sal sal-reserved">[reserved]</span> | LPVOID | အမြဲ NULL ပေးရတယ် (reserved) |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HINTERNET` | WinHTTP session/connection/request ရဲ့ handle။ ပိတ်ရင် WinHttpCloseHandle |
| `LPVOID` | ဘာအမျိုးအစားမဆို ညွှန်နိုင်တဲ့ လိပ်စာ (pointer)။ Data buffer ပေးတဲ့နေရာမှာ သုံးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
WinHttpSendRequest(req, WINHTTP_NO_ADDITIONAL_HEADERS, 0,
    WINHTTP_NO_REQUEST_DATA, 0, 0, 0);
if (!WinHttpReceiveResponse(req, NULL))
    printf("recv fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — **Technique — C2 response / payload staging (MITRE ATT&CK T1071.001)။** C2 server ရဲ့ အမိန့်နဲ့ နောက်ထပ် payload က ဒီအဆင့်ကနေ စဝင်လာတယ်။ Status code စစ်ပြီး 200 ရမှ body ဖတ်တဲ့ pattern က beacon code မှာ အတွေ့များတယ်။

**Defender view** — မသိတဲ့ host ကနေ response လက်ခံပြီး ချက်ချင်း memory execute / file ရေးတဲ့ process တွေကို စစ်ပါ။

Defense — proxy log မှာ destination reputation စစ်ပြီး download-to-execute chain ကို EDR နဲ့ စောင့်ကြည့်ပါ။
