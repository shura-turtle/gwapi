---
name: NCryptSignHash
dll: ncrypt.dll
header: ncrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "သိမ်းထားတဲ့ private key နဲ့ hash ကို လက်မှတ်ထိုးပေးတာ။ BCryptSignHash နဲ့ အတူတူပဲ၊ ဒါပေမဲ့ key က provider (store/TPM/smart card) ထဲမှာ ရှိတယ်။"
why_use: "Certificate နဲ့ တွဲထားတဲ့ key၊ TPM ထဲက key တွေနဲ့ လက်မှတ်ထိုးဖို့။ Private key က ဘယ်တော့မှ memory ထဲ မထွက်လာဘူး — အဲဒါက NCrypt ရဲ့ အဓိက အားသာချက်။"
related: ["BCryptSignHash", "BCryptVerifySignature", "NCryptCreatePersistedKey", "CertFindCertificateInStore"]
pitfalls:
  - "Input က data မဟုတ်ဘူး၊ hash ဖြစ်ရမယ် (SHA-256 ဆို 32 bytes)။"
  - "RSA padding က BCrypt နဲ့ အတူတူပဲ — PSS (`NCRYPT_PAD_PSS_FLAG` 0x8) က အသစ်၊ PKCS1 (`NCRYPT_PAD_PKCS1_FLAG` 0x2) က အဟောင်း။ Struct တွေလည်း BCRYPT_PSS_PADDING_INFO / BCRYPT_PKCS1_PADDING_INFO ပဲ။"
  - "Key က PIN/UI policy ရှိရင် လက်မှတ်ထိုးတိုင်း dialog ပေါ်တတ်တယ်။ NCRYPT_SILENT_FLAG ထည့်ရင် UI မပြဘဲ error ကျမယ်။"
  - "Output အရွယ် အရင်မေး (NULL output, two-call)။ Verify လုပ်တဲ့ဘက်က BCryptVerifySignature ကို public key နဲ့ သုံးလို့ရတယ်။"
keywords: ["ncrypt", "sign hash", "လက်မှတ်ထိုး", "tpm", "smart card", "certificate key"]
last_updated: "2026-12-30"
---

## Prototype

```c
SECURITY_STATUS NCryptSignHash(
  NCRYPT_KEY_HANDLE hKey,
  VOID             *pPaddingInfo,
  PBYTE             pbHashValue,
  DWORD             cbHashValue,
  PBYTE             pbSignature,
  DWORD             cbSignature,
  DWORD            *pcbResult,
  DWORD             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | NCRYPT_KEY_HANDLE | Private key ပါတဲ့ NCrypt key handle |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | RSA ဆို PKCS1/PSS struct၊ ECDSA ဆို `NULL` |
| pbHashValue | <span class="sal sal-in">[in]</span> | PBYTE | လက်မှတ်ထိုးမယ့် hash |
| cbHashValue | <span class="sal sal-in">[in]</span> | DWORD | Hash အရွယ် |
| pbSignature | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PBYTE | Signature buffer။ အရွယ်မေးချင်ရင် `NULL` |
| cbSignature | <span class="sal sal-in">[in]</span> | DWORD | Buffer အရွယ် |
| pcbResult | <span class="sal sal-out">[out]</span> | DWORD* | လိုတဲ့ / တကယ်ရတဲ့ အရွယ် (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `NCRYPT_PAD_PSS_FLAG` (0x8) / `NCRYPT_PAD_PKCS1_FLAG` (0x2) / ECDSA ဆို `0`၊ `NCRYPT_SILENT_FLAG` (0x40) တွဲထည့်လို့ရ |

## Values

**[dwFlags (NCRYPT_*), Provider / algorithm နာမည်များ Values →](/gwapi/api/ncryptsignhash/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hKey`** — provider ထဲက private key ရဲ့ handle။ Key material ကိုယ်တိုင်က handle နောက်ကွယ်မှာပဲ ရှိတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `NCRYPT_KEY_HANDLE` | NCrypt key ရဲ့ handle — provider ထဲမှာ သိမ်းထားတဲ့ (သို့) ခဏသုံး key ကို ညွှန်းတယ်။ NCryptFreeObject နဲ့ ပိတ်ရတယ် |
| `PBYTE` | Byte buffer ရဲ့ လိပ်စာ (BYTE*) — NCrypt က PUCHAR အစား ဒါသုံးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag တွေမှာ အသုံးများတယ် |
| `VOID*` | ဘယ် struct အမျိုးအစားဖြစ်ဖြစ် လက်ခံတဲ့ ယေဘုယျ လိပ်စာ — algorithm အလိုက် struct မတူလို့ ဒီလိုပေးထားတာ |
| `SECURITY_STATUS` | NCrypt ပြန်ပေးတဲ့ အခြေအနေကုဒ် (LONG)။ `ERROR_SUCCESS` (0) ဆို အောင်မြင်တယ်။ ကျရင် NTE_* ကုဒ် (0x8009xxxx) ပြန်တယ် |
| `Hash` | Data ကို ပုံသေအရွယ် လက်ဗွေလို တန်ဖိုးအဖြစ် ပြောင်းထားတာ (SHA-256 ဆို 32 bytes)။ Data နည်းနည်းပြောင်းရင် hash လုံးဝပြောင်းတယ် |
| `Signature` | Private key နဲ့ hash ကို လက်မှတ်ထိုးထားတဲ့ တန်ဖိုး — public key နဲ့ စစ်လို့ရတယ်၊ အတုလုပ်လို့ မရဘူး |
| `Padding` | Block ပြည့်အောင် / ပုံစံမှန်အောင် ဖြည့်ထည့်တဲ့ byte တွေ။ RSA sign/encrypt မှာရော AES-CBC မှာပါ သုံးတယ် |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`SECURITY_STATUS` ပြန်တယ်။ `ERROR_SUCCESS` (0) ဆို အောင်မြင်တယ်။ ကျရင် NTE_* ကုဒ် ပြန်တယ် — `GetLastError()` မဟုတ်ဘူး၊ return တန်ဖိုးကိုပဲ စစ်။

| Code | Meaning |
|---|---|
| 0 ERROR_SUCCESS | Signature ရပြီ |
| 0x80090028 NTE_BUFFER_TOO_SMALL | Buffer သေးနေတယ် — pcbResult မှာ လိုတဲ့အရွယ် ပါတယ် |
| 0x80090003 NTE_BAD_KEY | Key handle မှားတာ / sign လုပ်ခွင့် မရှိတာ |
| 0x80090027 NTE_INVALID_PARAMETER | Hash အရွယ် / padding မကိုက်တာ |

## Example

```c
#include <windows.h>
#include <ncrypt.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "ncrypt.lib")
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    NCRYPT_PROV_HANDLE hProv = 0;
    NCRYPT_KEY_HANDLE hKey = 0;
    BCRYPT_ALG_HANDLE hHashAlg = NULL;
    DWORD bits = 2048, cbSig = 0, cbDone = 0;
    PBYTE pbSig = NULL;
    BYTE hash[32];
    const char *msg = "hello gwapi";
    BCRYPT_PSS_PADDING_INFO pss = { BCRYPT_SHA256_ALGORITHM, 32 };

    NCryptOpenStorageProvider(&hProv, MS_KEY_STORAGE_PROVIDER, 0);
    NCryptCreatePersistedKey(hProv, &hKey, BCRYPT_RSA_ALGORITHM,
                             NULL, 0, 0);   /* ခဏသုံး key */
    NCryptSetProperty(hKey, NCRYPT_LENGTH_PROPERTY,
                      (PBYTE)&bits, sizeof(bits), 0);
    NCryptFinalizeKey(hKey, 0);

    BCryptOpenAlgorithmProvider(&hHashAlg, BCRYPT_SHA256_ALGORITHM, NULL, 0);
    BCryptHash(hHashAlg, NULL, 0, (PUCHAR)msg, (ULONG)strlen(msg),
               hash, sizeof(hash));

    NCryptSignHash(hKey, &pss, hash, sizeof(hash),
                   NULL, 0, &cbSig, NCRYPT_PAD_PSS_FLAG);
    pbSig = (PBYTE)malloc(cbSig);
    SECURITY_STATUS st = NCryptSignHash(hKey, &pss, hash, sizeof(hash),
                   pbSig, cbSig, &cbDone, NCRYPT_PAD_PSS_FLAG);
    printf("sig %lu bytes st=0x%08lx\n", cbDone, st);

    free(pbSig);
    BCryptCloseAlgorithmProvider(hHashAlg, 0);
    NCryptFreeObject(hKey);
    NCryptFreeObject(hProv);
    return 0;
}
```
