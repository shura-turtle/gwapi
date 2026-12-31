---
name: BCryptOpenAlgorithmProvider
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  Encryption / hash algorithm တစ်ခု သုံးဖို့ အရင်ဆုံး ဖွင့်ရတဲ့ API။
  AES လား၊ SHA-256 လား ဆိုတာ ဒီမှာ ရွေးပြီး algorithm handle ယူတယ်။
  အဲဒီ handle ကနေမှ key ထုတ်တာ၊ hash လုပ်တာတွေ ဆက်လုပ်ရတယ်။
why_use: >-
  BCrypt (CNG) ရဲ့ အဝင်ပေါက်။ Key နဲ့ hash object တွေက algorithm handle ကနေ
  မွေးဖွားလာတာမို့ ဒါမဖွင့်ဘဲ ဘာမှ စလို့မရဘူး။ Link လုပ်ဖို့
  <b>bcrypt.lib</b> လိုတယ်။
related: [BCryptCloseAlgorithmProvider, BCryptGenerateSymmetricKey, BCryptCreateHash, BCryptHash, BCryptGenRandom]
pitfalls:
  - "Return က NTSTATUS — GetLastError() နဲ့ မစစ်နဲ့။ BCRYPT_SUCCESS(status) ဒါမှမဟုတ် status >= 0 နဲ့ စစ်ရတယ်။"
  - "သုံးပြီးရင် BCryptCloseAlgorithmProvider နဲ့ ပိတ်ရတယ်။ မပိတ်ရင် handle leak ဖြစ်တယ်။"
  - "Algorithm နာမည်က wide string — BCRYPT_AES_ALGORITHM (L\"AES\")၊ BCRYPT_SHA256_ALGORITHM (L\"SHA256\") လို constant သုံးတာ အမှားနည်းတယ်။"
keywords: [bcrypt, cng, aes, sha256, algorithm ဖွင့်, encryption စတင်, hash]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptOpenAlgorithmProvider(
  BCRYPT_ALG_HANDLE *phAlgorithm,
  LPCWSTR            pszAlgId,
  LPCWSTR            pszImplementation,
  ULONG              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| phAlgorithm | <span class="sal sal-out">[out]</span> | BCRYPT_ALG_HANDLE* | ရလာမယ့် algorithm ရဲ့ handle ကို ဒီမှာ ထည့်ပေးတယ် (OUT) |
| pszAlgId | <span class="sal sal-in">[in]</span> | LPCWSTR | Algorithm နာမည် — `BCRYPT_AES_ALGORITHM`၊ `BCRYPT_SHA256_ALGORITHM`၊ `BCRYPT_RNG_ALGORITHM` စသဖြင့် |
| pszImplementation | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Provider နာမည်။ ပုံမှန် `NULL` ထားရင် Windows default provider သုံးတယ် |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | ပုံမှန် `0`။ HMAC လိုချင်ရင် hash algorithm ဖွင့်တဲ့အခါ `BCRYPT_ALG_HANDLE_HMAC_FLAG` ထည့်ရတယ် |

## Values

**[pszAlgId, dwFlags (BCRYPT_*) Values →](/gwapi/api/bcryptopenalgorithmprovider/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`phAlgorithm`** — crypto algorithm ရဲ့ handle။ ရတဲ့နေရာ: BCryptOpenAlgorithmProvider။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_ALG_HANDLE` | BCrypt algorithm (AES/SHA256 စသည်) ရဲ့ handle — BCryptOpenAlgorithmProvider ကရတာ |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ |
| **Pointer** | memory ထဲက နေရာလိပ်စာ။ Data ကိုယ်တိုင်မဟုတ်၊ data ရှိတဲ့နေရာ။ အိမ်လိပ်စာစာရွက်လိုပဲ — စာရွက်က အိမ်မဟုတ်ဘူး |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(status)` မှန်ရင် အောင်မြင်တယ် (status >= 0)။ `GetLastError()` မသုံးနဲ့ — BCrypt က အဲဒါကို မသတ်မှတ်ဘူး။

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Parameter မှားနေတယ် (handle pointer NULL စသဖြင့်) |
| 0xC00000BB STATUS_NOT_SUPPORTED | အဲဒီ algorithm နာမည်ကို provider က မသိဘူး |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    NTSTATUS st = BCryptOpenAlgorithmProvider(&hAlg,
                      BCRYPT_AES_ALGORITHM, NULL, 0);
    if (!BCRYPT_SUCCESS(st)) { printf("fail: 0x%08lx\n", st); return 1; }

    /* AES ကို CBC mode သတ်မှတ် (default က ECB — မသုံးသင့်ဘူး) */
    st = BCryptSetProperty(hAlg, BCRYPT_CHAINING_MODE,
             (PUCHAR)BCRYPT_CHAIN_MODE_CBC,
             sizeof(BCRYPT_CHAIN_MODE_CBC), 0);
    if (!BCRYPT_SUCCESS(st)) { printf("mode fail\n"); }

    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
