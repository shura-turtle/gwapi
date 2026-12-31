---
name: FindFirstFileExW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Folder ထဲက ဖိုင်တွေကို pattern နဲ့ စရှာတဲ့ အဆင့်မြင့် version — ရှာပုံနဲ့ flag တွေ ရွေးလို့ရတယ်။
why_use: >-
  ဖိုင်အများကြီးရှိတဲ့ folder မှာ မြန်မြန်ရှာဖို့ (FindExInfoBasic + large fetch)၊ folder တွေပဲ ရှာဖို့ သုံးတယ်။
related: [FindFirstFileW, FindNextFileW, GetFileAttributesExW]
pitfalls:
  - "ပြန်ရတဲ့ handle ကို FindClose နဲ့ ပိတ်ရတယ် — CloseHandle မဟုတ်ဘူး။"
  - "FindExInfoBasic သုံးရင် short name (8.3) မရဘူး — အဲဒါက မြန်တဲ့ အကြောင်းရင်းပဲ။"
keywords: [find file, search, enumerate, FindFirstFileExA]
last_updated: "2026-12-31"
---

## Prototype

```c
HANDLE FindFirstFileExW(
  LPCWSTR            lpFileName,
  FINDEX_INFO_LEVELS fInfoLevelId,
  LPVOID             lpFindFileData,
  FINDEX_SEARCH_OPS  fSearchOp,
  LPVOID             lpSearchFilter,
  DWORD              dwAdditionalFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | ရှာမယ့် pattern (ဥပမာ `C:\data\*.txt`) |
| fInfoLevelId | <span class="sal sal-in">[in]</span> | FINDEX_INFO_LEVELS | ပြန်ပေးမယ့် အချက်အလက် အမျိုးအစား |
| lpFindFileData | <span class="sal sal-out">[out]</span> | LPVOID | ပထမဆုံး တွေ့တဲ့ဖိုင် အချက်အလက် (`WIN32_FIND_DATAW`) |
| fSearchOp | <span class="sal sal-in">[in]</span> | FINDEX_SEARCH_OPS | ရှာပုံ — နာမည်ပဲ၊ folder ပဲ စသဖြင့် |
| lpSearchFilter | <span class="sal sal-reserved">[reserved]</span> | LPVOID | `NULL` ပဲ ပေးရတယ် |
| dwAdditionalFlags | <span class="sal sal-in">[in]</span> | DWORD | `FIND_FIRST_EX_*` flag များ |

## Values

**[fInfoLevelId, fSearchOp, dwAdditionalFlags Values →](/gwapi/api/findfirstfileexw/values/)**

## Terms

### Handle အသေးစိတ်

ပြန်ရတဲ့ handle — search handle။ ရတဲ့နေရာ: ဒီ API ကိုယ်တိုင်။ FindNextFileW မှာ သုံးပြီး FindClose နဲ့ ပိတ် (CloseHandle မဟုတ်)။ အမျိုးအစား ရောသုံးလို့မရဘူး။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `FINDEX_INFO_LEVELS` | ရှာရင် ပြန်ပေးမယ့် အချက်အလက် အမျိုးအစား ရွေးတဲ့ enum |
| `LPVOID` | ဘယ် type မှန်း မသတ်မှတ်ထားတဲ့ လိပ်စာ — ကိုယ်ပေးတဲ့ struct/data ကို ညွှန်တယ် |
| `FINDEX_SEARCH_OPS` | ရှာပုံ ရွေးတဲ့ enum — နာမည်ပဲ၊ folder ပဲ စသဖြင့် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |

## Return value

အောင်မြင်ရင် search handle (FindNextFileW / FindClose မှာ သုံး)၊ ကျရင် `INVALID_HANDLE_VALUE` + `GetLastError()`။

## Example

```c
WIN32_FIND_DATAW fd;
HANDLE h = FindFirstFileExW(L"C:\\data\\*.txt", FindExInfoBasic, &fd,
                            FindExSearchNameMatch, NULL, FIND_FIRST_EX_LARGE_FETCH);
if (h != INVALID_HANDLE_VALUE) { /* fd သုံး၊ ပြီးရင် FindClose(h) */ }
```

## Malicious usage

**Attacker view** — Folder ထဲက ဖိုင်အကုန် စာရင်းပြုပြီး data စုဆောင်းဖို့၊ encrypt မယ့် ဖိုင်တွေ ရွေးဖို့ ransomware/malware က သုံးတယ် (T1083 / T1486)။

**Defender view** — user folder အများကြီးကို အမြန် လှည့်ရှာနေတဲ့ process ပါ။

Defense — ဖိုင်စာရင်း အစုလိုက် ယူတာကို EDR နဲ့ စောင့်ကြည့်ပြီး backup ကို offline ထားပါ။
