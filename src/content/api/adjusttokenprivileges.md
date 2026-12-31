---
name: AdjustTokenPrivileges
dll: advapi32.dll
header: securitybaseapi.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  Token ထဲမှာ ရှိပြီးသား privilege တွေကို enable / disable လုပ်တာ။
  Privilege ဆိုတာ "SYSTEM process တွေကိုပါ ဖွင့်ခွင့်" (SeDebugPrivilege) လို
  အထူးခွင့်တွေ။ Admin token မှာ ပါလာပေမဲ့ ပုံမှန်အားဖြင့် ပိတ်ထားတယ် —
  သုံးချင်ရင် ဒီ API နဲ့ အရင် ဖွင့်ရတယ်။
why_use: >-
  SeDebugPrivilege ဖွင့်ပြီး တခြား process ဖွင့်တာ, SeShutdownPrivilege ဖွင့်ပြီး
  စက်ပိတ်တာ, SeTakeOwnershipPrivilege နဲ့ file ပိုင်ဆိုင်မှုယူတာ — အားလုံး ဒီကနေ စတယ်။
related: [OpenProcessToken, LookupPrivilegeValueW, GetTokenInformation]
pitfalls:
  - "Token ထဲမှာ မရှိတဲ့ privilege ကို enable လုပ်လို့ မရဘူး။ ဒီ API က အသစ်ထည့်ပေးတာ မဟုတ်ဘူး — ရှိပြီးသားကို ဖွင့်/ပိတ် လုပ်ပေးရုံပဲ။ Admin မဟုတ်ရင် SeDebugPrivilege က token ထဲမှာကို မပါဘူး။"
  - "Return value TRUE ဖြစ်တိုင်းလည်း အောင်မြင်တာ မဟုတ်ဘူး။ Privilege မရှိရင် TRUE ပြန်ပေမဲ့ GetLastError() က ERROR_NOT_ALL_ASSIGNED (1300) ဖြစ်နေတယ် — နှစ်ခုလုံး စစ်ရတယ်။"
keywords: [privilege, SeDebugPrivilege, enable privilege, ERROR_NOT_ALL_ASSIGNED, AdjustTokenPrivileges]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL AdjustTokenPrivileges(
  HANDLE            TokenHandle,
  BOOL              DisableAllPrivileges,
  PTOKEN_PRIVILEGES NewState,
  DWORD             BufferLength,
  PTOKEN_PRIVILEGES PreviousState,
  PDWORD            ReturnLength
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| TokenHandle | <span class="sal sal-in">[in]</span> | HANDLE | `TOKEN_ADJUST_PRIVILEGES` access နဲ့ ဖွင့်ထားတဲ့ token ရဲ့ handle |
| DisableAllPrivileges | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆိုရင် privilege အကုန်ပိတ်, `NewState` ကို လျစ်လျူရှုတယ်။ ပုံမှန် `FALSE` |
| NewState | <span class="sal sal-in">[in]</span> | PTOKEN_PRIVILEGES | ဘယ် privilege ကို ဖွင့် (`SE_PRIVILEGE_ENABLED`) / ပိတ် (0) မလဲ ဆိုတဲ့ စာရင်း။ LUID ကို `LookupPrivilegeValueW` နဲ့ အရင်ရှာရတယ် |
| BufferLength | <span class="sal sal-in">[in]</span> | DWORD | `PreviousState` buffer အရွယ်။ မလိုရင် 0 |
| PreviousState | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PTOKEN_PRIVILEGES | အရင်အခြေအနေ ပြန်သိမ်းချင်ရင် buffer ပေး, မလိုရင် `NULL` |
| ReturnLength | <span class="sal sal-out">[out]</span> <span class="sal sal-optional">[optional]</span> | PDWORD | `PreviousState` မှာ ရေးလိုက်တဲ့ အရွယ်။ မလိုရင် `NULL` |

## Values

**[TOKEN_PRIVILEGES ထဲက Attributes, Privilege နာမည်များ, TokenHandle ဖွင့်တုန်းက လိုတဲ့ access Values →](/gwapi/api/adjusttokenprivileges/values/)**

## Terms

### Handle အသေးစိတ်

Handle ဆိုတာ Windows ကပေးတဲ့ handle — ပစ္စည်းကိုယ်တိုင် မဟုတ်ဘူး။ ဒီ page မှာ —

- **`TokenHandle`** — token ရဲ့ handle။ ရတဲ့နေရာ: OpenProcessToken / LogonUserW။ လိုတဲ့အခွင့်: `TOKEN_ADJUST_PRIVILEGES` ပါရမယ်။
- **အမျိုးအစား ရောသုံးလို့ မရဘူး** — ဖိုင်လက်မှတ်ကို process နေရာမှာ ပေးရင် error ကျတယ် (ERROR_INVALID_HANDLE / STATUS_INVALID_HANDLE)။ နံပါတ်တူနေရင်တောင် အမျိုးအစားမတူရင် မရဘူး။
- သုံးပြီးရင် ပိတ်ရတယ် — ပုံမှန် CloseHandle၊ registry key ဆို RegCloseKey၊ service ဆို CloseServiceHandle၊ socket ဆို closesocket။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ်။

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ ဖိုင်/process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| `DWORD` | 32-bit အပေါင်းကိန်း (0 ကနေ 4,294,967,295)။ အရွယ်အစား၊ flag၊ error code တွေမှာ အသုံးများတယ် |
| `PDWORD` | DWORD variable ရဲ့ လိပ်စာ — API က အဖြေကိန်းကို အဲဒီနေရာမှာ ရေးပေးဖို့ |
| **Buffer** | data ခဏထည့်ထားတဲ့ memory နေရာ။ အရွယ်အစား ကြိုသတ်မှတ်ရတယ်၊ မလောက်ရင် data ပြတ်တယ်/overflow ဖြစ်တယ် |
| **Token** | user တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ။ ဘယ်သူအနေနဲ့ run နေလဲ ဆိုတာ ဒါက ဆုံးဖြတ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0။ Pointer ဆိုရင် ဘယ်နေရာမှ မညွှန်ဘူး |

## Return value

ကျရင် `FALSE`။ ဒါပေမဲ့ ထောင်ချောက်ရှိတယ် — တောင်းတဲ့ privilege က token ထဲမှာ မရှိရင် `TRUE` ပြန်လာပြီး `GetLastError()` က `ERROR_NOT_ALL_ASSIGNED` (1300) ဖြစ်နေတယ်။ ဆိုတော့ `TRUE` ရပြီးရင်တောင် `GetLastError() == ERROR_SUCCESS` လား ထပ်စစ်မှ စိတ်ချရတယ်။

## Example

```c
/* SeDebugPrivilege enable လုပ်တဲ့ chain အပြည့် */
HANDLE hToken;
OpenProcessToken(GetCurrentProcess(),
                 TOKEN_ADJUST_PRIVILEGES | TOKEN_QUERY, &hToken);

TOKEN_PRIVILEGES tp;
tp.PrivilegeCount = 1;
LookupPrivilegeValueW(NULL, SE_DEBUG_NAME, &tp.Privileges[0].Luid);
tp.Privileges[0].Attributes = SE_PRIVILEGE_ENABLED;

AdjustTokenPrivileges(hToken, FALSE, &tp, 0, NULL, NULL);
if (GetLastError() != ERROR_SUCCESS)
    printf("privilege မရဘူး (admin လား?): %lu\n", GetLastError());
CloseHandle(hToken);
```


## Malicious usage

**Attacker view** — Privilege Escalation ရဲ့ အဓိက အဆင့်တစ်ခုဖြစ်တယ် — အထူးသဖြင့် SeDebugPrivilege ကို ဖွင့်ဖို့ သုံးတယ် (T1134 Access Token Manipulation၊ T1055 Process Injection နဲ့ တွဲမြင်ရတယ်)။ သဘောတရားအရ admin အဆင့်ရှိတဲ့ တိုက်ခိုက်သူက ဒီ privilege ကို ဖွင့်လိုက်ရင် တခြား user / SYSTEM process တွေကိုပါ ဖွင့်ကြည့်နိုင်သွားပြီး credential ခိုးတာ (ဥပမာ LSASS memory ဖတ်တာ၊ T1003.001) နဲ့ token ခိုးတာတွေ လုပ်နိုင်သွားတယ်။ SeBackupPrivilege ဖွင့်ရင် ဖိုင်ခွင့်ပြုချက် ကျော်ပြီး ဖတ်နိုင်တာမျိုးလည်း ရှိတယ်။

**Defender view** — Security Event ID 4672 (Special Logon — အရေးကြီး privilege တွေနဲ့ logon ဝင်တာ)၊ 4673 / 4674 (privileged service/object သုံးတာ) တွေကို ကြည့်ပါ။ Sysmon Event ID 10 (ProcessAccess) မှာ LSASS ကို ဖွင့်တဲ့ process တွေကို စောင့်ကြည့်တာ အထိရောက်ဆုံးပါ။

Defense — admin အကောင့်တွေကို လိုသလောက်ပဲ ပေးပါ၊ LSA Protection (RunAsPPL) ဖွင့်ထားပါ၊ Credential Guard သုံးပါ၊ SeDebugPrivilege ကို ပုံမှန် user တွေဆီက ဖယ်ထားပါ။
