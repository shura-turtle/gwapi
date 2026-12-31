---
name: CryptHashData
dll: advapi32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: >-
  အဟောင်း CryptoAPI မှာ hash object ထဲ data ကျွေးတာ။
  CryptCreateHash နဲ့ စပြီး ဒါနဲ့ data အပိုင်းတွေ ထည့်ကာ
  CryptGetHashParam(HP_HASHVAL) နဲ့ hash တန်ဖိုး ထုတ်ရတယ်။
  **Deprecated** — code အသစ်ဆို BCrypt သုံးပါ။
why_use: >-
  အဟောင်း CAPI code ထဲက hash အလုပ်တွေ။ အသစ်ဆို BCryptHash
  (တစ်ခါတည်း) ဒါမှမဟုတ် BCryptCreateHash + BCryptHashData လမ်း သုံးပါ။
related: [CryptAcquireContextW, BCryptCreateHash, BCryptHash]
pitfalls:
  - "Deprecated API — code အသစ်မှာ BCrypt သုံးပါ။"
  - "Hash တန်ဖိုးကို ဒီ API က တိုက်ရိုက် မပေးဘူး — CryptGetHashParam(hHash, HP_HASHVAL, ...) နဲ့ သပ်သပ် ထုတ်ရတယ်။"
  - "HP_HASHVAL ထုတ်ပြီးရင် hash object ကို ဆက်ကျွေးလို့ မရတော့ဘူး။"
  - "SHA-256 လိုချင်ရင် provider က PROV_RSA_AES ဖြစ်ရမယ်၊ algorithm က CALG_SHA_256။"
keywords: [cryptoapi, deprecated, hash, sha256, အဟောင်း, data ကျွေး]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptHashData(
  HCRYPTHASH  hHash,
  const BYTE *pbData,
  DWORD       dwDataLen,
  DWORD       dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hHash | <span class="sal sal-in">[in]</span> | HCRYPTHASH | CryptCreateHash က ရတဲ့ hash ရဲ့ handle |
| pbData | <span class="sal sal-in">[in]</span> | const BYTE* | Hash လုပ်မယ့် data |
| dwDataLen | <span class="sal sal-in">[in]</span> | DWORD | Data အရွယ် |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `0` ထားရတယ် (reserved) |

## Values

**[Algorithm ID, dwFlags Values →](/gwapi/api/crypthashdata/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hHash`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: CryptCreateHash။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HCRYPTHASH` | CryptoAPI (အဟောင်း) hash အလုပ်ရဲ့ handle |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| `HCRYPTPROV` | CryptoAPI provider ရဲ့ handle |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` (`GetLastError()` နဲ့ စစ်)။

| Error | အဓိပ္ပာယ် |
|---|---|
| ERROR_INVALID_HANDLE | hash ရဲ့ handle မမှန်ဘူး |
| NTE_BAD_HASH_STATE (0x8009000C) | Hash ကို တန်ဖိုးထုတ်ပြီးသား / အခြေအနေ မမှန်ဘူး |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#include <string.h>
#pragma comment(lib, "advapi32.lib")

int main(void) {
    HCRYPTPROV hProv = 0;
    HCRYPTHASH hHash = 0;
    BYTE hash[32];
    DWORD cbHash = sizeof(hash);
    const char *msg = "hello gwapi";

    CryptAcquireContextW(&hProv, NULL, NULL, PROV_RSA_AES,
                         CRYPT_VERIFYCONTEXT);
    if (!CryptCreateHash(hProv, CALG_SHA_256, 0, 0, &hHash))
        return 1;
    if (!CryptHashData(hHash, (const BYTE *)msg,
                       (DWORD)strlen(msg), 0))
        return 1;
    if (CryptGetHashParam(hHash, HP_HASHVAL, hash, &cbHash, 0)) {
        for (DWORD i = 0; i < cbHash; i++) printf("%02x", hash[i]);
        printf("\n");
    }
    CryptDestroyHash(hHash);
    CryptReleaseContext(hProv, 0);
    return 0;
}
```
