---
name: CreateEnvironmentBlock
dll: userenv.dll
header: userenv.h
category: security-token
status: documented
min_windows: Windows XP+
summary: >-
  user တစ်ယောက်အတွက် environment variables အစုံ (PATH, TEMP, USERPROFILE စသည်)
  ကို block တစ်ခုအဖြစ် ဆောက်ပေးတာ။ တခြား user အဖြစ် process စတဲ့အခါ
  ကိုယ့် environment မဟုတ်ဘဲ အဲဒီ user ရဲ့ environment ရအောင် ဒါနဲ့ ဆောက်ပြီး
  CreateProcessAsUserW / CreateProcessWithTokenW ကို ပေးရတယ်။
why_use: >-
  SYSTEM service က user အဖြစ် program ဖွင့်တဲ့အခါ environment မပေးရင်
  program က SYSTEM ရဲ့ PATH/TEMP ကိုရပြီး မှားတတ်တယ်။ User ရဲ့
  profile အတိုင်း အမှန်ရချင်ရင် ဒါ သုံးရတယ်။
related: [DestroyEnvironmentBlock, CreateProcessAsUserW, CreateProcessWithTokenW]
pitfalls:
  - "ရလာတဲ့ block က Unicode (UTF-16) ဖြစ်လို့ process စတဲ့အခါ dwCreationFlags မှာ CREATE_UNICODE_ENVIRONMENT (0x00000400) ထည့်ပေးရမယ်။ မထည့်ရင် environment စာသားတွေ ပျက်ကုန်တယ်။"
  - "သုံးပြီးရင် DestroyEnvironmentBlock နဲ့ ပြန်ဖျက်ရတယ်။ free() နဲ့ မဖျက်ရ။"
  - "hToken ကို NULL ပေးရင် လက်ရှိ user ရဲ့ environment ရတယ်။ တခြား user အတွက်ဆိုရင် အဲဒီ user ရဲ့ token ပေးရတယ် (TOKEN_QUERY access လိုတယ်)။"
keywords: [environment block, env, userenv, ပတ်ဝန်းကျင် variable, CreateEnvironmentBlock]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CreateEnvironmentBlock(
  LPVOID *lpEnvironment,
  HANDLE  hToken,
  BOOL    bInherit
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| lpEnvironment | <span class="sal sal-out">[out]</span> | LPVOID* | [out] ဆောက်ပြီးသား environment block ရဲ့ လိပ်စာ ပြန်ထည့်ပေးမယ့် variable။ `LPVOID env = NULL;` လို့ ကြေညာပြီး `&env` ပေးရတယ် |
| hToken | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | HANDLE | ဘယ် user ရဲ့ environment ဆောက်မလဲ ဆိုတဲ့ token ရဲ့ handle။ `NULL` ဆိုရင် လက်ရှိ user |
| bInherit | <span class="sal sal-in">[in]</span> | BOOL | `TRUE` ဆိုရင် လက်ရှိ process ရဲ့ environment ကိုပါ အခြေခံပြီး ပေါင်းထည့်တယ်။ ပုံမှန် `FALSE` (user ရဲ့ မူလ environment သီးသန့်) |

## Values

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### Block ရဲ့ ပုံစံ

Environment block ဆိုတာ စာသားတွေ ဆက်တိုက် စီထားတဲ့ memory တုံး တစ်တုံး။

```text
PATH=C:\Windows\system32\0
TEMP=C:\Users\broo\AppData\Local\Temp\0
USERPROFILE=C:\Users\broo\0
\0
```

- Variable တစ်ခုချင်းစီက `နာမည်=တန်ဖိုး` ပုံစံ၊ အဆုံးမှာ `\0` (null) တစ်လုံး။
- Block တစ်ခုလုံး အဆုံးမှာ `\0` နောက်တစ်လုံး — ဆိုလိုတာ null နှစ်လုံး ဆက်တိုက် (double-null) နဲ့ ပိတ်တယ်။
- ဒီ API ကပေးတဲ့ block က Unicode (တစ်လုံး 2 byte)။

### Process စတဲ့အခါ တွဲသုံးရမယ့် flag

| Name | Hex | Meaning |
|---|---|---|
| `CREATE_UNICODE_ENVIRONMENT` | `0x00000400` | lpEnvironment block က Unicode လို့ Windows ကို ပြောတာ။ ဒီ API ရဲ့ block သုံးရင် မဖြစ်မနေ ထည့်ရတယ် |

### hToken မှာ လိုတဲ့ access

| Name | Hex | Meaning |
|---|---|---|
| `TOKEN_QUERY` | `0x0008` | Token အချက်အလက် ဖတ်ခွင့်။ hToken ဖွင့်ထားတဲ့အခါ ဒီ access ပါရမယ် |

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ handle။ Token ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ ရတဲ့နေရာ: OpenProcessToken / LogonUserW။ သုံးပြီးရင် CloseHandle နဲ့ ပိတ်ရတယ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `LPVOID*` | လိပ်စာကို ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ။ API က block ဆောက်ပြီး အဲဒီလိပ်စာကို ဒီနေရာမှာ ရေးပေးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး။ `TRUE` (0 မဟုတ်) = အောင်မြင်၊ `FALSE` (0) = ကျရှုံး |
| **Environment variable** | Program တွေ ဖတ်သုံးတဲ့ နာမည်=တန်ဖိုး အတွဲတွေ။ ဥပမာ `PATH` = program ရှာတဲ့ folder စာရင်း၊ `TEMP` = ယာယီဖိုင် folder |
| **Token** | user တစ်ယောက်ရဲ့ အထောက်အထား + အခွင့်အရေး စုထားတဲ့ဟာ။ ဘယ် user ရဲ့ environment ဆောက်မလဲ ဆိုတာ ဒါက ဆုံးဖြတ်တယ် |
| **NULL** | ဘာမှမရှိဘူး/မပေးဘူး ဆိုတဲ့ တန်ဖိုး 0 |

## Return value

အောင်မြင်ရင် `TRUE` နဲ့ lpEnvironment မှာ block လိပ်စာ ရတယ်။ ကျရင် `FALSE`၊ `GetLastError()` နဲ့ အကြောင်းစစ်။ Block ကို သုံးပြီးရင် `DestroyEnvironmentBlock` နဲ့ ဖျက်ရတယ်။

## Example

```c
LPVOID env = NULL;
if (!CreateEnvironmentBlock(&env, hToken, FALSE)) {
    printf("fail: %lu\n", GetLastError());
    return 1;
}
STARTUPINFOW si = { sizeof(si) };
PROCESS_INFORMATION pi;
WCHAR cmd[] = L"C:\\Windows\\System32\\notepad.exe";
CreateProcessAsUserW(hToken, NULL, cmd, NULL, NULL, FALSE,
                     CREATE_UNICODE_ENVIRONMENT, env, NULL, &si, &pi);
DestroyEnvironmentBlock(env);
CloseHandle(pi.hProcess);
CloseHandle(pi.hThread);
```


## Malicious usage

**Attacker view** — Token နဲ့ process အသစ်ဖွင့်တဲ့ chain (T1134.002 Create Process with Token) မှာ ပါဝင်တယ်။ သဘောတရားအရ တိုက်ခိုက်သူက ခိုးယူထားတဲ့ တခြား user ရဲ့ token နဲ့ process ဖွင့်တဲ့အခါ အဲဒီ user ရဲ့ environment (USERPROFILE, APPDATA စတဲ့ လမ်းကြောင်းတွေ) ကို ဒီ API နဲ့ တည်ဆောက်ပေးရင် process က အဲဒီ user အစစ်လို ပိုပြီး သဘာဝကျကျ run နိုင်တယ် — ဖုံးကွယ်မှု ပိုကောင်းသွားတယ်။

**Defender view** — ဒီ API အတွက် တိုက်ရိုက် log မရှိဘူး။ အကျိုးဆက်ဖြစ်တဲ့ Sysmon 1 (ProcessCreate) မှာ parent နဲ့ user မကိုက်တဲ့ process၊ Security 4624 Type 9 logon တွေကို ကြည့်ပါ။

Defense — token ခိုးမှုကိုယ်တိုင်ကို တားဖို့ admin အကောင့် ကန့်သတ်တာ၊ LSA Protection ဖွင့်တာ၊ SeImpersonatePrivilege ကန့်သတ်တာတွေက အဓိကပါ။
