---
name: SHGetKnownFolderPath
dll: shell32.dll
header: shlobj_core.h
category: shell
status: documented
min_windows: Windows Vista+
summary: >-
  Desktop, Documents, Downloads, AppData စတဲ့ အထူး folder တွေရဲ့
  လမ်းကြောင်းကို ယူပေးတဲ့ ခေတ်မီနည်း။ SHGetFolderPathW ရဲ့
  အစားထိုးပဲ။
why_use: >-
  Folder နေရာကို ကိုယ့်ဘာသာ မှန်းဆက်ရင် user က folder ရွှေ့ထားတာ၊
  OneDrive ချိတ်ထားတာ စတာတွေကြောင့် မှားတတ်တယ်။ ဒီ API က
  Windows ကို မေးပြီး အမှန်အကန် လမ်းကြောင်း ပေးတယ်။ Config/data
  သိမ်းဖို့ AppData ရှာတာ အသုံးအများဆုံးပဲ။
related: [SHGetFolderPathW, GetTempPathW, ExpandEnvironmentStringsW]
pitfalls:
  - "ပြန်ရတဲ့ စာသားကို CoTaskMemFree နဲ့ ပြန်လွှတ်ပေးရမယ်။ free() မဟုတ်ဘူး၊ LocalFree လည်း မဟုတ်ဘူး — CoTaskMemFree ပဲ။"
  - "FOLDERID တွေက GUID တန်ဖိုးတွေ။ ကိုယ်တိုင် နံပါတ် မရေးနဲ့ — FOLDERID_Desktop, FOLDERID_RoamingAppData စတဲ့ နာမည်တွေ သုံး။"
keywords: [AppData, Downloads, FOLDERID, folder လမ်းကြောင်း, known folder]
last_updated: "2026-12-30"
---

## Prototype

```c
HRESULT SHGetKnownFolderPath(
  REFKNOWNFOLDERID rfid,
  DWORD            dwFlags,
  HANDLE           hToken,
  PWSTR            *ppszPath
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| rfid | <span class="sal sal-in">[in]</span> | REFKNOWNFOLDERID | ဘယ် folder လဲ — `FOLDERID_Desktop`၊ `FOLDERID_Documents`၊ `FOLDERID_Downloads`၊ `FOLDERID_RoamingAppData` (AppData\\Roaming)၊ `FOLDERID_LocalAppData` (AppData\\Local)၊ `FOLDERID_ProgramFiles` စသဖြင့် |
| dwFlags | <span class="sal sal-in">[in]</span> | DWORD | ပုံမှန် `0`။ `KF_FLAG_CREATE` (0x00008000) ဆိုရင် folder မရှိသေးရင် ဆောက်ပေးတယ် |
| hToken | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | တခြား user အတွက် ယူချင်မှ token handle ပေး။ ပုံမှန် `NULL` |
| ppszPath | <span class="sal sal-out">[out]</span> | PWSTR* | လမ်းကြောင်း စာသားရဲ့ လိပ်စာ ပြန်ပေးတယ်။ သုံးပြီးရင် `CoTaskMemFree` နဲ့ လွှတ် |

## Values

**[dwFlags, rfid (FOLDERID_*) Values →](/gwapi/api/shgetknownfolderpath/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| **Known folder** | Windows က သိထားတဲ့ အထူး folder တွေ — Desktop, Documents, AppData စသဖြင့်။ နေရာ ရွှေ့ထားလည်း Windows က လိုက်သိတယ် |
| **GUID** | 128-bit ထူးခြားတဲ့ နံပါတ်။ Folder တစ်ခုချင်းစီကို ဒါနဲ့ ခွဲခြားတယ် |
| `REFKNOWNFOLDERID` | Folder GUID ရဲ့ လိပ်စာ။ `FOLDERID_...` နာမည်တွေ ပေးရုံပဲ |
| `PWSTR*` | Unicode စာသားရဲ့ လိပ်စာကို လက်ခံမယ့် နေရာ။ API က စာသားကို သူ့ဘာသာ ဆောက်ပြီး လိပ်စာ ပေးတယ် |
| `HRESULT` | COM ပုံစံ အဖြေကုဒ်။ `S_OK` (0) ဆိုရင် အောင်မြင် |
| `DWORD` | 32-bit အပေါင်းကိန်း |
| `HANDLE` | Windows ကပေးတဲ့ handle |

## Return value

အောင်မြင်ရင် `S_OK` နဲ့ `*ppszPath` ထဲမှာ လမ်းကြောင်း စာသား ရတယ်။ ကျရင် HRESULT error code ပြန်တယ်။

## Example

```c
PWSTR path = NULL;
HRESULT hr = SHGetKnownFolderPath(&FOLDERID_RoamingAppData,
                                  0, NULL, &path);
if (SUCCEEDED(hr)) {
    wprintf(L"AppData: %s\n", path);
    CoTaskMemFree(path);   /* မဖြစ်မနေ လွှတ်ရမယ် */
}
```
