---
name: BCryptGenerateSymmetricKey
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  ကိုယ့်မှာ ရှိပြီးသား secret key bytes (ဥပမာ AES-256 ဆို 32 bytes) ကို
  BCrypt သုံးလို့ရတဲ့ key handle အဖြစ် ပြောင်းပေးတာ။
  နာမည်မှာ Generate ပါပေမယ့် key အသစ် ကျပန်းထုတ်ပေးတာ မဟုတ်ဘူး —
  ပေးတဲ့ bytes ကိုပဲ key object ထဲ ထည့်ပေးတာ။
why_use: >-
  BCryptEncrypt / BCryptDecrypt က raw bytes ကို တိုက်ရိုက် လက်မခံဘူး၊
  key handle ပဲ လက်ခံတယ်။ ဒါကြောင့် encrypt မလုပ်ခင် ဒီ API နဲ့
  key handle အရင် ဆောက်ရတယ်။
related: [BCryptOpenAlgorithmProvider, BCryptEncrypt, BCryptDecrypt, BCryptGenRandom]
pitfalls:
  - "Key object အတွက် memory ကို ကိုယ်တိုင် နေရာပေးရတယ်။ အရွယ်ကို BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH, ...) နဲ့ အရင်မေးရတယ် — မှန်းပြီး မပေးနဲ့။"
  - "Key object buffer ကို key သုံးနေသရွေ့ အသက်ရှင်နေရမယ်၊ free မလုပ်နဲ့။ ပြီးမှ BCryptDestroyKey ခေါ်ပြီး free လုပ်။"
  - "Chaining mode (CBC/GCM စသဖြင့်) ကို key မဆောက်ခင် algorithm handle မှာ BCRYPT_CHAINING_MODE property နဲ့ သတ်မှတ်ရတယ်။"
  - "Return က NTSTATUS — BCRYPT_SUCCESS(status) နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး။"
keywords: [bcrypt, aes key, symmetric key, key ဆောက်, လျှို့ဝှက်သော့, object length]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptGenerateSymmetricKey(
  BCRYPT_ALG_HANDLE  hAlgorithm,
  BCRYPT_KEY_HANDLE *phKey,
  PUCHAR             pbKeyObject,
  ULONG              cbKeyObject,
  PUCHAR             pbSecret,
  ULONG              cbSecret,
  ULONG              dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hAlgorithm | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | BCryptOpenAlgorithmProvider က ရတဲ့ handle (ဥပမာ AES) |
| phKey | <span class="sal sal-out">[out]</span> | BCRYPT_KEY_HANDLE* | ရလာမယ့် key ရဲ့ handle (OUT) |
| pbKeyObject | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | Key object ထားဖို့ ကိုယ်ပေးတဲ့ buffer |
| cbKeyObject | <span class="sal sal-in">[in]</span> | ULONG | အဲဒီ buffer အရွယ် — `BCRYPT_OBJECT_LENGTH` နဲ့ မေးထားတာ |
| pbSecret | <span class="sal sal-in">[in]</span> | PUCHAR | တကယ့် key bytes (AES-256 ဆို 32 bytes) |
| cbSecret | <span class="sal sal-in">[in]</span> | ULONG | Key bytes အရွယ် |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | `0` ထားရတယ် (reserved) |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/api/bcryptgeneratesymmetrickey/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hAlgorithm`** — crypto algorithm ရဲ့ handle။ ရတဲ့နေရာ: BCryptOpenAlgorithmProvider။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`phKey`** — registry key ရဲ့ handle။ ရတဲ့နေရာ: RegOpenKeyExW / RegCreateKeyExW။ လိုတဲ့အခွင့်: KEY_READ/KEY_WRITE စတဲ့ တောင်းထားတဲ့ access အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_ALG_HANDLE` | BCrypt algorithm (AES/SHA256 စသည်) ရဲ့ handle — BCryptOpenAlgorithmProvider ကရတာ |
| `BCRYPT_KEY_HANDLE` | BCrypt key ရဲ့ handle — BCryptGenerateSymmetricKey စသည်ကရတာ |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(status)` (status >= 0) ဆို အောင်မြင်တယ်။

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Key အရွယ် မမှန်တာ (AES ဆို 16/24/32 bytes ပဲ ရတယ်)၊ buffer သေးတာ |
| 0xC0000008 STATUS_INVALID_HANDLE | algorithm ရဲ့ handle မှားနေတယ် |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_KEY_HANDLE hKey = NULL;
    BYTE secret[32] = {0}; /* တကယ်ဆို လုံခြုံတဲ့နေရာက လာရမယ် */
    DWORD cbObj = 0, cbData = 0;
    PUCHAR pbObj = NULL;
    NTSTATUS st;

    st = BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_AES_ALGORITHM, NULL, 0);
    if (!BCRYPT_SUCCESS(st)) return 1;

    /* key object ဘယ်လောက်ကြီးလဲ အရင်မေး */
    st = BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH,
             (PUCHAR)&cbObj, sizeof(cbObj), &cbData, 0);
    if (!BCRYPT_SUCCESS(st)) goto done;
    pbObj = (PUCHAR)malloc(cbObj);

    st = BCryptGenerateSymmetricKey(hAlg, &hKey, pbObj, cbObj,
             secret, sizeof(secret), 0);
    printf(BCRYPT_SUCCESS(st) ? "key ok\n" : "key fail 0x%08lx\n", st);

done:
    if (hKey) BCryptDestroyKey(hKey);
    free(pbObj);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
