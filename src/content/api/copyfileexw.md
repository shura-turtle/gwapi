---
name: CopyFileExW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖိုင်ကူးတာကို progress ပြနိုင်ပြီး ကြားမှာ ရပ်လို့ရတဲ့ ပုံစံနဲ့ လုပ်တာ — CopyFileW ရဲ့ အဆင့်မြင့် version။
why_use: >-
  ဖိုင်ကြီးကူးတဲ့အခါ progress bar ပြဖို့၊ cancel ခလုတ် ပေးဖို့ သုံးတယ်။
related: [CopyFileW, MoveFileExW, DeleteFileW]
pitfalls:
  - "Callback ကို `NULL` ပေးရင် progress မရဘူး — CopyFileW နဲ့ အတူတူပဲ ဖြစ်သွားမယ်။"
  - "Cancel လုပ်ရင် မပြီးသေးတဲ့ ဖိုင်ပိုင်း ကျန်နိုင်တယ် — COPY_FILE_FAIL_IF_EXISTS စတဲ့ flag တွေ သေချာရွေး။"
keywords: [copy, progress, cancel, CopyFileExA]
last_updated: "2026-12-31"
---

## Prototype

```c
BOOL CopyFileExW(
  LPCWSTR            lpExistingFileName,
  LPCWSTR            lpNewFileName,
  LPPROGRESS_ROUTINE lpProgressRoutine,
  LPVOID             lpData,
  LPBOOL             pbCancel,
  DWORD              dwCopyFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpExistingFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | မူရင်းဖိုင် လမ်းကြောင်း |
| lpNewFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | မိတ္တူသွားမယ့် လမ်းကြောင်း |
| lpProgressRoutine | <span class="sal sal-in">[in]</span> | LPPROGRESS_ROUTINE | Progress အကြောင်းကြားမယ့် callback၊ မလိုရင် `NULL` |
| lpData | <span class="sal sal-in">[in]</span> | LPVOID | Callback ကို ဒီအတိုင်း ပေးလိုက်မယ့် ကိုယ့် data |
| pbCancel | <span class="sal sal-inout">[in, out]</span> | LPBOOL | `TRUE` ဖြစ်သွားရင် ကူးတာ ရပ်တယ်။ မလိုရင် `NULL` |
| dwCopyFlags | <span class="sal sal-in">[in]</span> | DWORD | `COPY_FILE_*` flag များ |

## Values

**[dwCopyFlags Values →](/gwapi/api/copyfileexw/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `LPPROGRESS_ROUTINE` | Progress အကြောင်းကြားဖို့ ကိုယ်ရေးထားတဲ့ function ရဲ့ လိပ်စာ (callback) |
| `LPVOID` | ဘယ် type မှန်း မသတ်မှတ်ထားတဲ့ လိပ်စာ — ကိုယ်ပေးတဲ့ struct/data ကို ညွှန်တယ် |
| `LPBOOL` | BOOL ရဲ့ လိပ်စာ — API က ဖတ်လည်းဖတ်၊ ပြောင်းလည်းပြောင်းနိုင်တယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင်/cancel လုပ်ရင် `FALSE` + `GetLastError()` (cancel ဆိုရင် `ERROR_REQUEST_ABORTED`)။

## Example

```c
BOOL cancel = FALSE;
if (!CopyFileExW(L"C:\\data\\big.iso", L"D:\\big.iso", NULL, NULL, &cancel, 0))
    printf("fail: %lu\n", GetLastError());
```

## Malicious usage

**Attacker view** — ဖိုင်ကြီးတွေကို staging folder ထဲ စုကူးတာ၊ payload ကို တခြားစက်ဆီ ပို့တာမှာ သုံးတယ် (T1074.001 / T1570)။ Progress callback ရှိတာက GUI ရှိတဲ့ program ပုံစံ ဖြစ်စေတယ်။

**Defender view** — Sysmon Event 11 (FileCreate) မှာ share ကနေ executable အသစ် ရောက်လာတာပါ။

Defense — admin share ဝင်ခွင့် ကန့်သတ်ပြီး share ကနေ ရောက်တဲ့ ဖိုင်အသစ်တိုင်း စစ်ပါ။
