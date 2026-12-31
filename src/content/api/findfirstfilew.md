---
name: FindFirstFileW
dll: kernel32.dll
header: fileapi.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  Folder တစ်ခုထဲက ဖိုင်စာရင်း စရှာတာ။ Pattern နဲ့ ကိုက်တဲ့ ပထမဆုံးဖိုင်ကို ပြန်ပေးပြီး
  search handle တစ်ခုရတယ် — နောက်ဖိုင်တွေကို FindNextFileW နဲ့ ဆက်ယူရတယ်။
why_use: >-
  Folder ထဲ ဘာဖိုင်တွေရှိလဲ စာရင်းလုပ်တာ၊ *.txt လိုမျိုး အမျိုးအစားတူ ဖိုင်တွေ ရှာတာ။
  File explorer၊ backup tool တွေ ဒါနဲ့ပဲ စာရင်းဆွဲတယ်။
related: [FindNextFileW, CreateDirectoryW, GetFileAttributesW, CloseHandle]
pitfalls:
  - "ကျရင် NULL မဟုတ်ဘူး — INVALID_HANDLE_VALUE ပြန်တယ်။ CreateFileW လိုပဲ သတိထား။"
  - "ရလာတဲ့ handle ကို CloseHandle မဟုတ်ဘူး — FindClose နဲ့ ပိတ်ရတယ်။"
  - "စာရင်းထဲမှာ '.' နဲ့ '..' ဆိုတဲ့ entry နှစ်ခု အမြဲပါတတ်တယ် — ကျော်ပစ်ရတယ်။"
  - "Folder ဖြစ်မဖြစ် dwFileAttributes မှာ FILE_ATTRIBUTE_DIRECTORY ပါမပါ စစ်ရတယ်။"
keywords: [find, ရှာ, list, folder, wildcard, FindFirstFileA, WIN32_FIND_DATA]
last_updated: "2026-12-30"
---

## Prototype

```c
HANDLE FindFirstFileW(
  LPCWSTR            lpFileName,
  LPWIN32_FIND_DATAW lpFindFileData
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | ရှာမယ့် pattern။ ဥပမာ `L"C:\\data\\*.txt"`၊ အကုန်ဆိုရင် `L"C:\\data\\*"` |
| lpFindFileData | <span class="sal sal-out">[out]</span> | LPWIN32_FIND_DATAW | ပထမဆုံးဖိုင်ရဲ့ အချက်အလက် ပြန်ထည့်ပေးတယ် — နာမည် (`cFileName`)၊ အရွယ်အစား၊ attribute တွေ |

## Values

**[FILE_ATTRIBUTE_* Values →](/gwapi/api/findfirstfilew/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |

## Return value

အောင်မြင်ရင် search handle၊ ကျရင် `INVALID_HANDLE_VALUE` + `GetLastError()`။ ကိုက်တဲ့ဖိုင် မရှိရင် `ERROR_FILE_NOT_FOUND` (2)။

## Example

```c
WIN32_FIND_DATAW fd;
HANDLE h = FindFirstFileW(L"C:\\data\\*.txt", &fd);
if (h == INVALID_HANDLE_VALUE) {
    printf("none: %lu\n", GetLastError());
    return 1;
}
do {
    printf("%ls\n", fd.cFileName);
} while (FindNextFileW(h, &fd));
FindClose(h);
```

## Malicious usage

**Attacker view** — Folder ထဲက ဖိုင်စာရင်း ကြည့်တဲ့ API ဖြစ်လို့ ransomware က encrypt လုပ်မယ့် ဖိုင်တွေ ရှာဖွေတဲ့ အဆင့်မှာ အဓိက သုံးတယ်၊ data ခိုးမယ့်သူကလည်း စိတ်ဝင်စားတဲ့ စာရွက်စာတမ်း ရှာတဲ့ နေရာမှာ သုံးတယ် (File and Directory Discovery, T1083)။ ဒါဟာ တိုက်ခိုက်မှု မစခင် ပတ်ဝန်းကျင်ကို စူးစမ်းတဲ့ ပုံစံပါ။

**Defender view** — ပုံမှန် program မဟုတ်ဘဲ user folder တွေ၊ network share တွေကို အကျယ်တဝင့် လှည့်ပတ်ကြည့်နေတဲ့ process မျိုး၊ Security Event 4663 (audit ဖွင့်ထားရင်) ပါ။ တစ်ခုတည်းနဲ့ မဆုံးဖြတ်ဘဲ နောက်ဆက်တွဲ ဖိုင်ပြောင်းလဲမှုတွေနဲ့ တွဲကြည့်ရပါတယ်။

Defense — least privilege အတိုင်း ဖိုင်ဝင်ခွင့် ကန့်သတ်ထားပြီး share enumeration ကို စောင့်ကြည့်ပါ။
