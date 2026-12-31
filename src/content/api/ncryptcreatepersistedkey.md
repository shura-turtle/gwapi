---
name: NCryptCreatePersistedKey
dll: ncrypt.dll
header: ncrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: "Provider ထဲမှာ နာမည်နဲ့ သိမ်းထားမယ့် key အသစ် ဆောက်ဖို့ စတင်တာ။ Property တွေ သတ်မှတ်ပြီး NCryptFinalizeKey ခေါ်မှ တကယ် သိမ်းပြီးသား ဖြစ်တယ်။"
why_use: "Private key ကို ကိုယ့်ဖိုင်ထဲ plaintext မသိမ်းချင်တဲ့အခါ။ Windows က user account နဲ့ ကာကွယ်ပြီး သိမ်းပေးတယ်၊ နာမည်နဲ့ နောက်တစ်ခါ NCryptOpenKey နဲ့ ပြန်ဖွင့်လို့ရတယ်။"
related: ["NCryptOpenStorageProvider", "NCryptSignHash", "NCryptEncrypt", "BCryptGenerateKeyPair"]
pitfalls:
  - "ဒါခေါ်ရုံနဲ့ မပြီးဘူး — NCryptSetProperty (ဥပမာ NCRYPT_LENGTH_PROPERTY) သတ်မှတ်ပြီး NCryptFinalizeKey ခေါ်ရတယ်။ Finalize မလုပ်ရင် key သုံးလို့မရဘူး၊ သိမ်းလည်း မသိမ်းဘူး။"
  - "pszKeyName = NULL ဆိုရင် ခဏသုံး (ephemeral) key ပဲ ဖြစ်တယ် — သိမ်းမထားဘူး။ နာမည်ပေးမှ persisted ဖြစ်တာ။"
  - "နာမည်တူ key ရှိပြီးသားဆိုရင် NTE_EXISTS (0x8009000F) ကျတယ်။ အစားထိုးချင်ရင် NCRYPT_OVERWRITE_KEY_FLAG ထည့် — ဒါပေမဲ့ အဟောင်း key ပျောက်သွားမယ် သတိထား။"
  - "NCRYPT_MACHINE_KEY_FLAG မပါရင် key က လက်ရှိ user အတွက်ပဲ။ ပါရင် စက်တစ်ခုလုံးအတွက် (admin အခွင့် လိုတတ်တယ်)။"
  - "dwLegacyKeySpec က ပုံမှန် 0။ Algorithm နာမည်က BCRYPT_RSA_ALGORITHM (L\"RSA\")၊ NCRYPT_ECDSA_P256_ALGORITHM စသဖြင့် — bcrypt.h က constant တွေလည်း သုံးလို့ရတယ်။"
keywords: ["ncrypt", "persisted key", "key သိမ်း", "rsa key ဆောက်", "key store"]
last_updated: "2026-12-30"
---

## Prototype

```c
SECURITY_STATUS NCryptCreatePersistedKey(
  NCRYPT_PROV_HANDLE  hProvider,
  NCRYPT_KEY_HANDLE  *phKey,
  LPCWSTR             pszAlgId,
  LPCWSTR             pszKeyName,
  DWORD               dwLegacyKeySpec,
  DWORD               dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hProvider | <span class="sal sal-in">[in]</span> | NCRYPT_PROV_HANDLE | NCryptOpenStorageProvider က ရတဲ့ provider handle |
| phKey | <span class="sal sal-out">[out]</span> | NCRYPT_KEY_HANDLE* | ရလာမယ့် key handle (OUT) |
| pszAlgId | <span class="sal sal-in">[in]</span> | LPCWSTR | Algorithm နာမည် — `BCRYPT_RSA_ALGORITHM` L"RSA"၊ `NCRYPT_ECDSA_P256_ALGORITHM` L"ECDSA_P256" စသဖြင့် |
| pszKeyName | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | LPCWSTR | Key နာမည် — နောက်တစ်ခါ ဒီနာမည်နဲ့ ပြန်ဖွင့်ရတယ်။ `NULL` ဆို ခဏသုံး key |
| dwLegacyKeySpec | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန် `0` |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | `NCRYPT_MACHINE_KEY_FLAG` (0x20) စက်တစ်ခုလုံး၊ `NCRYPT_OVERWRITE_KEY_FLAG` (0x80) အစားထိုး၊ `NCRYPT_SILENT_FLAG` (0x40) UI မပြ |

### Finalize မတိုင်ခင် သတ်မှတ်တတ်တဲ့ property တွေ (NCryptSetProperty နဲ့)

| Constant | Value | Meaning |
|---|---|---|
| `NCRYPT_LENGTH_PROPERTY` | L"Length" | Key အရွယ် bit နဲ့ (DWORD) — RSA ဆို 2048/3072 |
| `NCRYPT_EXPORT_POLICY_PROPERTY` | L"Export Policy" | Export ခွင့်ပြုမပြု (DWORD) — `NCRYPT_ALLOW_EXPORT_FLAG` (0x1) |
| `NCRYPT_KEY_USAGE_PROPERTY` | L"Key Usage" | သုံးခွင့် — `NCRYPT_ALLOW_SIGNING_FLAG` (0x2), `NCRYPT_ALLOW_DECRYPT_FLAG` (0x1) |
| `NCRYPT_UI_POLICY_PROPERTY` | L"UI Policy" | သုံးတိုင်း PIN/ခွင့်ပြုချက် တောင်းမတောင်း |

## Values

**[dwFlags (NCRYPT_*), Provider / algorithm နာမည်များ Values →](/gwapi/api/ncryptcreatepersistedkey/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hProvider`** — provider ရဲ့ handle။
- **`phKey`** — key ရဲ့ handle (OUT)။ NCryptFreeObject နဲ့ handle ပိတ်ရတယ် (key ကိုယ်တိုင် store ထဲမှာ ကျန်တယ်၊ ဖျက်ချင်ရင် NCryptDeleteKey)။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — BCrypt key handle ကို NCrypt နေရာမှာ ပေးရင် error ကျတယ်။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် သက်ဆိုင်ရာ API နဲ့ ပိတ်ရတယ် (BCrypt key ဆို BCryptDestroyKey၊ NCrypt ဆို NCryptFreeObject၊ cert store ဆို CertCloseStore)။ CloseHandle နဲ့ မပိတ်နဲ့။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `NCRYPT_PROV_HANDLE` | Key storage provider (key သိမ်းတဲ့နေရာ) ရဲ့ handle — NCryptOpenStorageProvider ကရတာ၊ NCryptFreeObject နဲ့ ပိတ်ရတယ် |
| `NCRYPT_KEY_HANDLE` | NCrypt key ရဲ့ handle — provider ထဲမှာ သိမ်းထားတဲ့ (သို့) ခဏသုံး key ကို ညွှန်းတယ်။ NCryptFreeObject နဲ့ ပိတ်ရတယ် |
| `LPCWSTR` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ C = constant၊ API က ဖတ်ပဲဖတ်တယ်။ စာသားအဆုံး `\0` နဲ့ ပိတ်ထားရတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag တွေမှာ အသုံးများတယ် |
| `SECURITY_STATUS` | NCrypt ပြန်ပေးတဲ့ အခြေအနေကုဒ် (LONG)။ `ERROR_SUCCESS` (0) ဆို အောင်မြင်တယ်။ ကျရင် NTE_* ကုဒ် (0x8009xxxx) ပြန်တယ် |
| `Provider` | Crypto အလုပ်ကို တကယ်လုပ်ပေးတဲ့ အစိတ်အပိုင်း။ BCrypt မှာ algorithm provider၊ NCrypt မှာ key storage provider (KSP) |
| `NULL` | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`SECURITY_STATUS` ပြန်တယ်။ `ERROR_SUCCESS` (0) ဆို အောင်မြင်တယ်။ ကျရင် NTE_* ကုဒ် ပြန်တယ် — `GetLastError()` မဟုတ်ဘူး၊ return တန်ဖိုးကိုပဲ စစ်။

| Code | Meaning |
|---|---|
| 0 ERROR_SUCCESS | Key အခွံ ဆောက်ပြီးပြီ (finalize လုပ်ရဦးမယ်) |
| 0x8009000F NTE_EXISTS | နာမည်တူ key ရှိပြီးသား |
| 0x80090029 NTE_NOT_SUPPORTED | Algorithm ကို provider က မထောက်ပံ့ဘူး |
| 0x80090026 NTE_INVALID_HANDLE | Provider handle မှားနေတယ် |

## Example

```c
#include <windows.h>
#include <ncrypt.h>
#include <bcrypt.h>
#include <stdio.h>
#pragma comment(lib, "ncrypt.lib")

int main(void) {
    NCRYPT_PROV_HANDLE hProv = 0;
    NCRYPT_KEY_HANDLE hKey = 0;
    DWORD bits = 2048;
    SECURITY_STATUS st;

    NCryptOpenStorageProvider(&hProv, MS_KEY_STORAGE_PROVIDER, 0);

    /* နာမည်နဲ့ RSA key ဆောက်ဖို့ စတင် (NULL နာမည်ဆို ခဏသုံး) */
    st = NCryptCreatePersistedKey(hProv, &hKey, BCRYPT_RSA_ALGORITHM,
                                  L"gwapi-demo-key", 0, 0);
    if (st != ERROR_SUCCESS) { printf("create 0x%08lx\n", st); return 1; }

    /* finalize မတိုင်ခင် key အရွယ် သတ်မှတ် */
    NCryptSetProperty(hKey, NCRYPT_LENGTH_PROPERTY,
                      (PBYTE)&bits, sizeof(bits), NCRYPT_PERSIST_FLAG);

    /* ဒီအဆင့်မှ တကယ် ဆောက်ပြီး သိမ်းတယ် */
    st = NCryptFinalizeKey(hKey, 0);
    printf("finalize st=0x%08lx\n", st);

    NCryptFreeObject(hKey);     /* handle ပဲ ပိတ်တာ၊ key က store ထဲ ကျန်တယ် */
    NCryptFreeObject(hProv);
    return st == ERROR_SUCCESS ? 0 : 1;
}
```
