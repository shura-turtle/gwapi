---
name: CryptAcquireContextW
dll: advapi32.dll
header: wincrypt.h
category: crypto
status: documented
min_windows: Windows 2000+
summary: >-
  အဟောင်း CryptoAPI (CAPI) ရဲ့ အဝင်ပေါက် — cryptographic provider
  တစ်ခုနဲ့ ဆက်ပြီး context handle ယူတာ။ Key container ဆိုတဲ့
  သိမ်းထားတဲ့ key အစုကိုလည်း ဒီကနေ ဖွင့်တယ်။
  **Deprecated** — code အသစ်ဆို BCrypt (bcrypt.dll) သုံးပါ။
why_use: >-
  အဟောင်း program တွေ ပြင်ဆင်ထိန်းသိမ်းတဲ့အခါ၊ ဒါမှမဟုတ်
  certificate store နဲ့ ဆက်စပ်တဲ့ အလုပ်တွေမှာ တွေ့ရတတ်တယ်။
  အသစ်ရေးမယ်ဆိုရင်တော့ BCryptOpenAlgorithmProvider က စပါ။
related: [CryptGenRandom, CryptHashData, CryptEncrypt, CryptDecrypt, BCryptOpenAlgorithmProvider]
pitfalls:
  - "Deprecated API — Microsoft က code အသစ်မှာ BCrypt / NCrypt သုံးဖို့ ညွှန်းထားတယ်။"
  - "Hash/random လို ခဏတာအလုပ်ဆို CRYPT_VERIFYCONTEXT flag ထည့်ပြီး container အမည်မဲ့ ဖွင့်ပါ — key သိမ်းစရာ မလိုဘူး။"
  - "Container နာမည်ပေးပြီး ဖွင့်လို့ NTE_BAD_KEYSET ကျရင် container မရှိသေးတာ — CRYPT_NEWKEYSET flag နဲ့ ပြန်ခေါ်ပြီး အသစ်ဆောက်ရတယ်။"
  - "သုံးပြီးရင် CryptReleaseContext နဲ့ ပြန်လွှတ်ရတယ်။"
keywords: [cryptoapi, capi, deprecated, အဟောင်း, provider, key container, context]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CryptAcquireContextW(
  HCRYPTPROV *phProv,
  LPCWSTR     szContainer,
  LPCWSTR     szProvider,
  DWORD       dwProvType,
  DWORD       dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| phProv | <span class="sal sal-out">[out]</span> | HCRYPTPROV* | ရလာမယ့် context ရဲ့ handle (OUT) |
| szContainer | <span class="sal sal-in">[in]</span> | LPCWSTR | Key container နာမည်။ ခဏတာသုံးဆို `NULL` |
| szProvider | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Provider နာမည် (ဥပမာ `MS_ENH_RSA_AES_PROV_W`)။ `NULL` ဆို default |
| dwProvType | <span class="sal sal-in">[in]</span> | DWORD | Provider အမျိုးအစား — AES လိုချင်ရင် `PROV_RSA_AES` |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `CRYPT_VERIFYCONTEXT` (သိမ်းစရာမလို)၊ `CRYPT_NEWKEYSET` (container အသစ်ဆောက်) စသဖြင့် |

## Values

**[dwProvType (PROV_*), dwFlags (CRYPT_*) Values →](/gwapi/api/cryptacquirecontextw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`phProv`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HCRYPTPROV` | CryptoAPI provider ရဲ့ handle |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ် မပြောင်းဘူး။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Context** | thread ရဲ့ CPU register တန်ဖိုးတွေ အကုန်စုထားတာ။ Thread ရပ်ထားတုန်း ဘယ်နေရာရောက်နေလဲ သိဖို့/ပြောင်းဖို့ သုံးတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

အောင်မြင်ရင် `TRUE`၊ ကျရင် `FALSE` — အကြောင်းကို `GetLastError()` နဲ့ ကြည့်ရတယ် (BCrypt လို NTSTATUS မဟုတ်ဘူး)။

| Error | အဓိပ္ပာယ် |
|---|---|
| NTE_BAD_KEYSET (0x80090016) | Container မရှိဘူး / ဝင်ခွင့်မရဘူး — `CRYPT_NEWKEYSET` နဲ့ ပြန်စမ်းကြည့် |
| NTE_KEYSET_NOT_DEF (0x80090019) | Provider အမျိုးအစား မရှိဘူး |
| NTE_PROV_TYPE_NOT_DEF (0x80090017) | dwProvType မှားနေတယ် |

## Example

```c
#include <windows.h>
#include <wincrypt.h>
#include <stdio.h>
#pragma comment(lib, "advapi32.lib")

int main(void) {
    HCRYPTPROV hProv = 0;

    /* ခဏတာသုံးဖို့ — container မလို */
    if (!CryptAcquireContextW(&hProv, NULL, NULL, PROV_RSA_AES,
                              CRYPT_VERIFYCONTEXT)) {
        printf("fail: 0x%08lx\n", GetLastError());
        return 1;
    }
    /* ... CryptGenRandom / CryptCreateHash စသဖြင့် ... */
    CryptReleaseContext(hProv, 0);
    return 0;
}
```
