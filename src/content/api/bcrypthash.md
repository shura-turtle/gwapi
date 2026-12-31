---
name: BCryptHash
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows 8+
summary: >-
  Data တစ်ခုလုံးကို တစ်ခါတည်းခေါ်ပြီး hash (လက်ဗွေလို အကျဉ်းချုပ်)
  ထုတ်ပေးတာ။ SHA-256 ဆို ဘယ်လောက်ကြီးတဲ့ data ဖြစ်ဖြစ်
  32 bytes hash ပဲ ထွက်တယ်။
why_use: >-
  File / data ပြောင်းသွားလား စစ်ဖို့၊ password သိမ်းဖို့ (salt နဲ့တွဲ)၊
  လက်မှတ်ထိုးဖို့ အခြေခံ။ Data က လက်ထဲမှာ အကုန်ရှိပြီးသားဆိုရင်
  CreateHash → HashData → FinishHash သုံးဆင့်အစား ဒီတစ်ခေါ်တည်းနဲ့ ပြီးတယ်။
related: [BCryptCreateHash, BCryptFinishHash, BCryptOpenAlgorithmProvider]
pitfalls:
  - "Windows 8 က စရတာ — Vista/7 မှာ မရှိဘူး။ အဲဒီအဟောင်းတွေ ထောက်ပံ့ရမယ်ဆို BCryptCreateHash လမ်းကို သုံး။"
  - "Output buffer က hash အရွယ်အတိအကျ ဖြစ်ရတယ် (SHA-256 = 32)။ အရွယ်ကို BCRYPT_HASH_LENGTH property နဲ့ မေးလို့ရတယ်။"
  - "HMAC လိုချင်ရင် algorithm ဖွင့်တဲ့အခါ BCRYPT_ALG_HANDLE_HMAC_FLAG ထည့်ပြီး pbSecret မှာ HMAC key ပေးရတယ်။ ပုံမှန် hash ဆို pbSecret = NULL, cbSecret = 0။"
  - "Return က NTSTATUS — BCRYPT_SUCCESS(status) နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး။"
keywords: [bcrypt, sha256, hash, လက်ဗွေ, အကျဉ်းချုပ်, hmac, တစ်ခါတည်း]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptHash(
  BCRYPT_ALG_HANDLE hAlgorithm,
  PUCHAR            pbSecret,
  ULONG             cbSecret,
  PUCHAR            pbInput,
  ULONG             cbInput,
  PUCHAR            pbOutput,
  ULONG             cbOutput
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hAlgorithm | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | Hash algorithm ရဲ့ handle (ဥပမာ SHA256) |
| pbSecret | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | HMAC key။ ပုံမှန် hash ဆို `NULL` |
| cbSecret | <span class="sal sal-in">[in]</span> | ULONG | HMAC key အရွယ်။ ပုံမှန်ဆို `0` |
| pbInput | <span class="sal sal-in">[in]</span> | PUCHAR | Hash လုပ်မယ့် data |
| cbInput | <span class="sal sal-in">[in]</span> | ULONG | Data အရွယ် |
| pbOutput | <span class="sal sal-out">[out]</span> | PUCHAR | Hash ထည့်မယ့် buffer |
| cbOutput | <span class="sal sal-in">[in]</span> | ULONG | Buffer အရွယ် — hash အရွယ်အတိအကျ (SHA-256 = 32) |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/api/bcrypthash/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hAlgorithm`** — crypto algorithm ရဲ့ handle။ ရတဲ့နေရာ: BCryptOpenAlgorithmProvider။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_ALG_HANDLE` | BCrypt algorithm (AES/SHA256 စသည်) ရဲ့ handle — BCryptOpenAlgorithmProvider ကရတာ |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(status)` (status >= 0) ဆို အောင်မြင်တယ်။

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Output အရွယ် မှားနေတာ၊ handle မှားတာ |
| 0xC0000008 STATUS_INVALID_HANDLE | algorithm ရဲ့ handle မမှန်ဘူး |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <string.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BYTE hash[32]; /* SHA-256 = 32 bytes */
    const char *msg = "hello gwapi";
    NTSTATUS st;

    st = BCryptOpenAlgorithmProvider(&hAlg,
             BCRYPT_SHA256_ALGORITHM, NULL, 0);
    if (!BCRYPT_SUCCESS(st)) return 1;

    st = BCryptHash(hAlg, NULL, 0, (PUCHAR)msg, (ULONG)strlen(msg),
             hash, sizeof(hash));
    if (BCRYPT_SUCCESS(st)) {
        for (int i = 0; i < 32; i++) printf("%02x", hash[i]);
        printf("\n");
    }
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
