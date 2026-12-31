---
name: MoveFileExW
dll: kernel32.dll
header: winbase.h
category: file-io
status: documented
min_windows: Windows XP+
summary: >-
  ဖိုင် (ဒါမှမဟုတ် folder) ကို နေရာရွှေ့တာ၊ နာမည်ပြောင်းတာ။ Drive မတူတဲ့နေရာကိုလည်း ရွှေ့လို့ရတယ်။
why_use: >-
  Rename လုပ်တာ၊ download ပြီးသား ဖိုင်ကို နေရာအမှန် ရွှေ့တာ၊
  temp ဖိုင်ကို final နာမည်ပြောင်းတာ — atomic save ပုံစံမှာ အဓိကသုံးတယ်။
related: [CopyFileW, DeleteFileW, CreateFileW]
pitfalls:
  - "သွားမယ့်နေရာမှာ ဖိုင်ရှိပြီးသားဆို ပုံမှန် ကျတယ်။ အစားထိုးချင်ရင် MOVEFILE_REPLACE_EXISTING ထည့်။"
  - "Drive မတူရင် MOVEFILE_COPY_ALLOWED မပါရင် ကျတယ်။"
  - "ဖွင့်ထားတဲ့ ဖိုင်ကို ရွှေ့ရင် sharing violation ကျတတ်တယ်။"
keywords: [move, rename, ရွှေ့, နာမည်ပြောင်း, MoveFileW, MoveFileExA]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL MoveFileExW(
  LPCWSTR lpExistingFileName,
  LPCWSTR lpNewFileName,
  DWORD   dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpExistingFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | လက်ရှိ ဖိုင်/folder လမ်းကြောင်း |
| lpNewFileName | <span class="sal sal-in">[in]</span> | LPCWSTR | အသစ်သွားမယ့် လမ်းကြောင်း/နာမည် |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `MOVEFILE_REPLACE_EXISTING` ရှိပြီးသားကို အစားထိုး၊ `MOVEFILE_COPY_ALLOWED` drive မတူလည်း ရွှေ့၊ `MOVEFILE_WRITE_THROUGH` disk ပေါ် သေချာရောက်မှ ပြန် |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### dwFlags — MOVEFILE_* flag အကုန်

| Name | Hex | Meaning |
|---|---|---|
| `MOVEFILE_REPLACE_EXISTING` | `0x00000001` | ရှိပြီးသား ဖိုင်ကို အစားထိုး |
| `MOVEFILE_COPY_ALLOWED` | `0x00000002` | တခြား drive ဆိုရင် copy+delete လုပ် |
| `MOVEFILE_DELAY_UNTIL_REBOOT` | `0x00000004` | စက်ပြန်ဖွင့်မှ ရွှေ့ (admin လိုတယ်) |
| `MOVEFILE_WRITE_THROUGH` | `0x00000008` | Disk အထိ ရေးပြီးမှ ပြန် |
| `MOVEFILE_CREATE_HARDLINK` | `0x00000010` | Hard link အဖြစ် လုပ် |
| `MOVEFILE_FAIL_IF_NOT_TRACKABLE` | `0x00000020` | Link tracking မရရင် ကျ |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
/* temp ဖိုင်ကို final နာမည်ပြောင်း (atomic save) */
if (!MoveFileExW(L"C:\\data\\save.tmp", L"C:\\data\\save.dat",
                 MOVEFILE_REPLACE_EXISTING | MOVEFILE_WRITE_THROUGH)) {
    printf("fail: %lu\n", GetLastError());
}
```

## Malicious usage

**Attacker view** — ဖိုင်ရွှေ့တာ/နာမည်ပြောင်းတာကို ransomware က encrypt ပြီးသားဖိုင်တွေကို extension အသစ် ပြောင်းပေးတဲ့ နေရာမှာ သုံးတယ် (T1486 ရဲ့ အစိတ်အပိုင်း)။ မူရင်းဖိုင်နေရာမှာ ကိုယ့်ဖိုင်နဲ့ အစားထိုးပြီး ဟန်ဆောင်တာမျိုး (Masquerading, T1036) နဲ့၊ reboot လုပ်မှ ရွှေ့ဖို့ စီစဉ်ထားပြီး နောက်မှ အသက်ဝင်အောင် လုပ်တာမျိုးလည်း ရှိတယ်။

**Defender view** — Sysmon Event 11 (FileCreate) နဲ့ 23/26 (FileDelete) အတွဲလိုက် အများကြီး ဖြစ်နေတာ၊ extension တွေ တစ်ပြိုင်နက် ပြောင်းသွားတာမျိုးပါ။

Defense — ဖိုင် rename အစုလိုက် ဖြစ်တာကို EDR alert တင်ပြီး backup versioning ဖွင့်ထားပါ။
