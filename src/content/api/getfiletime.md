---
name: GetFileTime
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖွင့်ထားတဲ့ ဖိုင် handle ကနေ ဖန်တီးချိန်၊ နောက်ဆုံး ဖွင့်ချိန်၊ နောက်ဆုံး ပြင်ချိန် ၃ ခုကို မေးတာ။
why_use: >-
  Backup/sync program တွေက ဖိုင်ပြောင်းသွားလား အချိန်နဲ့ စစ်ဖို့ သုံးတယ်။
related: [SetFileTime, GetFileAttributesExW, FindFirstFileW]
pitfalls:
  - "အချိန်တွေက UTC FILETIME — ပြချင်ရင် FileTimeToSystemTime / local time ပြောင်းရတယ်။"
  - "မလိုတဲ့ အချိန်အတွက် `NULL` ပေးလို့ရတယ်။"
keywords: [file time, timestamp, FILETIME]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL GetFileTime(
  HANDLE     hFile,
  LPFILETIME lpCreationTime,
  LPFILETIME lpLastAccessTime,
  LPFILETIME lpLastWriteTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | ဖွင့်ထားတဲ့ ဖိုင်ရဲ့ handle |
| lpCreationTime | <span class="sal sal-out">[out]</span> | LPFILETIME | ဖန်တီးချိန် ထည့်ပေးမယ့်နေရာ၊ မလိုရင် `NULL` |
| lpLastAccessTime | <span class="sal sal-out">[out]</span> | LPFILETIME | နောက်ဆုံး ဖွင့်ချိန်၊ မလိုရင် `NULL` |
| lpLastWriteTime | <span class="sal sal-out">[out]</span> | LPFILETIME | နောက်ဆုံး ပြင်ချိန်၊ မလိုရင် `NULL` |

## Values

**[FILETIME Values →](/gwapi/api/getfiletime/values/)**

## Terms

### Handle အသေးစိတ်

hFile — ဖိုင် handle။ ရတဲ့နေရာ: CreateFileW။ အချိန်ဖတ်ဖို့ အထူး အခွင့် မလိုသလောက် ဖြစ်ပေမယ့် handle က ဖိုင် handle ပဲ ဖြစ်ရမယ်။ အမျိုးအစား ရောသုံးလို့မရဘူး၊ သုံးပြီးရင် CloseHandle နဲ့ ပိတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPFILETIME` | FILETIME struct ရဲ့ လိပ်စာ — အချိန်အဖြေ ထည့်ပေးတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
FILETIME write;
if (GetFileTime(hFile, NULL, NULL, &write))
    printf("write: %lu %lu\n", write.dwHighDateTime, write.dwLowDateTime);
```

## Malicious usage

**Attacker view** — Timestomping မလုပ်ခင် မူရင်းဖိုင်ရဲ့ အချိန်တွေကို မှတ်ထားဖို့၊ ဒါမှမဟုတ် ပစ်မှတ်ဖိုင် အသစ်/အဟောင်း စစ်ဖို့ သုံးတယ် (T1070.006 နဲ့ ဆက်စပ်)။

**Defender view** — Defense — ဖိုင်အချိန်ကိုပဲ မယုံဘဲ MFT/USN journal လို တခြား အထောက်အထားနဲ့ တွဲစစ်ပါ။
