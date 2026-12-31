---
name: SetFileTime
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖွင့်ထားတဲ့ ဖိုင်ရဲ့ ဖန်တီး/ဖွင့်/ပြင် အချိန်တွေကို ကိုယ်လိုချင်တဲ့ အချိန်နဲ့ ပြောင်းတာ။
why_use: >-
  Archive ဖြည်တဲ့အခါ မူရင်းအချိန် ပြန်ထားဖို့၊ sync လုပ်တဲ့အခါ အချိန်တူအောင် လုပ်ဖို့ သုံးတယ်။
related: [GetFileTime, SetFileAttributesW, GetFileAttributesExW]
pitfalls:
  - "မပြောင်းချင်တဲ့ အချိန်အတွက် `NULL` ပေး။ အကုန် `NULL` ဆိုရင် ဘာမှ မပြောင်းဘူး။"
  - "ဖိုင်ကို write အခွင့်နဲ့ ဖွင့်ထားဖို့ လိုတယ် — read-only handle ဆို ကျမယ်။"
keywords: [file time, timestamp, timestomp, FILETIME]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL SetFileTime(
  HANDLE         hFile,
  const FILETIME *lpCreationTime,
  const FILETIME *lpLastAccessTime,
  const FILETIME *lpLastWriteTime
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hFile | <span class="sal sal-in">[in]</span> | HANDLE | ဖွင့်ထားတဲ့ ဖိုင်ရဲ့ handle (write အခွင့် လို) |
| lpCreationTime | <span class="sal sal-in">[in]</span> | const FILETIME* | ဖန်တီးချိန် အသစ်၊ မပြောင်းရင် `NULL` |
| lpLastAccessTime | <span class="sal sal-in">[in]</span> | const FILETIME* | နောက်ဆုံး ဖွင့်ချိန် အသစ်၊ မပြောင်းရင် `NULL` |
| lpLastWriteTime | <span class="sal sal-in">[in]</span> | const FILETIME* | နောက်ဆုံး ပြင်ချိန် အသစ်၊ မပြောင်းရင် `NULL` |

## Values

**[FILETIME Values →](/gwapi/api/setfiletime/values/)**

## Terms

### Handle အသေးစိတ်

hFile — ဖိုင် handle။ ရတဲ့နေရာ: CreateFileW (GENERIC_WRITE / FILE_WRITE_ATTRIBUTES အခွင့် လို)။ အမျိုးအစား ရောသုံးလို့မရဘူး၊ သုံးပြီးရင် CloseHandle နဲ့ ပိတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `const FILETIME*` | FILETIME struct ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
FILETIME t; /* t ကို လိုချင်တဲ့ အချိန်နဲ့ ဖြည့်ထား */
if (!SetFileTime(hFile, NULL, NULL, &t))
    printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — ဒါက timestomping ရဲ့ အဓိက API ပဲ (T1070.006) — malware ဖိုင်ရဲ့ အချိန်ကို system ဖိုင်ဟောင်းတစ်ခုနဲ့ တူအောင် ပြောင်းပြီး forensic timeline ကို လှည့်စားတယ်။

**Defender view** — $STANDARD_INFORMATION နဲ့ $FILE_NAME အချိန်တွေ မတူတာ၊ USN journal မှာ အချိန်ပြောင်းတဲ့ မှတ်တမ်းပါ။

Defense — ဖိုင်အချိန်တစ်ခုတည်းနဲ့ timeline မဆွဲဘဲ MFT အချိန်အကုန် တွဲကြည့်ပါ။
