---
name: CreateSymbolicLinkW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows Vista+
summary: >-
  ဖိုင်/folder တစ်ခုဆီ ညွှန်တဲ့ symbolic link (shortcut လို ဒါပေမယ့် system အဆင့်) ဖန်တီးတာ။
why_use: >-
  Version folder တွေကို `latest` ဆိုတဲ့ နာမည်တစ်ခုတည်းနဲ့ ညွှန်ထားဖို့၊ နေရာမရွှေ့ဘဲ လမ်းကြောင်း ပြောင်းဖို့ သုံးတယ်။
related: [CreateDirectoryW, DeleteFileW, GetFileAttributesW]
pitfalls:
  - "ပုံမှန်အားဖြင့် admin အခွင့် ဒါမှမဟုတ် Developer Mode လိုတယ် — မရှိရင် ERROR_PRIVILEGE_NOT_HELD ကျမယ်။"
  - "Folder ဆီ link လုပ်ရင် SYMBOLIC_LINK_FLAG_DIRECTORY ထည့်ရတယ် — မထည့်ရင် link ပျက်နေမယ်။"
keywords: [symlink, symbolic link, CreateSymbolicLinkA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOLEAN CreateSymbolicLinkW(
  LPCWSTR lpSymlinkFileName,
  LPCWSTR lpTargetFileName,
  DWORD   dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpSymlinkFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | ဖန်တီးမယ့် link ရဲ့ လမ်းကြောင်း |
| lpTargetFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | Link ညွှန်မယ့် ပစ်မှတ် လမ်းကြောင်း |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `SYMBOLIC_LINK_FLAG_*` flag များ |

## Values

**[dwFlags, အဓိက error များ Values →](/gwapi/api/createsymboliclinkw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |

## Return value

အောင်မြင်ရင် `TRUE` (BOOLEAN)၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
if (!CreateSymbolicLinkW(L"C:\\data\\latest", L"C:\\data\\v2",
                         SYMBOLIC_LINK_FLAG_DIRECTORY))
    printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — Symlink ကို privileged program ကို လှည့်စားပြီး သူမရေးသင့်တဲ့ နေရာမှာ ရေးစေတဲ့ link-following တိုက်ခိုက်မှုမှာ သုံးတယ် — ဥပမာ temp folder ထဲ link ထားပြီး installer က အဲဒီနေရာ ရေးမိအောင် လုပ်တာ။

**Defender view** — Defense — privileged program တွေက ရေးခင် reparse point ဟုတ်မဟုတ် စစ်ပြီး user ရေးလို့ရတဲ့ folder မှာ မရေးပါနဲ့။
