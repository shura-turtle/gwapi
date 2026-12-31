---
name: TOKEN_USER
header: winnt.h (Windows.h)
summary: >-
  Token ပိုင်ရှင် user ရဲ့ SID ကို ထုပ်ထားတဲ့ struct — GetTokenInformation(TokenUser) က ပြန်ပေးတယ်။
related: [GetTokenInformation, OpenProcessToken, LookupAccountSidW]
last_updated: "2026-12-31"
---

Process/thread token ဘယ်သူ့အနေနဲ့ run လဲ။ SID က struct နောက် ကပ်ပါ; pointer က ညွှန်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _TOKEN_USER {
  SID_AND_ATTRIBUTES User;
} TOKEN_USER;

typedef struct _SID_AND_ATTRIBUTES {
  PSID  Sid;
  DWORD Attributes;
} SID_AND_ATTRIBUTES;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `User.Sid` | PSID | User ရဲ့ SID ကို ညွှန်တဲ့ pointer |
| `User.Attributes` | DWORD | TokenUser အတွက် ပုံမှန် 0 |

## Pitfalls (သတိထားစရာ)

- Buffer ကို two-call pattern နဲ့ ယူရတယ် — ပထမ အရွယ်မေး၊ ပြီးမှ allocate လုပ်ပြီး ပြန်ခေါ်။
- SID ကို buffer အပြင်မှာ သုံးချင်ရင် CopySid နဲ့ ကူးထားရမယ်။
