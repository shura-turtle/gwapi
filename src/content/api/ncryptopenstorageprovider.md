---
name: NCryptOpenStorageProvider
dll: ncrypt.dll
header: ncrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Key storage provider (KSP — key တွေ သိမ်းပေးတဲ့နေရာ) ကို ဖွင့်ပြီး provider handle ယူတာ။ NCrypt အလုပ်မှန်သမျှ ဒီက စရတယ်။"
why_use: "BCrypt က key ကို memory ထဲမှာပဲ ထားတယ်။ NCrypt က key ကို Windows ရဲ့ key store / TPM / smart card ထဲမှာ နာမည်နဲ့ သိမ်းထားပေးတယ် — program ပိတ်ပြီး ပြန်ဖွင့်လည်း key ကျန်တယ်။"
related: ["NCryptCreatePersistedKey", "NCryptEncrypt", "NCryptSignHash"]
pitfalls:
  - "Provider နာမည် မှားရင် NTE_PROV_NOT_FOUND (0x80090014) ကျတယ်။ Constant သုံးတာ အမှားနည်းတယ်။"
  - "သုံးပြီးရင် NCryptFreeObject နဲ့ ပိတ်ရတယ် — CloseHandle မဟုတ်ဘူး။"
  - "Return က SECURITY_STATUS — ERROR_SUCCESS (0) နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး။"
  - "Link လုပ်ဖို့ ncrypt.lib လိုတယ် (bcrypt.lib နဲ့ မတူဘူး)။"
keywords: ["ncrypt", "key storage provider", "ksp", "provider ဖွင့်", "tpm", "smart card"]
last_updated: "2026-12-30"
---

## Prototype

```c
SECURITY_STATUS NCryptOpenStorageProvider(
  NCRYPT_PROV_HANDLE *phProvider,
  LPCWSTR             pszProviderName,
  DWORD               dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| phProvider | <span class="sal sal-out">[out]</span> | NCRYPT_PROV_HANDLE* | ရလာမယ့် provider handle (OUT) |
| pszProviderName | <span class="sal sal-in">[in]</span> | LPCWSTR | Provider နာမည် (အောက်ဇယား) |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန် `0` |

### Provider နာမည်တွေ

| Constant | တန်ဖိုး | ဘာလဲ |
|---|---|---|
| `MS_KEY_STORAGE_PROVIDER` | L"Microsoft Software Key Storage Provider" | ပုံမှန် software store (အသုံးအများဆုံး) |
| `MS_PLATFORM_KEY_STORAGE_PROVIDER` | L"Microsoft Platform Crypto Provider" | TPM chip ထဲမှာ key သိမ်းတယ် — key က စက်ပြင်ပ မထွက်ဘူး |
| `MS_SMART_CARD_KEY_STORAGE_PROVIDER` | L"Microsoft Smart Card Key Storage Provider" | Smart card ပေါ်က key တွေ |

## Values

**[dwFlags (NCRYPT_*), Provider / algorithm နာမည်များ Values →](/gwapi/api/ncryptopenstorageprovider/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`phProvider`** — provider ရဲ့ handle (OUT)။ NCryptCreatePersistedKey စတာတွေမှာ ပေးရတယ်၊ NCryptFreeObject နဲ့ ပိတ်ရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `NCRYPT_PROV_HANDLE` | Key storage provider (key သိမ်းတဲ့နေရာ) ရဲ့ handle — NCryptOpenStorageProvider ကရတာ၊ NCryptFreeObject နဲ့ ပိတ်ရတယ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ်။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag တွေမှာ အသုံးများတယ် |
| `SECURITY_STATUS` | NCrypt ပြန်ပေးတဲ့ အခြေအနေကုဒ် (LONG)။ `ERROR_SUCCESS` (0) ဆို အောင်မြင်တယ်။ ကျရင် NTE_* ကုဒ် (0x8009xxxx) ပြန်တယ် |
| `Provider` | Crypto အလုပ်ကို တကယ်လုပ်ပေးတဲ့ အစိတ်အပိုင်း။ BCrypt မှာ algorithm provider၊ NCrypt မှာ key storage provider (KSP) |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`SECURITY_STATUS` ပြန်တယ်။ `ERROR_SUCCESS` (0) ဆို အောင်မြင်တယ်။ ကျရင် NTE_* ကုဒ် ပြန်တယ် — `GetLastError()` မဟုတ်ဘူး၊ return တန်ဖိုးကိုပဲ စစ်။

| Code | Meaning |
|---|---|
| 0 ERROR_SUCCESS | Provider ဖွင့်ပြီးပြီ |
| 0x80090014 NTE_PROV_NOT_FOUND | Provider နာမည် မရှိဘူး / မတပ်ထားဘူး (TPM မရှိတဲ့စက်မှာ platform provider ဖွင့်တာမျိုး) |
| 0x80090027 NTE_INVALID_PARAMETER | Parameter မှားနေတယ် |

## Example

```c
#include <windows.h>
#include <ncrypt.h>
#include <stdio.h>
#pragma comment(lib, "ncrypt.lib")

int main(void) {
    NCRYPT_PROV_HANDLE hProv = 0;
    SECURITY_STATUS st = NCryptOpenStorageProvider(
        &hProv, MS_KEY_STORAGE_PROVIDER, 0);
    if (st != ERROR_SUCCESS) {
        printf("open fail 0x%08lx\n", st);
        return 1;
    }
    printf("provider open\n");

    /* ဒီ handle ကနေ NCryptCreatePersistedKey စသည် ဆက်လုပ် */
    NCryptFreeObject(hProv);
    return 0;
}
```
