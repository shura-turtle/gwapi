---
name: BCryptSetProperty
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "BCrypt object (algorithm / key / hash) ရဲ့ property တစ်ခုကို သတ်မှတ်ပေးတာ။ အသုံးအများဆုံးက AES ရဲ့ chaining mode (CBC/GCM) ရွေးတာပဲ။"
why_use: "Algorithm ဖွင့်ပြီးနောက် အပြုအမူကို ညှိဖို့ — AES ကို ECB (default, မလုံခြုံ) ကနေ CBC/GCM ပြောင်းတာမျိုး။ Mode က key မဆောက်ခင် သတ်မှတ်ရတယ်။"
related: ["BCryptGetProperty", "BCryptOpenAlgorithmProvider", "BCryptEncrypt"]
pitfalls:
  - "AES chaining mode ကို key ဆောက်ပြီးမှ ပြောင်းလို့ မရဘူး — BCryptOpenAlgorithmProvider ပြီးတာနဲ့ အရင်သတ်မှတ်၊ ပြီးမှ BCryptGenerateSymmetricKey ခေါ်။"
  - "String property တွေမှာ cbInput က စာလုံးအရေအတွက် မဟုတ်ဘူး၊ **byte အရွယ်** (wide string ဆို အဆုံးက \\0 အပါ)။ sizeof(BCRYPT_CHAIN_MODE_CBC) လို သုံးတာ အမှားနည်းတယ်။"
  - "Property တိုင်းက ရေးလို့ရတာ မဟုတ်ဘူး — BCRYPT_OBJECT_LENGTH လို ဟာတွေက ဖတ်ဖို့ပဲ (BCryptGetProperty)။"
  - "Default chaining mode က ECB — ပုံစံတူတွေ ပေါ်လွင်လို့ မသုံးသင့်ဘူး။ CBC ဒါမှမဟုတ် GCM ရွေး။"
keywords: ["bcrypt", "set property", "chaining mode", "cbc", "gcm", "ecb", "aes mode"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptSetProperty(
  BCRYPT_HANDLE hObject,
  LPCWSTR       pszProperty,
  PUCHAR        pbInput,
  ULONG         cbInput,
  ULONG         dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hObject | <span class="sal sal-in">[in]</span> | BCRYPT_HANDLE | Algorithm / key / hash handle တစ်ခုခု |
| pszProperty | <span class="sal sal-in">[in]</span> | LPCWSTR | Property နာမည် (အောက်ဇယား) |
| pbInput | <span class="sal sal-in">[in]</span> | PUCHAR | သတ်မှတ်မယ့် တန်ဖိုး ရှိတဲ့ buffer |
| cbInput | <span class="sal sal-in">[in]</span> | ULONG | တန်ဖိုး အရွယ် (bytes) — string ဆို \0 အပါ |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | ပုံမှန် `0` |

### အသုံးများတဲ့ property တွေ

| Constant | တန်ဖိုး | ဘယ်မှာ | တန်ဖိုးပုံစံ |
|---|---|---|---|
| `BCRYPT_CHAINING_MODE` | L"ChainingMode" | AES algorithm | Wide string: `BCRYPT_CHAIN_MODE_CBC` L"ChainingModeCBC" / `BCRYPT_CHAIN_MODE_GCM` L"ChainingModeGCM" / `BCRYPT_CHAIN_MODE_ECB` L"ChainingModeECB" / `BCRYPT_CHAIN_MODE_CFB` L"ChainingModeCFB" |
| `BCRYPT_OBJECT_LENGTH` | L"ObjectLength" | algorithm (ဖတ်ဖို့ပဲ) | DWORD — key/hash object buffer အရွယ် |
| `BCRYPT_KEY_LENGTH` | L"KeyLength" | key/algorithm | DWORD — key အရွယ် bit နဲ့ |
| `BCRYPT_BLOCK_LENGTH` | L"BlockLength" | algorithm | DWORD — block အရွယ် (AES ဆို 16) |
| `BCRYPT_HASH_LENGTH` | L"HashLength" | hash algorithm | DWORD — hash အရွယ် (SHA-256 ဆို 32) |
| `BCRYPT_AUTH_TAG_LENGTH` | L"AuthTagLength" | GCM/CCM algorithm (ဖတ်ဖို့ပဲ) | BCRYPT_AUTH_TAG_LENGTHS_STRUCT {dwMinLength, dwMaxLength, dwIncrement} |
| `BCRYPT_ALGORITHM_NAME` | L"AlgorithmName" | algorithm (ဖတ်ဖို့ပဲ) | Wide string နာမည် |
| `BCRYPT_ECC_CURVE_NAME` | L"ECCCurveName" | ECC key (finalize မတိုင်ခင်) | Wide string၊ ဥပမာ BCRYPT_ECC_CURVE_NISTP256 L"nistP256" |
| `BCRYPT_SIGNATURE_LENGTH` | L"SignatureLength" | key (ဖတ်ဖို့ပဲ) | DWORD — signature အရွယ် |

## Values

**[pszProperty, dwFlags Values →](/gwapi/api/bcryptsetproperty/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hObject`** — property သတ်မှတ်မယ့် object ရဲ့ handle။ Algorithm handle ဖြစ်ဖြစ်၊ key handle ဖြစ်ဖြစ် ရတယ် (BCRYPT_HANDLE က ယေဘုယျ အမျိုးအစား)။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_HANDLE` | BCrypt object မှန်သမျှ (algorithm/key/hash) ကို ယေဘုယျ ညွှန်းတဲ့ handle အမျိုးအစား |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ်။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ (unsigned char*) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ `BCRYPT_SUCCESS(st)` နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး |
| `Buffer` | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် error ကျတယ် |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(st)` (st >= 0) ဆို အောင်မြင်တယ်။ `GetLastError()` မသုံးနဲ့ — BCrypt က အဲဒါကို မသတ်မှတ်ဘူး။

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Property သတ်မှတ်ပြီးပြီ |
| 0xC000000D STATUS_INVALID_PARAMETER | Property နာမည်/တန်ဖိုး မှားတာ၊ အချိန်မှားပြီး သတ်မှတ်တာ (key ဆောက်ပြီးမှ mode ပြောင်းတာမျိုး) |
| 0xC00000BB STATUS_NOT_SUPPORTED | အဲဒီ object က ဒီ property ကို မထောက်ပံ့တာ |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_AES_ALGORITHM, NULL, 0);

    /* AES ကို GCM mode သတ်မှတ် — key မဆောက်ခင် လုပ်ရတယ် */
    st = BCryptSetProperty(hAlg, BCRYPT_CHAINING_MODE,
             (PUCHAR)BCRYPT_CHAIN_MODE_GCM,
             sizeof(BCRYPT_CHAIN_MODE_GCM), 0);
    printf("set GCM st=0x%08lx\n", st);

    /* ဒီနောက်မှ BCryptGenerateSymmetricKey ခေါ်ရင် GCM key ရမယ် */
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return BCRYPT_SUCCESS(st) ? 0 : 1;
}
```
