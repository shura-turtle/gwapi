---
name: GetUserProfileDirectoryW
dll: userenv.dll
header: userenv.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Token ပိုင်ရှင် user ရဲ့ profile folder လမ်းကြောင်း (ဥပမာ C:\Users\BROO) ကို
  ယူတာ။ User နာမည်ကနေ ကိုယ်တိုင် ခန့်မှန်းဆက်တာထက် ဒီ API က မှန်တယ် —
  profile folder နာမည်က user နာမည်နဲ့ အမြဲ မတူဘူး။
why_use: >-
  Service က user ရဲ့ Documents, AppData စတဲ့ folder တွေကို ရှာချင်တဲ့အခါ,
  ဒါမှမဟုတ် CreateProcessAsUserW မစခင် working directory သတ်မှတ်ချင်တဲ့အခါ
  သုံးတယ်။ %USERPROFILE% environment variable က ကိုယ့် profile ပဲ ပြတယ် —
  ဒါက token ပေးထားတဲ့ တခြား user ရဲ့ profile ကို ပြတယ်။
related: [LoadUserProfileW, UnloadUserProfile, CreateProcessAsUserW, WTSQueryUserToken]
pitfalls:
  - "Buffer မလောက်ရင် FALSE ပြန်ပြီး lpcchSize ထဲမှာ လိုတဲ့ အရွယ် (အဆုံး \\0 အပါ) ထည့်ပေးတယ်။ အဲဒီ အရွယ်နဲ့ buffer အသစ်ဆောက်ပြီး ထပ်ခေါ်ရတယ်။"
  - "Profile folder လမ်းကြောင်း ရတာနဲ့ profile load ဖြစ်နေတာ မတူဘူး။ Registry hive (HKEY_CURRENT_USER) လိုချင်ရင် LoadUserProfileW သီးခြား ခေါ်ရတယ်။"
  - "User က တစ်ခါမှ logon မလုပ်ဖူးသေးရင် profile folder ကိုယ်တိုင် မရှိသေးနိုင်ဘူး။ လမ်းကြောင်း ရပေမယ့် folder ရှိမရှိ သီးခြား စစ်ပါ။"
keywords: [user profile directory, profile folder, USERPROFILE, userenv, profile လမ်းကြောင်း, user folder ရှာ]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL GetUserProfileDirectoryW(
  HANDLE  hToken,
  LPWSTR  lpProfileDir,
  LPDWORD lpcchSize
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| hToken | <span class="sal sal-in">[in]</span> | HANDLE | Profile ရှာချင်တဲ့ user ရဲ့ token handle။ `TOKEN_QUERY` access ပါရမယ်။ ရတဲ့နေရာ: OpenProcessToken, LogonUserW, WTSQueryUserToken |
| lpProfileDir | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | LPWSTR | လမ်းကြောင်း စာသား ပြန်ရေးပေးမယ့် buffer။ အရွယ် မသိသေးရင် `NULL` ပေးပြီး အရွယ်အရင် မေးလို့ရတယ် |
| lpcchSize | <span class="sal sal-inout">[in, out]</span> | LPDWORD | ဝင်တဲ့အခါ buffer အရွယ် (စာလုံးအရေအတွက်၊ byte မဟုတ်ဘူး)။ ပြန်ထွက်တဲ့အခါ တကယ် ရေးလိုက်တဲ့ အရွယ်၊ buffer မလောက်ရင် လိုတဲ့ အရွယ် |

## Values

**[hToken မှာ လိုတဲ့ token access, ကျတတ်တဲ့ error များ Values →](/gwapi/api/getuserprofiledirectoryw/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hToken`** — token ရဲ့ handle။ အမျိုးအစား: token handle။ ရတဲ့နေရာ: OpenProcessToken / LogonUserW / WTSQueryUserToken။ လိုတဲ့အခွင့်: `TOKEN_QUERY` (`0x0008`)။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို token နေရာမှာ ပေးရင် `ERROR_INVALID_HANDLE` ကျတယ်။
- သုံးပြီးရင် `CloseHandle` နဲ့ ပိတ်ရတယ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ပစ္စည်းကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ် |
| `LPWSTR` | Unicode စာသား ရေးထည့်မယ့် buffer ရဲ့ လိပ်စာ (W = wide, တစ်လုံး 2 byte) |
| `LPDWORD` | DWORD တန်ဖိုး ထားတဲ့နေရာရဲ့ လိပ်စာ။ API က အဲဒီနေရာမှာ နံပါတ် ပြန်ရေးပေးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **User profile** | User တစ်ယောက်ရဲ့ ကိုယ်ပိုင် folder + registry အပိုင်း။ `C:\Users\<နာမည်>` အောက်မှာ ရှိတယ် |
| **Token** | User တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ |
| **Buffer** | Data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ် ကြိုပေးရတယ်၊ မလောက်ရင် API က လိုတဲ့ အရွယ် ပြန်ပြောတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE`, `lpProfileDir` ထဲမှာ လမ်းကြောင်း ရတယ်။ ကျရင် `FALSE` — အများဆုံးက buffer မလောက်တာ (`ERROR_INSUFFICIENT_BUFFER` 122)၊ အဲဒီအခါ `lpcchSize` က လိုတဲ့ အရွယ်ကို ပြတယ်။

## Example

```c
#include <windows.h>
#include <userenv.h>
#include <stdio.h>
#pragma comment(lib, "userenv.lib")

/* hToken က တခြား user ရဲ့ token လို့ ယူဆတယ် */
DWORD cch = 0;
GetUserProfileDirectoryW(hToken, NULL, &cch);   /* အရွယ် အရင် မေး */
WCHAR *dir = malloc(cch * sizeof(WCHAR));
if (!GetUserProfileDirectoryW(hToken, dir, &cch)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
wprintf(L"profile: %s\n", dir);   /* ဥပမာ C:\Users\BROO */
free(dir);
```
