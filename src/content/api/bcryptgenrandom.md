---
name: BCryptGenRandom
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  လုံခြုံရေးအတွက် သုံးလို့ရတဲ့ ကျပန်းနံပါတ် (random bytes) ထုတ်ပေးတာ။
  Key အသစ်၊ IV၊ salt၊ token တွေ ထုတ်ဖို့ ဒါပဲ သုံးရတယ် —
  rand() က မှန်းလို့ရလို့ လုံခြုံရေးအလုပ်မှာ လုံးဝ မသုံးရဘူး။
why_use: >-
  Encryption key နဲ့ IV ကို ကိုယ့်ဘာသာ မှန်းထုတ်ရင် အားနည်းတယ်။
  Windows ရဲ့ စနစ်ကျပန်းရင်းမြစ်က ထုတ်ပေးတာမို့ မှန်းဖို့ မဖြစ်နိုင်သလောက် ခက်တယ်။
related: [BCryptOpenAlgorithmProvider, BCryptGenerateSymmetricKey, BCryptEncrypt, CryptGenRandom]
pitfalls:
  - "အလွယ်ဆုံးလမ်း — algorithm handle ကို NULL ထားပြီး BCRYPT_USE_SYSTEM_PREFERRED_RNG flag ထည့်ခေါ်ရင် provider ဖွင့်စရာတောင် မလိုဘူး။"
  - "NULL handle နဲ့ flag မပါဘဲ ခေါ်ရင် ကျတယ်။ Flag ပါမှ စနစ် RNG ကို သုံးတာ။"
  - "rand() / srand(time()) နဲ့ key/IV မထုတ်နဲ့ — seed မှန်းမိရင် key တစ်ခုလုံး ပေါက်တယ်။"
  - "Return က NTSTATUS — BCRYPT_SUCCESS(status) နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး။"
keywords: [bcrypt, random, ကျပန်း, key ထုတ်, iv, salt, token, လုံခြုံ]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptGenRandom(
  BCRYPT_ALG_HANDLE hAlgorithm,
  PUCHAR            pbBuffer,
  ULONG             cbBuffer,
  ULONG             dwFlags
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hAlgorithm | BCRYPT_ALG_HANDLE | RNG algorithm ရဲ့ လက်မှတ်နံပါတ် (handle)၊ ဒါမှမဟုတ် system RNG သုံးမယ်ဆို `NULL` |
| pbBuffer | PUCHAR | Random bytes ထည့်ပေးမယ့် buffer |
| cbBuffer | ULONG | လိုချင်တဲ့ bytes အရေအတွက် |
| dwFlags | ULONG | လက်မှတ်နံပါတ် (handle) `NULL` ဆို `BCRYPT_USE_SYSTEM_PREFERRED_RNG` မဖြစ်မနေ ထည့်ရတယ် |

## တန်ဖိုးများ

**[dwFlags (BCRYPT_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/bcryptgenrandom/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hAlgorithm`** — crypto algorithm ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: BCryptOpenAlgorithmProvider။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`dwFlags`** — ပစ္စည်း ရဲ့ လက်မှတ်နံပါတ်။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_ALG_HANDLE` | BCrypt algorithm (AES/SHA256 စသည်) ရဲ့ လက်မှတ်နံပါတ် — BCryptOpenAlgorithmProvider ကရတာ |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Flags** | ရွေးချယ်စရာတွေကို bit တစ်ခုချင်းနဲ့ ဖွင့်/ပိတ် သတ်မှတ်တာ။ `|` (OR) နဲ့ ပေါင်းပေးရတယ်၊ ဥပမာ `GENERIC_READ | GENERIC_WRITE` |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(status)` (status >= 0) ဆို အောင်မြင်တယ်။

| NTSTATUS | အဓိပ္ပာယ် |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | NULL လက်မှတ်နံပါတ် (handle) နဲ့ system RNG flag မပါတာ |
| 0xC0000008 STATUS_INVALID_HANDLE | RNG မဟုတ်တဲ့ algorithm ရဲ့ လက်မှတ်နံပါတ် (handle) ပေးမိတာ |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BYTE key[32]; /* AES-256 key အသစ် */
    BYTE iv[16];  /* CBC IV အသစ် */
    NTSTATUS st;

    st = BCryptGenRandom(NULL, key, sizeof(key),
             BCRYPT_USE_SYSTEM_PREFERRED_RNG);
    if (!BCRYPT_SUCCESS(st)) { printf("fail 0x%08lx\n", st); return 1; }

    st = BCryptGenRandom(NULL, iv, sizeof(iv),
             BCRYPT_USE_SYSTEM_PREFERRED_RNG);
    if (!BCRYPT_SUCCESS(st)) return 1;

    printf("key+iv ready\n");
    return 0;
}
```


## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

**Technique — Ransomware key / IV ထုတ်ခြင်း (MITRE ATT&CK T1486 ကို ထောက်ပံ့တဲ့ အဆင့်) နဲ့ C2 session key ထုတ်ခြင်း (T1573)။** `BCryptGenRandom` က အရည်အသွေးကောင်းတဲ့ ကျပန်းနံပါတ် ထုတ်ပေးလို့ တိုက်ခိုက်သူတွေက ransomware ရဲ့ ဖိုင်တစ်ဖိုင်ချင်းစီအတွက် key နဲ့ IV တွေ၊ ဒါမှမဟုတ် C2 ဆက်သွယ်မှုအတွက် session key တွေကို ဒီကနေ ယူတတ်တယ်။ ကိုယ်ပိုင် random generator ရေးတာထက် ဒါက ပိုစိတ်ချရပြီး code လည်း တိုတယ်။ ဒီ API တစ်ခုတည်း ခေါ်တာက မကောင်းတာ မဟုတ်ဘူး — browser၊ password manager တိုင်းလည်း သုံးတယ်။ အန္တရာယ်က နောက်က ဆက်လာတဲ့ encrypt လုပ်ရပ်နဲ့ တွဲမှသာ ပေါ်တာပါ။

**Defender detection:** ဒီ API အတွက် သီးသန့် Windows event log မရှိဘူး။ EDR API telemetry မှာ `BCryptGenRandom` ပြီးနောက် `BCryptEncrypt` ကို ဖိုင်အများကြီးအပေါ် ဆက်တိုက်ခေါ်တဲ့ pattern ကို ကြည့်ရတယ်။ Sysmon Event ID 11 (FileCreate) အများအပြားနဲ့ extension ပြောင်းတာက လက်တွေ့ အချက်ပြပါ။

ကာကွယ်ရန် — ဒီ API ကို ပိတ်ဖို့ မကြိုးစားပါနဲ့၊ အဲဒီအစား ဖိုင်အများကြီး encrypt ဖြစ်တဲ့ behavior ကိုပဲ detect လုပ်ပြီး backup ကို ကာကွယ်ထားပါ။
