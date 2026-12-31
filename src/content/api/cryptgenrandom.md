---
name: CryptGenRandom
dll: advapi32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: >-
  အဟောင်း CryptoAPI နဲ့ လုံခြုံတဲ့ ကျပန်း bytes ထုတ်တာ။
  **Deprecated** — code အသစ်ဆို BCryptGenRandom သုံးပါ။
why_use: >-
  အဟောင်း CAPI code ထဲမှာ key/IV/salt ထုတ်ဖို့။ အသစ်ရေးမယ်ဆိုရင်
  provider context ဖွင့်စရာမလိုတဲ့ BCryptGenRandom
  (NULL handle + BCRYPT_USE_SYSTEM_PREFERRED_RNG) က ပိုလွယ်တယ်။
related: [CryptAcquireContextW, BCryptGenRandom]
pitfalls:
  - "Deprecated API — code အသစ်မှာ BCryptGenRandom သုံးပါ။"
  - "အရင် CryptAcquireContextW နဲ့ context ဖွင့်ထားရတယ် (CRYPT_VERIFYCONTEXT နဲ့ ရတယ်)။"
  - "rand() နဲ့ အစားမထိုးနဲ့ — လုံခြုံရေးအလုပ်မှာ မှန်းလို့ရတဲ့ ကျပန်းက အန္တရာယ်ပဲ။"
keywords: [cryptoapi, deprecated, random, ကျပန်း, အဟောင်း]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptGenRandom(
  HCRYPTPROV hProv,
  DWORD      dwLen,
  BYTE      *pbBuffer
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProv | <span class="sal sal-in">[in]</span> | HCRYPTPROV | CryptAcquireContextW က ရတဲ့ context |
| dwLen | <span class="sal sal-in">[in]</span> | DWORD | လိုချင်တဲ့ bytes အရေအတွက် |
| pbBuffer | <span class="sal sal-out">[out]</span> | BYTE* | Random bytes ထည့်ပေးမယ့် buffer |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### dwFlags

| Name | Hex | Meaning |
|---|---|---|
| `0` | `0x0` | Flag မရှိ — ပုံမှန် random byte ထုတ် |

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hProv`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: CryptAcquireContextW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HCRYPTPROV` | CryptoAPI provider ရဲ့ handle |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` (`GetLastError()` နဲ့ စစ်)။

| Error | အဓိပ္ပာယ် |
|---|---|
| ERROR_INVALID_HANDLE | context ရဲ့ handle မမှန်ဘူး |
| NTE_FAIL (0x80090020) | Provider အတွင်းပိုင်း ကျတာ |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#pragma comment(lib, "advapi32.lib")

int main(void) {
    HCRYPTPROV hProv = 0;
    BYTE buf[32];

    if (!CryptAcquireContextW(&hProv, NULL, NULL, PROV_RSA_AES,
                              CRYPT_VERIFYCONTEXT))
        return 1;
    if (CryptGenRandom(hProv, sizeof(buf), buf))
        printf("random ok\n");
    else
        printf("fail: 0x%08lx\n", GetLastError());
    CryptReleaseContext(hProv, 0);
    return 0;
}
```
