---
name: LoadUserProfileW
dll: userenv.dll
header: userenv.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  User ရဲ့ profile ကို load လုပ်တာ — profile folder ပြင်ဆင်ပြီး သူ့ registry
  hive (ntuser.dat) ကို HKEY_USERS အောက်မှာ တပ်ပေးတယ်။ User ကိုယ်တိုင်
  logon လုပ်ရင် Windows က အလိုအလျောက် လုပ်ပေးတယ်၊ ဒါပေမယ့် service က
  user အဖြစ် ဟန်ဆောင် (impersonate) ရုံနဲ့ profile က load မဖြစ်ဘူး —
  ဒီ API ကို ကိုယ်တိုင် ခေါ်ရတယ်။
why_use: >-
  SYSTEM service က CreateProcessAsUserW နဲ့ user အဖြစ် program မစခင်,
  ဒါမှမဟုတ် user ရဲ့ registry / AppData ကို မှန်မှန်ကန်ကန် သုံးချင်တဲ့အခါ
  အရင် load လုပ်ရတယ်။ မလုပ်ရင် program က default profile နဲ့ run ပြီး
  setting တွေ ပျောက်တာ, folder ရှာမရတာ ဖြစ်တတ်တယ်။
related: [UnloadUserProfile, GetUserProfileDirectoryW, CreateProcessAsUserW, LogonUserW]
pitfalls:
  - "ခေါ်တဲ့သူက administrator ဒါမှမဟုတ် LocalSystem ဖြစ်ရမယ်, SeBackupPrivilege နဲ့ SeRestorePrivilege လည်း လိုတယ်။ Admin ကို impersonate ရုံနဲ့ မရဘူး — process ကိုယ်တိုင် admin/SYSTEM ဖြစ်ရမယ်။"
  - "အောင်မြင်ရင် PROFILEINFO.hProfile ထဲမှာ registry key လက်မှတ်နံပါတ် ပြန်ရတယ်။ အဲဒါကို CloseHandle/RegCloseKey မလုပ်နဲ့ — UnloadUserProfile ကို ပေးရတယ်, သူက ပိတ်ပေးတယ်။"
  - "PROFILEINFO.dwSize ကို sizeof(PROFILEINFOW) အရင် ဖြည့်ရတယ်, lpUserName က မဖြစ်မနေ ပေးရတယ်။ ကျန်တဲ့ field တွေ ပုံမှန် NULL ထားလို့ရတယ်။"
  - "Load လုပ်ထားသမျှ အကုန် UnloadUserProfile နဲ့ ပြန်ဖြုတ်ရတယ်။ မဖြုတ်ရင် profile က lock ကျပြီး user logoff လုပ်တဲ့အခါ ပြဿနာ ဖြစ်တယ်။"
keywords: [load user profile, PROFILEINFO, registry hive, ntuser, userenv, profile load လုပ်, service user profile]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL LoadUserProfileW(
  HANDLE         hToken,
  LPPROFILEINFOW lpProfileInfo
);

typedef struct _PROFILEINFOW {
  DWORD   dwSize;         /* sizeof(PROFILEINFOW) ဖြည့်ရမယ် */
  DWORD   dwFlags;        /* PI_* flag များ */
  LPWSTR  lpUserName;     /* user နာမည် (မဖြစ်မနေ) */
  LPWSTR  lpProfilePath;  /* roaming profile လမ်းကြောင်း, ပုံမှန် NULL */
  LPWSTR  lpDefaultPath;  /* default profile လမ်းကြောင်း, ပုံမှန် NULL */
  LPWSTR  lpServerName;   /* domain controller နာမည်, ပုံမှန် NULL */
  LPWSTR  lpPolicyPath;   /* policy လမ်းကြောင်း, ပုံမှန် NULL */
  HANDLE  hProfile;       /* [out] registry hive လက်မှတ်နံပါတ် ပြန်ရမယ် */
} PROFILEINFOW;
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hToken | HANDLE | Profile load မယ့် user ရဲ့ token လက်မှတ်နံပါတ်။ `TOKEN_QUERY`, `TOKEN_IMPERSONATE`, `TOKEN_DUPLICATE` access သုံးခုလုံး ပါရမယ်။ ရတဲ့နေရာ: LogonUserW, OpenProcessToken, DuplicateToken |
| lpProfileInfo | LPPROFILEINFOW | PROFILEINFOW struct ရဲ့ လိပ်စာ။ ဝင်တဲ့အခါ `dwSize`, `dwFlags`, `lpUserName` ဖြည့်ပေး၊ အောင်မြင်ရင် `hProfile` ထဲမှာ hive လက်မှတ်နံပါတ် ပြန်ရတယ် |

### PROFILEINFOW field များ

| Field | အဓိပ္ပာယ် |
|---|---|
| dwSize | Struct အရွယ်။ `sizeof(PROFILEINFOW)` မဖြည့်ရင် ကျတယ် |
| dwFlags | `PI_NOUI` / `PI_APPLYPOLICY` flag များ (အောက်က table ကြည့်) |
| lpUserName | User နာမည် စာသား။ မဖြစ်မနေ ပေးရတယ် |
| lpProfilePath | Roaming profile ရဲ့ server လမ်းကြောင်း။ Local profile ဆိုရင် `NULL` |
| lpDefaultPath | Profile အသစ် ဆောက်ရင် ကူးယူမယ့် default profile လမ်းကြောင်း။ ပုံမှန် `NULL` |
| lpServerName | Validating domain controller နာမည်။ ပုံမှန် `NULL` |
| lpPolicyPath | Policy file လမ်းကြောင်း။ ပုံမှန် `NULL` |
| hProfile | [out] User hive ရဲ့ root registry key လက်မှတ်နံပါတ် (`KEY_ALL_ACCESS`)။ HKEY_CURRENT_USER အစား ဒါကို သုံးလို့ရတယ်။ ကိုယ်တိုင် မပိတ်နဲ့ — UnloadUserProfile က ပိတ်ပေးတယ် |

## တန်ဖိုးများ

**[PROFILEINFOW.dwFlags (PI_*), Profile အမျိုးအစား, hToken မှာ လိုတဲ့ token access တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/loaduserprofilew/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ လက်မှတ်နံပါတ် — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`hToken`** — token ရဲ့ လက်မှတ်နံပါတ်။ အမျိုးအစား: token handle။ လိုတဲ့အခွင့်: `TOKEN_QUERY | TOKEN_IMPERSONATE | TOKEN_DUPLICATE`။
- **`hProfile`** — registry key ရဲ့ လက်မှတ်နံပါတ် (user hive root)။ အမျိုးအစား: registry key handle, `KEY_ALL_ACCESS` နဲ့ ဖွင့်ထားတယ်။ **ကိုယ်တိုင် မပိတ်ရ** — UnloadUserProfile ကို ပေးရတယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — token လက်မှတ်ကို registry key နေရာမှာ ပေးရင် error ကျတယ်။
- အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ ပစ္စည်းကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ် |
| `LPPROFILEINFOW` | PROFILEINFOW struct ရဲ့ လိပ်စာ (LP = pointer, W = Unicode) |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` = အောင်မြင်၊ `FALSE` = ကျရှုံး |
| `DWORD` | 32-bit အပေါင်းကိန်း။ အရွယ်အစား၊ flag တွေမှာ သုံးတယ် |
| **User profile** | User ရဲ့ ကိုယ်ပိုင် folder + registry အပိုင်း (ntuser.dat) |
| **Registry hive** | Registry သစ်ပင်ရဲ့ အကိုင်းတစ်ကိုင်း ဖြစ်လာတဲ့ file တစ်ခု။ User hive က HKEY_USERS\\<SID> အောက်မှာ တပ်တယ် |
| **Impersonate** | Thread က တခြား user အဖြစ် ခဏ ဟန်ဆောင်ပြီး အလုပ်လုပ်တာ |
| **Struct** | ဆက်စပ်တဲ့ အချက်အလက်တွေ စုထားတဲ့ ပုံစံ။ Field တစ်ခုချင်းစီ အဓိပ္ပာယ်ရှိတယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE`, `lpProfileInfo->hProfile` ထဲမှာ hive လက်မှတ်နံပါတ် ရတယ်။ ကျရင် `FALSE` — အများဆုံးက admin/SYSTEM မဟုတ်တာ, privilege (SeBackupPrivilege / SeRestorePrivilege) မရှိတာ (`ERROR_ACCESS_DENIED` 5 / `ERROR_PRIVILEGE_NOT_HELD` 1314)။

## Example

```c
#include <windows.h>
#include <userenv.h>
#include <stdio.h>
#pragma comment(lib, "userenv.lib")

/* hToken = LogonUserW က ရထားတဲ့ token, admin/SYSTEM အနေနဲ့ run ထားရမယ် */
PROFILEINFOW pi = {0};
pi.dwSize = sizeof(pi);
pi.dwFlags = PI_NOUI;
pi.lpUserName = L"BROO";

if (!LoadUserProfileW(hToken, &pi)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
/* ... CreateProcessAsUserW(hToken, ...) ဒီနေရာမှာ စလို့ရပြီ ... */
UnloadUserProfile(hToken, pi.hProfile);  /* hProfile ကို ဒီက ပိတ်ပေးတယ် */
```
