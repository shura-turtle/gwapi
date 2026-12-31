---
name: BCryptFinalizeKeyPair
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "BCryptGenerateKeyPair (သို့) BCryptImportKeyPair က ဆောက်ထားတဲ့ key အခွံကို တကယ့် key အဖြစ် အပြီးသတ်ပေးတာ။ ဒါမခေါ်ရင် key ကို သုံးလို့ မရဘူး။"
why_use: "Key ဆောက်တဲ့အဆင့်နဲ့ property သတ်မှတ်တဲ့အဆင့်ကို ခွဲထားလို့။ Generate → (လိုရင် SetProperty) → Finalize → သုံး ဆိုတဲ့ အစဉ်အတိုင်း သွားရတယ်။"
related: ["BCryptGenerateKeyPair", "BCryptImportKeyPair", "BCryptSetProperty", "BCryptSignHash"]
pitfalls:
  - "Finalize မလုပ်ဘဲ BCryptSignHash / BCryptExportKey ခေါ်ရင် STATUS_INVALID_PARAMETER (0xC000000D) ကျတယ်။"
  - "Finalize ပြီးသွားရင် property ထပ်ပြောင်းလို့ မရတော့ဘူး — curve/length စတာတွေ အရင်သတ်မှတ်ထား။"
  - "နှစ်ခါ finalize လုပ်လို့ မရဘူး။"
  - "RSA key ဆောက်တာ နှေးနိုင်တယ် (2048-bit ဆို မီလီစက္ကန့် ရာချီ) — finalize အဆင့်မှာပဲ တကယ်တွက်တာ။ UI thread မှာ မခေါ်နဲ့။"
keywords: ["bcrypt", "finalize key", "key အပြီးသတ်", "rsa", "ecdsa"]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptFinalizeKeyPair(
  BCRYPT_KEY_HANDLE hKey,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hKey | <span class="sal sal-in">[in]</span> | BCRYPT_KEY_HANDLE | BCryptGenerateKeyPair / BCryptImportKeyPair က ရထားတဲ့ key handle |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | ပုံမှန် `0` |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/api/bcryptfinalizekeypair/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hKey`** — အခွံအဆင့် key ရဲ့ handle။ Finalize ပြီးရင် ဒီ handle ကိုပဲ ဆက်သုံးရတယ် (handle အသစ် မရဘူး)။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_KEY_HANDLE` | BCrypt key ရဲ့ handle — key ကိုယ်တိုင် မဟုတ်ဘူး။ BCryptDestroyKey နဲ့ ပိတ်ရတယ် |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ `BCRYPT_SUCCESS(st)` နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး |
| `Handle` | Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ အမျိုးအစားမတူတဲ့ handle တွေ ရောသုံးလို့ မရဘူး |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(st)` (st >= 0) ဆို အောင်မြင်တယ်။ `GetLastError()` မသုံးနဲ့ — BCrypt က အဲဒါကို မသတ်မှတ်ဘူး။

| Code | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | Key သုံးလို့ရပြီ |
| 0xC000000D STATUS_INVALID_PARAMETER | Handle မှားတာ၊ ဒါမှမဟုတ် finalize ပြီးသားကို ထပ်ခေါ်တာ |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;

    /* ECDSA P-256: curve က algorithm ID ထဲမှာတင် ပါတယ် */
    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_ECDSA_P256_ALGORITHM, NULL, 0);
    BCryptGenerateKeyPair(hAlg, &hKey, 256, 0);

    /* property ပြောင်းချင်ရင် ဒီနေရာမှာ BCryptSetProperty အရင်ခေါ် */
    NTSTATUS st = BCryptFinalizeKeyPair(hKey, 0);
    printf("finalize st=0x%08lx\n", st);

    BCryptDestroyKey(hKey);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return BCRYPT_SUCCESS(st) ? 0 : 1;
}
```
