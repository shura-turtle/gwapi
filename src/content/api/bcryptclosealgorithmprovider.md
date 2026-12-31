---
name: BCryptCloseAlgorithmProvider
dll: bcrypt.dll
header: bcrypt.h
category: crypto
status: documented
min_windows: Windows Vista+
summary: >-
  BCryptOpenAlgorithmProvider နဲ့ ဖွင့်ထားတဲ့ algorithm handle ကို ပိတ်တာ။
  သုံးပြီးရင် ပိတ်ရမယ့် အတွဲဖက် API။
why_use: >-
  Handle leak မဖြစ်အောင်။ Program ကြာကြာ run တဲ့အခါ handle တွေ
  စုပုံလာရင် resource ကုန်သွားနိုင်တယ်။
related: [BCryptOpenAlgorithmProvider, BCryptGenerateSymmetricKey, BCryptCreateHash]
pitfalls:
  - "ဒီ algorithm ကနေ ဆောက်ထားတဲ့ key/hash handle တွေကို အရင် destroy လုပ်ပြီးမှ ပိတ်တာ အလုံခြုံဆုံးပဲ။"
  - "dwFlags က reserved — 0 ပဲ ထည့်ရတယ်။"
  - "ပိတ်ပြီးသား handle ကို ထပ်ပိတ်တာ / ထပ်သုံးတာ မလုပ်နဲ့။"
  - "Return က NTSTATUS — BCRYPT_SUCCESS(status) နဲ့ စစ်၊ GetLastError() မဟုတ်ဘူး။"
keywords: [bcrypt, close, ပိတ်, handle leak, cleanup]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS BCryptCloseAlgorithmProvider(
  BCRYPT_ALG_HANDLE hAlgorithm,
  ULONG             dwFlags
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hAlgorithm | <span class="sal sal-in">[in]</span> | BCRYPT_ALG_HANDLE | ပိတ်မယ့် algorithm ရဲ့ handle |
| dwFlags | <span class="sal sal-in">[in]</span> | ULONG | `0` ထားရတယ် (reserved) |

## Values

**[pszAlgId, dwFlags (BCRYPT_*) Values →](/gwapi/api/bcryptclosealgorithmprovider/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hAlgorithm`** — crypto algorithm ရဲ့ handle။ ရတဲ့နေရာ: BCryptOpenAlgorithmProvider။ လိုတဲ့အခွင့်: ဖွင့်တုန်းက တောင်းထားတဲ့ အခွင့်အတွင်းပဲ။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `BCRYPT_ALG_HANDLE` | BCrypt algorithm (AES/SHA256 စသည်) ရဲ့ handle — BCryptOpenAlgorithmProvider ကရတာ |
| `ULONG` | 32-bit အပေါင်းကိန်း။ NT API တွေမှာ DWORD နေရာ သုံးတယ် |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ `0` = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း = error။ Win32 error code နဲ့ မတူဘူး |

## Return value

`NTSTATUS` ပြန်တယ်။ `BCRYPT_SUCCESS(status)` (status >= 0) ဆို အောင်မြင်တယ်။

| NTSTATUS | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | အောင်မြင်တယ် |
| 0xC0000008 STATUS_INVALID_HANDLE | handle မမှန်ဘူး / ပိတ်ပြီးသား |

## Example

```c
BCRYPT_ALG_HANDLE hAlg = NULL;
NTSTATUS st = BCryptOpenAlgorithmProvider(&hAlg,
                  BCRYPT_SHA256_ALGORITHM, NULL, 0);
if (BCRYPT_SUCCESS(st)) {
    /* ... hash အလုပ်တွေ ... */
    BCryptCloseAlgorithmProvider(hAlg, 0);
    hAlg = NULL;
}
```
