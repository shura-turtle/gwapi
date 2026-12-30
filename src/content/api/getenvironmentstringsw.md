---
name: GetEnvironmentStringsW
dll: kernel32.dll
header: processenv.h
category: system-info
status: documented
min_windows: Windows XP+
summary: >-
  လက်ရှိ process ရဲ့ environment variables အကုန်လုံးကို block တစ်ခုအဖြစ်
  ယူတာ။ PATH, TEMP စတာတွေ အကုန် တစ်တုံးတည်း ရတယ်။
why_use: >-
  Variable တစ်ခုချင်း GetEnvironmentVariableW နဲ့ ဖတ်လို့ရပေမယ့်
  အကုန်လုံး စာရင်းထုတ်ချင်, child process ကို ပြင်ပြီးသား environment
  ပေးချင်ရင် block တစ်ခုလုံး ယူတာ ပိုလွယ်တယ်။
related: [FreeEnvironmentStringsW, CreateEnvironmentBlock, GetEnvironmentVariableW]
pitfalls:
  - "ရလာတဲ့ block ကို ပြင်ရေးလို့ မရဘူး (read-only လို့ သဘောထား)။ ပြင်ချင်ရင် ကိုယ့် buffer ထဲ copy ကူးပြီးမှ ပြင်။"
  - "သုံးပြီးရင် FreeEnvironmentStringsW နဲ့ ပြန်လွှတ်ရတယ်။ DestroyEnvironmentBlock နဲ့ မဖျက်ရ — အဲဒါက CreateEnvironmentBlock အတွက် သီးသန့်။"
  - "Block ထဲမှာ '=' နဲ့ စတဲ့ လျှို့ဝှက် entry တွေ ပါနိုင်တယ် (ဥပမာ =C:=C:\\path — drive တစ်ခုချင်းစီရဲ့ လက်ရှိ folder)။ စာရင်းပြတဲ့အခါ ကျော်သွားချင် ကျော်လို့ရတယ်။"
keywords: [environment strings, env block, ပတ်ဝန်းကျင် variable စာရင်း, GetEnvironmentStrings]
last_updated: "2026-12-30"
---

## Prototype

```c
LPWCH GetEnvironmentStringsW(void);
```

## Parameter များ

Parameter မရှိဘူး။ ခေါ်လိုက်ရုံနဲ့ လက်ရှိ process ရဲ့ environment block လိပ်စာ ပြန်ရတယ်။

## တန်ဖိုးများ

Flag တန်ဖိုး မရှိဘူး။ အရေးကြီးတာက block ရဲ့ ပုံစံကို နားလည်ဖို့ပဲ။

### Double-null block ပုံစံ

```text
PATH=C:\Windows\system32;C:\Windows\0
TEMP=C:\Users\broo\AppData\Local\Temp\0
USERNAME=broo\0
\0            <- စာသားအလွတ် = block အဆုံး
```

- Variable တစ်ခုချင်းစီက `နာမည်=တန်ဖိုး` ပုံစံ Unicode စာသား၊ အဆုံးမှာ `\0` တစ်လုံး။
- Block အဆုံးမှာ `\0` နောက်တစ်လုံး ထပ်ပါတယ် — null နှစ်လုံး ဆက်တိုက် (double-null) တွေ့ရင် ပြီးပြီ။
- ဒါကြောင့် loop ပတ်တဲ့အခါ “စာသား အလွတ်လား” လို့ စစ်ပြီး ရပ်ရတယ်။

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `LPWCH` | Unicode စာသား (W = wide, တစ်လုံး 2 byte) ရဲ့ လိပ်စာ။ ဒီနေရာမှာ block ရဲ့ ပထမဆုံး စာသားကို ညွှန်တယ် |
| **Environment variable** | Program တွေ ဖတ်သုံးတဲ့ နာမည်=တန်ဖိုး အတွဲတွေ။ `PATH`, `TEMP`, `USERNAME` စသည် |
| **Double-null** | `\0\0` — စာသားစာရင်း ပြီးပြီလို့ ပြတဲ့ အမှတ်။ စာသားတစ်ခုတည်းရဲ့ အဆုံးက `\0` တစ်လုံးတည်း |
| **NULL** | ဘာမှမရှိဘူး ဆိုတဲ့ တန်ဖိုး 0။ ကျရင် ဒါ ပြန်ရတယ် |

## Return value

အောင်မြင်ရင် block ရဲ့ လိပ်စာ၊ ကျရင် `NULL`။ သုံးပြီးရင် `FreeEnvironmentStringsW` နဲ့ လွှတ်ရတယ်။

## Example

```c
LPWCH block = GetEnvironmentStringsW();
if (!block) { printf("fail: %lu\n", GetLastError()); return 1; }
for (LPWCH p = block; *p; p += wcslen(p) + 1) {
    wprintf(L"%s\n", p);   /* နာမည်=တန်ဖိုး တစ်ကြောင်းချင်း */
}
FreeEnvironmentStringsW(block);
```
