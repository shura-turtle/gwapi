---
name: UnloadUserProfile
dll: userenv.dll
header: userenv.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  LoadUserProfileW နဲ့ load လုပ်ထားတဲ့ user profile ကို ပြန်ဖြုတ်တာ —
  registry hive ကို HKEY_USERS ကနေ ဖြုတ်ပြီး hProfile လက်မှတ်နံပါတ်ကို
  ပိတ်ပေးတယ်။ Load တစ်ခါလုပ်ရင် Unload တစ်ခါ မဖြစ်မနေ ပြန်လုပ်ရတယ်။
why_use: >-
  Profile ကို load ထားပြီး မဖြုတ်ရင် ntuser.dat file က lock ကျပြီး
  user logoff / roaming profile sync ပြဿနာ ဖြစ်တယ်။ Service က user
  အဖြစ် အလုပ်ပြီးတိုင်း ဒါနဲ့ သန့်ရှင်းရေး လုပ်ရတယ်။
related: [LoadUserProfileW, GetUserProfileDirectoryW, CreateProcessAsUserW]
pitfalls:
  - "hProfile ကို CloseHandle / RegCloseKey ကိုယ်တိုင် မလုပ်နဲ့ — ဒီ API က ပိတ်ပေးတယ်။ နှစ်ခါ ပိတ်ရင် error / crash ဖြစ်နိုင်တယ်။"
  - "User hive ထဲက registry key တွေကို ဖွင့်ထားတဲ့ handle တွေ အကုန် အရင် ပိတ်ရတယ်။ တစ်ခုခု ပွင့်နေသေးရင် hive က မဖြုတ်နိုင်ဘဲ FALSE ပြန်တတ်တယ်။"
  - "CreateProcessAsUserW နဲ့ စထားတဲ့ process တွေ ပြီးဆုံးတဲ့အထိ စောင့်ပြီးမှ unload လုပ်ပါ။ Process run နေတုန်း ဖြုတ်ရင် သူ့ registry setting တွေ ပျောက်နိုင်တယ်။"
  - "ခေါ်တဲ့သူက administrator / LocalSystem ဖြစ်ရမယ် (LoadUserProfileW လိုပဲ)။"
keywords: [unload user profile, profile ဖြုတ်, registry hive unload, userenv, hProfile]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL UnloadUserProfile(
  HANDLE hToken,
  HANDLE hProfile
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hToken | HANDLE | Profile load တုန်းက သုံးခဲ့တဲ့ user token လက်မှတ်နံပါတ်။ `TOKEN_QUERY`, `TOKEN_IMPERSONATE`, `TOKEN_DUPLICATE` access ပါရမယ် |
| hProfile | HANDLE | LoadUserProfileW က `PROFILEINFO.hProfile` ထဲ ပြန်ပေးထားတဲ့ registry hive လက်မှတ်နံပါတ်။ ဒီ API က သူ့ကို ပိတ်ပေးတယ် |

## တန်ဖိုးများ

**[hToken မှာ လိုတဲ့ token access, Profile အမျိုးအစား တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/unloaduserprofile/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hToken`** — token ရဲ့ လက်မှတ်နံပါတ်။ အမျိုးအစား: token handle။ သုံးပြီးရင် `CloseHandle` နဲ့ ကိုယ်တိုင် ပိတ်ရတယ်။
- **`hProfile`** — registry key ရဲ့ လက်မှတ်နံပါတ် (user hive root)။ အမျိုးအစား: registry key handle။ **ဒီ API က ပိတ်ပေးတယ်** — ကိုယ်တိုင် ထပ်မပိတ်နဲ့။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — token နဲ့ hProfile နေရာ လွဲပေးရင် ကျတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ပစ္စည်းကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| **User profile** | User ရဲ့ ကိုယ်ပိုင် folder + registry အပိုင်း (ntuser.dat) |
| **Registry hive** | Registry ထဲ တပ်ထားတဲ့ file အကိုင်း။ Unload ဆိုတာ အဲဒီ အကိုင်း ပြန်ဖြုတ်တာ |
| **Token** | User တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE` — hive ဖြုတ်ပြီး hProfile ပိတ်ပြီးသား ဖြစ်တယ်။ ကျရင် `FALSE` — အများဆုံးက hive ထဲက key handle တွေ ပွင့်နေသေးတာ, ဒါမှမဟုတ် admin/SYSTEM မဟုတ်တာ။ ကျရင် profile က load ဖြစ်နေဆဲ လို့ ယူဆပြီး handle တွေ စစ်ပြီး ထပ်ကြိုးစားပါ။

## Example

```c
#include <windows.h>
#include <userenv.h>
#include <stdio.h>
#pragma comment(lib, "userenv.lib")

PROFILEINFOW pi = {0};
pi.dwSize = sizeof(pi);
pi.dwFlags = PI_NOUI;
pi.lpUserName = L"BROO";

if (LoadUserProfileW(hToken, &pi)) {
    /* ... user အဖြစ် အလုပ်လုပ်, process တွေ ပြီးတဲ့အထိ စောင့် ... */
    if (!UnloadUserProfile(hToken, pi.hProfile))
        printf("unload fail: %lu\n", GetLastError());
    /* pi.hProfile ကို ထပ်မပိတ်နဲ့ — UnloadUserProfile က ပိတ်ပြီးပြီ */
}
```
