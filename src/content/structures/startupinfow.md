---
name: STARTUPINFOW
header: processthreadsapi.h (Windows.h)
summary: >-
  Process အသစ်ရဲ့ window၊ console၊ standard handle စသည် စတင်ပုံကို သတ်မှတ်တဲ့ struct။
related: [CreateProcessW, CreateProcessAsUserW]
last_updated: "2026-12-31"
---

CreateProcessW ကို ပေးရတယ်။ cb ကို sizeof(STARTUPINFOW) အရင် ဖြည့်ရပြီး ကျန်တာ အများစု 0/NULL ထားလို့ရတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _STARTUPINFOW {
  DWORD  cb;
  LPWSTR lpReserved;
  LPWSTR lpDesktop;
  LPWSTR lpTitle;
  DWORD  dwX, dwY, dwXSize, dwYSize;
  DWORD  dwXCountChars, dwYCountChars;
  DWORD  dwFillAttribute;
  DWORD  dwFlags;
  WORD   wShowWindow;
  WORD   cbReserved2;
  LPBYTE lpReserved2;
  HANDLE hStdInput;
  HANDLE hStdOutput;
  HANDLE hStdError;
} STARTUPINFOW;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `cb` | DWORD | Struct အရွယ်အစား — `sizeof(STARTUPINFOW)` ဖြည့်ရမယ် |
| `lpReserved` | LPWSTR | အမြဲ NULL |
| `lpDesktop` | LPWSTR | Desktop နာမည် (ဥပမာ `WinSta0\Default`)။ NULL ဆိုရင် လက်ရှိ desktop |
| `lpTitle` | LPWSTR | Console window ခေါင်းစဉ် |
| `dwX / dwY / dwXSize / dwYSize` | DWORD | Window နေရာနဲ့ အရွယ်အစား (STARTF_USEPOSITION / STARTF_USESIZE flag ပါမှ သက်ရောက်) |
| `dwXCountChars / dwYCountChars` | DWORD | Console အရွယ်အစား စာလုံးရေနဲ့ (STARTF_USECOUNTCHARS) |
| `dwFillAttribute` | DWORD | Console စာသားနဲ့ နောက်ခံအရောင် (STARTF_USEFILLATTRIBUTE) |
| `dwFlags` | DWORD | `STARTF_*` flag များ — ဘယ် field တွေ သက်ရောက်လဲ သတ်မှတ်တယ် |
| `wShowWindow` | WORD | Window ပြပုံ SW_* (STARTF_USESHOWWINDOW)၊ ဥပမာ SW_HIDE |
| `cbReserved2 / lpReserved2` | WORD / LPBYTE | Reserved — 0/NULL ထား (C runtime က သုံးတတ်တယ်) |
| `hStdInput / hStdOutput / hStdError` | HANDLE | Standard handle များ (STARTF_USESTDHANDLES) — pipe redirect လုပ်ဖို့ |

## Pitfalls (သတိထားစရာ)

- cb မဖြည့်ရင် CreateProcessW ကျတယ် — အဖြစ်အများဆုံး အမှား။
- hStd* သုံးရင် STARTF_USESTDHANDLES flag နဲ့ handle တွေမှာ inherit ခွင့် ပါရမယ်။
- SW_HIDE + pipe redirect က reverse shell pattern — defender က ဒီ combination ကို စောင့်ကြည့်တယ်။
