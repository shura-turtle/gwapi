---
name: BCryptVerifySignature
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Signature မှန်မမှန် public key နဲ့ စစ်ပေးတာ။ Hash + signature + public key သုံးခု ကိုက်ရင် အောင်မြင်တယ်၊ တစ်ခုခု ပြင်ထားရင် STATUS_INVALID_SIGNATURE ပြန်တယ်။"
why_use: "သူများဆီက ရတဲ့ data / file / update က တကယ့် ထုတ်လုပ်သူဆီကလား၊ ကြားမှာ ပြင်ထားလား စစ်ဖို့။ Private key မလိုဘူး — public key ပဲ လိုတယ်။"
related: ["BCryptSignHash", "BCryptImportKeyPair", "BCryptHash"]
pitfalls:
  - "STATUS_INVALID_SIGNATURE (0xC000A000) က “လက်မှတ် မမှန်ဘူး” ဆိုတဲ့ ပုံမှန်အဖြေပဲ၊ program error မဟုတ်ဘူး။ တခြား error တွေနဲ့ ခွဲစစ်။"
  - "Sign တုန်းက သုံးတဲ့ padding (PKCS1/PSS) နဲ့ hash algorithm အတိအကျ တူရမယ်။ PSS ဆို cbSalt လည်း တူရမယ်။"
  - "Hash ကို ကိုယ်တိုင် ပြန်တွက်ရမယ် — ပို့သူ ပေးတဲ့ hash ကို ယုံပြီး စစ်ရင် အဓိပ္ပာယ်မရှိဘူး။ ရတဲ့ data ကို hash လုပ်ပြီးမှ စစ်။"
  - "Public key က ယုံကြည်ရတဲ့ နေရာက ရတာ ဖြစ်ရမယ်။ တိုက်ခိုက်သူ ပေးတဲ့ public key နဲ့ စစ်ရင် သူ့လက်မှတ်က အမြဲမှန်နေမယ်။"
keywords: ["bcrypt", "verify signature", "လက်မှတ်စစ်", "rsa pss", "ecdsa"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptVerifySignature(
  BCRYPT_KEY_HANDLE hKey,
  VOID             *pPaddingInfo,
  PUCHAR            pbHash,
  ULONG             cbHash,
  PUCHAR            pbSignature,
  ULONG             cbSignature,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | Public key ပါတဲ့ key handle (private ပါလည်း ရတယ်) |
| pPaddingInfo | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | VOID* | Sign တုန်းကအတိုင်း — PKCS1/PSS struct၊ ECDSA ဆို `NULL` |
| pbHash | <span class="sal sal-in">[in]</span> | PUCHAR | ကိုယ်တိုင် ပြန်တွက်ထားတဲ့ hash |
| cbHash | <span class="sal sal-in">[in]</span> | ULONG | Hash အရွယ် (SHA-256 ဆို 32) |
| pbSignature | <span class="sal sal-in">[in]</span> | PUCHAR | စစ်မယ့် signature |
| cbSignature | <span class="sal sal-in">[in]</span> | ULONG | Signature အရွယ် |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | `BCRYPT_PAD_PKCS1` (0x2) / `BCRYPT_PAD_PSS` (0x8) / ECDSA ဆို `0` |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/api/bcryptverifysignature/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hKey`** — public key ရဲ့ handle။ ရတဲ့နေရာ: BCryptImportKeyPair (သူများပေးတဲ့ public blob ကနေ) ဒါမှမဟုတ် ကိုယ့် key အတွဲ။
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
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(st)` (st >= 0) ဆို အောင်မြင်တယ်။ `GetLastError()` မသုံးနဲ့ — BCrypt က အဲဒါကို မသတ်မှတ်ဘူး။ ဒီ API မှာ အရေးကြီးတာက အောင်မြင်တာ (လက်မှတ်မှန်) နဲ့ STATUS_INVALID_SIGNATURE (လက်မှတ်မှား) ကို ခွဲတာပဲ။

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | လက်မှတ် မှန်တယ် — data မပြင်ထားဘူး |
| 0xC000A000 STATUS_INVALID_SIGNATURE | လက်မှတ် မမှန်ဘူး — data ပြင်ထားတာ ဒါမှမဟုတ် key မကိုက်တာ |
| 0xC000000D STATUS_INVALID_PARAMETER | Hash/signature အရွယ်မှားတာ၊ padding မကိုက်တာ |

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
    BCRYPT_PKCS1_PADDING_INFO pkcs1 = { BCRYPT_SHA256_ALGORITHM };
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_RSA_ALGORITHM, NULL, 0);
    BCryptGenerateKeyPair(hAlg, &hKey, 2048, 0);
    BCryptFinalizeKeyPair(hKey, 0);
    BCryptOpenAlgorithmProvider(&hHashAlg, BCRYPT_SHA256_ALGORITHM, NULL, 0);
    BCryptHash(hHashAlg, NULL, 0, (PUCHAR)msg, (ULONG)strlen(msg),
               hash, sizeof(hash));

    BCryptSignHash(hKey, &pkcs1, hash, sizeof(hash),
                   NULL, 0, &cbSig, BCRYPT_PAD_PKCS1);
    pbSig = (PUCHAR)malloc(cbSig);
    BCryptSignHash(hKey, &pkcs1, hash, sizeof(hash),
                   pbSig, cbSig, &cbDone, BCRYPT_PAD_PKCS1);

    /* တကယ့်အသုံးမှာ ဒီနေရာက public key ပဲရှိတဲ့ handle ဖြစ်မယ် */
    st = BCryptVerifySignature(hKey, &pkcs1, hash, sizeof(hash),
                               pbSig, cbDone, BCRYPT_PAD_PKCS1);
    printf(st == 0 ? "signature OK\n" : "signature BAD 0x%08lx\n", st);

    free(pbSig);
    BCryptDestroyKey(hKey);
    BCryptCloseAlgorithmProvider(hHashAlg, 0);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
