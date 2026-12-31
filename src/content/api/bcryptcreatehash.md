---
name: BCryptCreateHash
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  Data ကို အပိုင်းပိုင်း ခွဲပြီး hash လုပ်ဖို့ hash object တစ်ခု စဖွင့်တာ။
  ဒါဖွင့်ပြီးရင် BCryptHashData နဲ့ data အပိုင်းတွေ တစ်ပိုင်းချင်း
  ကျွေးပြီး နောက်ဆုံး BCryptFinishHash နဲ့ hash ထုတ်ရတယ်။
why_use: >-
  File ကြီးကြီး (GB အဆင့်) ကို memory ထဲ အကုန်မတင်ဘဲ chunk လိုက်
  ဖတ်ပြီး hash လုပ်ချင်တဲ့အခါ။ Data အကုန်လက်ထဲရှိရင်တော့
  BCryptHash တစ်ခါတည်းက ပိုလွယ်တယ် (Windows 8+)။
related: [BCryptFinishHash, BCryptHash, BCryptOpenAlgorithmProvider]
pitfalls:
  - "Hash object အတွက် buffer ကို ကိုယ်တိုင် ပေးရတယ် — အရွယ်ကို BCRYPT_OBJECT_LENGTH property နဲ့ အရင်မေးပါ။ Buffer ကို hash သုံးနေသရွေ့ free မလုပ်နဲ့။"
  - "ပြီးရင် BCryptDestroyHash ခေါ်ရတယ်၊ ပြီးမှ buffer free လုပ်။"
  - "HMAC ဆို algorithm ဖွင့်တုန်းက BCRYPT_ALG_HANDLE_HMAC_FLAG ပါရမယ်၊ pbSecret မှာ key ပေးရတယ်။"
  - "Return က NTSTATUS — BCRYPT_SUCCESS(status) နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး။"
keywords: [bcrypt, hash object, sha256, အပိုင်းလိုက် hash, file hash, hmac]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptCreateHash(
  BCRYPT_ALG_HANDLE   hAlgorithm,
  BCRYPT_HASH_HANDLE *phHash,
  PUCHAR              pbHashObject,
  ULONG               cbHashObject,
  PUCHAR              pbSecret,
  ULONG               cbSecret,
  ULONG               dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hAlgorithm | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | Hash algorithm ရဲ့ handle (ဥပမာ SHA256) |
| phHash | <span class="sal sal-out">[out]</span> | BCRYPT_HASH_HANDLE* | ရလာမယ့် hash ရဲ့ handle (OUT) |
| pbHashObject | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | Hash object ထားဖို့ ကိုယ်ပေးတဲ့ buffer |
| cbHashObject | <span class="sal sal-in">[in]</span> | ULONG | Buffer အရွယ် — `BCRYPT_OBJECT_LENGTH` နဲ့ မေးထားတာ |
| pbSecret | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | PUCHAR | HMAC key။ ပုံမှန် hash ဆို `NULL` |
| cbSecret | <span class="sal sal-in">[in]</span> | ULONG | HMAC key အရွယ်။ ပုံမှန်ဆို `0` |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | `0`။ hash ရဲ့ handle ကို copy ကူးချင်ရင် `BCRYPT_HASH_REUSABLE_FLAG` (Windows 8+) |

## Values

**[dwFlags (BCRYPT_*) Values →](/gwapi/api/bcryptcreatehash/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hAlgorithm`** — crypto algorithm ရဲ့ handle။ ရတဲ့နေရာ: BCryptOpenAlgorithmProvider။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`phHash`** — ပစ္စည်း ရဲ့ handle။ ရတဲ့နေရာ: သက်ဆိုင်ရာ create/open API။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **`dwFlags`** — window ရဲ့ handle။ ရတဲ့နေရာ: CreateWindowExW / FindWindowW။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_ALG_HANDLE` | BCrypt algorithm (AES/SHA256 စသည်) ရဲ့ handle — BCryptOpenAlgorithmProvider ကရတာ |
| `BCRYPT_HASH_HANDLE` | BCrypt hash အလုပ်ရဲ့ handle |
| `PUCHAR` | Byte buffer ရဲ့ လိပ်စာ — data အစိမ်းတွေ ပေးတဲ့နေရာ |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |
| `int` | 32-bit ကိန်း (အနှုတ်လည်း ဖြစ်နိုင်) |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Flags** | ရွေးချယ်စရာတွေကို bit တစ်ခုချင်းနဲ့ ဖွင့်/ပိတ် သတ်မှတ်တာ။ `|` (OR) နဲ့ ပေါင်းပေးရတယ်၊ ဥပမာ `GENERIC_READ | GENERIC_WRITE` |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(status)` (status >= 0) ဆို အောင်မြင်တယ်။

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC000000D STATUS_INVALID_PARAMETER | Buffer သေးတာ၊ HMAC flag မပါဘဲ secret ပေးတာ |
| 0xC0000008 STATUS_INVALID_HANDLE | algorithm ရဲ့ handle မမှန်ဘူး |

## Example

```c
#include <windows.h>
#include <bcrypt.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#pragma comment(lib, "bcrypt.lib")

int main(void) {
    BCRYPT_ALG_HANDLE hAlg = NULL;
    BCRYPT_HASH_HANDLE hHash = NULL;
    DWORD cbObj = 0, cbData = 0;
    PUCHAR pbObj = NULL;
    BYTE hash[32];
    NTSTATUS st;

    BCryptOpenAlgorithmProvider(&hAlg, BCRYPT_SHA256_ALGORITHM, NULL, 0);
    BCryptGetProperty(hAlg, BCRYPT_OBJECT_LENGTH,
        (PUCHAR)&cbObj, sizeof(cbObj), &cbData, 0);
    pbObj = (PUCHAR)malloc(cbObj);

    st = BCryptCreateHash(hAlg, &hHash, pbObj, cbObj, NULL, 0, 0);
    if (!BCRYPT_SUCCESS(st)) return 1;

    /* data ကို အပိုင်းလိုက် ကျွေး */
    BCryptHashData(hHash, (PUCHAR)"hello ", 6, 0);
    BCryptHashData(hHash, (PUCHAR)"gwapi", 5, 0);

    st = BCryptFinishHash(hHash, hash, sizeof(hash), 0);
    if (BCRYPT_SUCCESS(st)) {
        for (int i = 0; i < 32; i++) printf("%02x", hash[i]);
        printf("\n");
    }
    BCryptDestroyHash(hHash);
    free(pbObj);
    BCryptCloseAlgorithmProvider(hAlg, 0);
    return 0;
}
```
