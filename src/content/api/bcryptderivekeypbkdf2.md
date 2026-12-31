---
name: BCryptDeriveKeyPBKDF2
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows 7+
summary: "Password + salt ကနေ PBKDF2 နည်းနဲ့ key ထုတ်ပေးတာ။ Password ကို တိုက်ရိုက် key အဖြစ် မသုံးဘဲ အကြိမ်ပေါင်းများစွာ hash လုပ်ပြီး နှေးအောင် လုပ်ထားတာ။"
why_use: "User password နဲ့ data encrypt လုပ်ချင်တဲ့အခါ၊ ဒါမှမဟုတ် password သိမ်းတဲ့အခါ။ Salt မတူရင် password တူရင်တောင် key မတူဘူး၊ iteration များရင် brute-force နှေးတယ်။"
related: ["BCryptKeyDerivation", "BCryptOpenAlgorithmProvider", "BCryptGenRandom", "BCryptEncrypt"]
pitfalls:
  - "hPrf ကို ဖွင့်တဲ့အခါ BCRYPT_ALG_HANDLE_HMAC_FLAG ပါရမယ် — မပါရင် error ကျတယ်။"
  - "Salt က user တစ်ယောက်ချင်း ကျပန်းထုတ်ပြီး သိမ်းထားရမယ် (16 bytes အနည်းဆုံး၊ BCryptGenRandom နဲ့ ထုတ်)။ Salt က လျှို့ဝှက်စရာ မဟုတ်ဘူး၊ ဒါပေမဲ့ တူညီတဲ့ salt ပြန်မသုံးနဲ့။"
  - "Iteration အရေအတွက် နည်းရင် မလုံခြုံဘူး။ SHA-256 အတွက် လက်ရှိ အကြံပြုချက်က 600,000 ဝန်းကျင် (OWASP) — စက်အလိုက် ညှိ၊ ဒါပေမဲ့ 100,000 အောက် မလျှော့နဲ့။"
  - "Password byte တွေ encoding တသမတ်တည်း ရှိရမယ် — UTF-8 လား UTF-16 လား ဆုံးဖြတ်ပြီး အမြဲတမ်း အဲဒီအတိုင်း သုံး၊ မဟုတ်ရင် key မတူတော့ဘူး။"
  - "Password ကိုယ်တိုင်ကို သိမ်းမထားနဲ့ — derived key (သို့) သူ့ရဲ့ hash ကိုပဲ သိမ်း။"
keywords: ["bcrypt", "pbkdf2", "password ကနေ key", "salt", "iteration", "derive key"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptDeriveKeyPBKDF2(
  BCRYPT_ALG_HANDLE hPrf,
  PUCHAR            pbPassword,
  ULONG             cbPassword,
  PUCHAR            pbSalt,
  ULONG             cbSalt,
  ULONGLONG         cIterations,
  PUCHAR            pbDerivedKey,
  ULONG             cbDerivedKey,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hPrf | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | Hash algorithm handle — `BCRYPT_SHA256_ALGORITHM` ကို `BCRYPT_ALG_HANDLE_HMAC_FLAG` နဲ့ ဖွင့်ထားတာ |
| pbPassword | <span class="sal sal-in">[in]</span> | PUCHAR | Password byte တွေ |
| cbPassword | <span class="sal sal-in">[in]</span> | ULONG | Password အရွယ် (bytes) |
| pbSalt | <span class="sal sal-in">[in]</span> | PUCHAR | Salt byte တွေ (ကျပန်း၊ user တစ်ယောက်ချင်း မတူတာ) |
| cbSalt | <span class="sal sal-in">[in]</span> | ULONG | Salt အရွယ် — 16 bytes အနည်းဆုံး အကြံပြု |
| cIterations | <span class="sal sal-in">[in]</span> | ULONGLONG | ထပ်ခါထပ်ခါ hash လုပ်မယ့် အကြိမ်ရေ |
| pbDerivedKey | <span class="sal sal-out">[out]</span> | PUCHAR | ထုတ်လာတဲ့ key ထည့်မယ့် buffer |
| cbDerivedKey | <span class="sal sal-in">[in]</span> | ULONG | လိုချင်တဲ့ key အရွယ် (AES-256 ဆို 32) |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | ပုံမှန် `0` |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/api/bcryptderivekeypbkdf2/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hPrf`** — HMAC hash algorithm ရဲ့ handle။ ရတဲ့နေရာ: BCryptOpenAlgorithmProvider (HMAC flag နဲ့)။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_ALG_HANDLE` | BCrypt algorithm (AES/RSA/SHA256 စသည်) ရဲ့ handle — BCryptOpenAlgorithmProvider ကရတာ |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ (unsigned char*) |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `ULONGLONG` | 64-bit အပေါင်းကိန်း |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ `BCRYPT_SUCCESS(st)` နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး |
| `Salt` | Password ကနေ key ထုတ်တဲ့အခါ ရောထည့်တဲ့ ကျပန်း byte တွေ။ User တစ်ယောက်ချင်း မတူရဘူး၊ လျှို့ဝှက်စရာတော့ မလိုဘူး |
| `Hash` | Data ကို ပုံသေအရွယ် လက်ဗွေလို တန်ဖိုးအဖြစ် ပြောင်းထားတာ (SHA-256 ဆို 32 bytes)။ Data နည်းနည်းပြောင်းရင် hash လုံးဝပြောင်းတယ် |
| `Buffer` | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် error ကျတယ် |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(st)` (st >= 0) ဆို အောင်မြင်တယ်။ `GetLastError()` မသုံးနဲ့ — BCrypt က အဲဒါကို မသတ်မှတ်ဘူး။

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Key ရပြီ |
| 0xC000000D STATUS_INVALID_PARAMETER | HMAC flag မပါတာ၊ iteration 0 ဖြစ်တာ၊ buffer NULL ဖြစ်တာ |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <string.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hPrf = NULL;
    BYTE salt[16];
    BYTE key[32];                 /* AES-256 key */
    const char *password = "correct horse battery staple";
    NTSTATUS st;

    /* salt ကို ကျပန်းထုတ် — တကယ်ဆို ဒါကို သိမ်းထားရမယ် */
    BCryptGenRandom(NULL, salt, sizeof(salt),
                    BCRYPT_USE_SYSTEM_PREFERRED_RNG);

    /* HMAC flag ပါမှ PBKDF2 အလုပ်လုပ်တယ် */
    BCryptOpenAlgorithmProvider(&hPrf, BCRYPT_SHA256_ALGORITHM, NULL,
                                BCRYPT_ALG_HANDLE_HMAC_FLAG);

    st = BCryptDeriveKeyPBKDF2(hPrf,
             (PUCHAR)password, (ULONG)strlen(password),
             salt, sizeof(salt),
             600000,              /* iteration — များလေ နှေးလေ လုံခြုံလေ */
             key, sizeof(key), 0);
    printf("derive st=0x%08lx key[0]=%02x\n", st, key[0]);

    SecureZeroMemory(key, sizeof(key));
    BCryptCloseAlgorithmProvider(hPrf, 0);
    return BCRYPT_SUCCESS(st) ? 0 : 1;
}
```
