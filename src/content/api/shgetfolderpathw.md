---
name: SHGetFolderPathW
dll: shell32.dll
header: shlobj_core.h
category: shell
status: documented
min_windows: Windows XP+
summary: >-
  Desktop, Documents, AppData စတဲ့ အထူး folder တွေရဲ့ လမ်းကြောင်းကို
  CSIDL နံပါတ်ပေးပြီး ယူပေးတာ။ အဟောင်းနည်း ဖြစ်ပေမယ့် code အဟောင်းတွေမှာ
  အများကြီး တွေ့ရတယ်။
why_use: >-
  User ရဲ့ AppData ဘယ်မှာလဲ ဆိုတာ စက်တိုင်းမှာ မတူဘူး — နာမည်ကို
  ကိုယ့်ဘာသာ မှန်းဆက်လို့ မရဘူး။ ဒီ API က Windows ကို မေးပေးတယ်။
  အသစ်ရေးမယ်ဆိုရင်တော့ SHGetKnownFolderPath ကို သုံးတာ ပိုကောင်းတယ်။
related: [SHGetKnownFolderPath, GetTempPathW, ExpandEnvironmentStringsW]
pitfalls:
  - "Buffer က MAX_PATH (260) စာလုံး အရွယ် ရှိရမယ်။ သေးရင် လမ်းကြောင်း ပြတ်တယ်။"
  - "CSIDL_FLAG_CREATE (0x8000) ကို တွဲပေးရင် folder မရှိသေးရင် ဆောက်ပေးတယ်။ မပေးရင် လမ်းကြောင်းပဲ ပြန်တယ်၊ folder ရှိချင်မှ ရှိမယ်။"
  - "Microsoft က ဒီ API ကို အဟောင်း (deprecated) လို့ သတ်မှတ်ထားတယ်။ အသစ်ဆိုရင် SHGetKnownFolderPath သုံး။"
keywords: [AppData, Documents, CSIDL, folder လမ်းကြောင်း, SHGetFolderPathA]
last_updated: "2026-12-30"
---

## Prototype

```c
HRESULT SHGetFolderPathW(
  HWND   hwnd,
  int    csidl,
  HANDLE hToken,
  DWORD  dwFlags,
  LPWSTR pszPath
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hwnd | HWND | ပိုင်ရှင် window။ ပုံမှန် `NULL` |
| csidl | int | ဘယ် folder လဲ ဆိုတဲ့ နံပါတ် — `CSIDL_APPDATA` (0x001A)၊ `CSIDL_DESKTOP` (0x0000)၊ `CSIDL_PERSONAL` (Documents, 0x0005)၊ `CSIDL_PROGRAM_FILES` (0x0026) စသဖြင့် |
| hToken | HANDLE | တခြား user အတွက် ယူချင်မှ token handle ပေး။ ပုံမှန် `NULL` (ကိုယ့် user) |
| dwFlags | DWORD | `SHGFP_TYPE_CURRENT` (0) = လက်ရှိ လမ်းကြောင်း၊ `SHGFP_TYPE_DEFAULT` (1) = ပုံမှန် လမ်းကြောင်း |
| pszPath | LPWSTR | လမ်းကြောင်း လက်ခံမယ့် buffer။ `MAX_PATH` အရွယ် ပေးထား |

## တန်ဖိုးများ

**[nFolder (CSIDL_*) တန်ဖိုးများ ကြည့်ရန် →](/gwapi/api/shgetfolderpathw/values/)**

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **CSIDL** | အထူး folder တစ်ခုချင်းစီကို ပေးထားတဲ့ နံပါတ်ကုဒ်။ အခုခေတ်မှာ KNOWNFOLDERID က အစားထိုးနေပြီ |
| `HRESULT` | COM ပုံစံ အဖြေကုဒ်။ `S_OK` (0) ဆိုရင် အောင်မြင်။ `SUCCEEDED()` / `FAILED()` နဲ့ စစ် |
| `LPWSTR` | Unicode စာသား ထည့်မယ့် buffer ရဲ့ လိပ်စာ။ API က ဒီနေရာမှာ လမ်းကြောင်း ရေးပေးတယ် |
| `HWND` | Window ရဲ့ လက်မှတ်နံပါတ် (handle) |
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ် |
| `DWORD` | 32-bit အပေါင်းကိန်း |
| **Buffer** | Data ခဏထည့်ထားတဲ့ memory နေရာ |

## Return value

အောင်မြင်ရင် `S_OK` နဲ့ buffer ထဲမှာ လမ်းကြောင်း ရတယ်။ ကျရင် `E_FAIL` လို HRESULT error code ပြန်တယ်။

## Example

```c
WCHAR path[MAX_PATH];
HRESULT hr = SHGetFolderPathW(NULL, CSIDL_APPDATA, NULL,
                              SHGFP_TYPE_CURRENT, path);
if (SUCCEEDED(hr))
    wprintf(L"AppData: %s\n", path);
```
