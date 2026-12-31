---
name: BCryptSignHash
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Hash တန်ဖိုး (ဥပမာ SHA-256 32 bytes) ကို private key နဲ့ လက်မှတ်ထိုးပေးတာ။ Data အကြီးကြီးကို တိုက်ရိုက်မထိုးဘူး — အရင် hash လုပ်၊ ပြီးမှ hash ကို ထိုးရတယ်။"
why_use: "“ဒီ data က ငါတကယ်ထုတ်တာပါ၊ ကြားမှာ ပြင်ထားတာ မဟုတ်ဘူး” လို့ သက်သေပြဖို့။ စစ်တဲ့ဘက်က BCryptVerifySignature နဲ့ public key သုံးပြီး စစ်တယ်။"
related: ["BCryptVerifySignature", "BCryptGenerateKeyPair", "BCryptHash", "NCryptSignHash"]
pitfalls:
  - "Input က data မဟုတ်ဘူး၊ **hash** ဖြစ်ရမယ်။ SHA-256 ဆို 32 bytes အတိအကျ။ Data ကို တိုက်ရိုက်ပေးရင် error ကျမယ် / လက်မှတ် အဓိပ္ပာယ်မရှိဘူး။"
  - "RSA ဆို padding ရွေးရတယ် — PKCS#1 v1.5 (`BCRYPT_PAD_PKCS1`) က အဟောင်း၊ PSS (`BCRYPT_PAD_PSS`) က အသစ်နဲ့ ပိုစိတ်ချရတယ်။ Padding info struct ထဲက pszAlgId က hash algorithm နာမည် ဖြစ်ရမယ်။"
  - "ECDSA ဆို pPaddingInfo = NULL၊ dwFlags = 0။ Signature က r||s ပုံစံ (P-256 ဆို 64 bytes)။"
  - "Output အရွယ် မှန်းမပေးနဲ့ — ပထမ NULL output နဲ့ ခေါ်ပြီး pcbResult က အရွယ်ယူ (two-call ပုံစံ)။"
  - "Private key ပါတဲ့ handle ဖြစ်ရမယ်။ Public key ပဲပါရင် sign လုပ်လို့ မရဘူး။"
keywords: ["bcrypt", "sign hash", "လက်မှတ်ထိုး", "rsa pss", "pkcs1", "ecdsa signature"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptSignHash(
  BCRYPT_KEY_HANDLE hKey,
  VOID             *pPaddingInfo,
  PUCHAR            pbInput,
  ULONG             cbInput,
  PUCHAR            pbOutput,
  ULONG             cbOutput,
  ULONG            *pcbResult,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | Private key ပါတဲ့ key handle (finalize ပြီးသား) |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | RSA PKCS1 ဆို `BCRYPT_PKCS1_PADDING_INFO`၊ PSS ဆို `BCRYPT_PSS_PADDING_INFO`၊ ECDSA ဆို `NULL` |
| pbInput | <span class="sal sal-in">[in]</span> | PUCHAR | လက်မှတ်ထိုးမယ့် **hash** တန်ဖိုး |
| cbInput | <span class="sal sal-in">[in]</span> | ULONG | Hash အရွယ် (SHA-256 ဆို 32) |
| pbOutput | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | Signature ထည့်မယ့် buffer။ အရွယ်မေးချင်ရင် `NULL` |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Output buffer အရွယ် |
| pcbResult | <span class="sal sal-out">[out]</span> | ULONG* | လိုတဲ့ / တကယ်ရတဲ့ signature အရွယ် (OUT) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | `BCRYPT_PAD_PKCS1` (0x2) / `BCRYPT_PAD_PSS` (0x8) / ECDSA ဆို `0` |

### Padding struct တွေ

```c
typedef struct _BCRYPT_PKCS1_PADDING_INFO {
    LPCWSTR pszAlgId;   // L"SHA256" စသဖြင့် hash နာမည်
} BCRYPT_PKCS1_PADDING_INFO;

typedef struct _BCRYPT_PSS_PADDING_INFO {
    LPCWSTR pszAlgId;   // hash နာမည်
    ULONG   cbSalt;     // salt အရွယ် (bytes) — hash အရွယ်နဲ့ တူတာမျိုး သုံး
} BCRYPT_PSS_PADDING_INFO;
```

| dwFlags | တန်ဖိုး | ဘယ်အခါ |
|---|---|---|
| `BCRYPT_PAD_PKCS1` | 0x00000002 | RSA PKCS#1 v1.5 (အဟောင်း စနစ်တွေနဲ့ တွဲဖို့) |
| `BCRYPT_PAD_PSS` | 0x00000008 | RSA-PSS (အသစ် code ဆို ဒါ) |
| `0` | 0 | ECDSA / DSA (padding မရှိ) |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/api/bcryptsignhash/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hKey`** — private key ပါတဲ့ key ရဲ့ handle။ ရတဲ့နေရာ: BCryptGenerateKeyPair + BCryptFinalizeKeyPair၊ ဒါမှမဟုတ် BCryptImportKeyPair။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_KEY_HANDLE` | BCrypt key ရဲ့ handle — key ကိုယ်တိုင် မဟုတ်ဘူး။ BCryptDestroyKey နဲ့ ပိတ်ရတယ် |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ (unsigned char*) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `VOID*` | ဘယ် struct အမျိုးအစားဖြစ်ဖြစ် လက်ခံတဲ့ ယေဘုယျ လိပ်စာ — algorithm အလိုက် struct မတူလို့ ဒီလိုပေးထားတာ |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ `BCRYPT_SUCCESS(st)` နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး |
| `Hash` | Data ကို ပုံသေအရွယ် လက်ဗွေလို တန်ဖိုးအဖြစ် ပြောင်းထားတာ (SHA-256 ဆို 32 bytes)။ Data နည်းနည်းပြောင်းရင် hash လုံးဝပြောင်းတယ် |
| `Signature` | Private key နဲ့ hash ကို လက်မှတ်ထိုးထားတဲ့ တန်ဖိုး — public key နဲ့ စစ်လို့ရတယ်၊ အတုလုပ်လို့ မရဘူး |
| `Padding` | Block ပြည့်အောင် / ပုံစံမှန်အောင် ဖြည့်ထည့်တဲ့ byte တွေ။ RSA sign/encrypt မှာရော AES-CBC မှာပါ သုံးတယ် |
| `Buffer` | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် error ကျတယ် |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(st)` (st >= 0) ဆို အောင်မြင်တယ်။ `GetLastError()` မသုံးနဲ့ — BCrypt က အဲဒါကို မသတ်မှတ်ဘူး။

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Signature ရပြီ |
| 0xC0000023 STATUS_BUFFER_TOO_SMALL | Output buffer သေးနေတယ် — pcbResult မှာ လိုတဲ့အရွယ် ပါတယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Hash အရွယ်မှားတာ၊ padding flag နဲ့ struct မကိုက်တာ၊ finalize မလုပ်ရသေးတာ |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL, hHashAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;
    BYTE hash[32];
    const char *msg = "hello gwapi";
    ULONG cbSig = 0, cbDone = 0;
    PUCHAR pbSig = NULL;
    BCRYPT_PSS_PADDING_INFO pss = { BCRYPT_SHA256_ALGORITHM, 32 };
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_RSA_ALGORITHM, NULL, 0);
    BCryptGenerateKeyPair(hAlg, &hKey, 2048, 0);
    BCryptFinalizeKeyPair(hKey, 0);

    /* 1) data ကို အရင် SHA-256 hash လုပ် */
    BCryptOpenAlgorithmProvider(&hHashAlg, BCRYPT_SHA256_ALGORITHM, NULL, 0);
    BCryptHash(hHashAlg, NULL, 0, (PUCHAR)msg, (ULONG)strlen(msg),
               hash, sizeof(hash));

    /* 2) signature အရွယ်မေး */
    st = BCryptSignHash(hKey, &pss, hash, sizeof(hash),
                        NULL, 0, &cbSig, BCRYPT_PAD_PSS);
    if (!BCRYPT_SUCCESS(st)) return 1;
    pbSig = (PUCHAR)malloc(cbSig);

    /* 3) တကယ် လက်မှတ်ထိုး */
    st = BCryptSignHash(hKey, &pss, hash, sizeof(hash),
                        pbSig, cbSig, &cbDone, BCRYPT_PAD_PSS);
    printf("sig %lu bytes st=0x%08lx\n", cbDone, st);

    free(pbSig);
    BCryptDestroyKey(hKey);
    BCryptCloseAlgorithmProvider(hHashAlg, 0);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
