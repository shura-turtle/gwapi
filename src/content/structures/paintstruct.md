---
name: PAINTSTRUCT
header: winuser.h (Windows.h)
summary: >-
  WM_PAINT ကိုင်တဲ့အခါ BeginPaint က ဖြည့်ပေးတဲ့ struct — ဘယ်နေရာ ပြန်ဆွဲရမလဲ ပြောတယ်။
related: [BeginPaint, EndPaint, InvalidateRect]
last_updated: "2026-12-31"
---

BeginPaint/EndPaint အတွဲနဲ့ သုံးတယ်။ hdc ကို ဆွဲဖို့သုံးပြီး rcPaint က invalid ဖြစ်နေတဲ့ အပိုင်း။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct tagPAINTSTRUCT {
  HDC  hdc;
  BOOL fErase;
  RECT rcPaint;
  BOOL fRestore;
  BOOL fIncUpdate;
  BYTE rgbReserved[32];
} PAINTSTRUCT;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `hdc` | HDC | ဆွဲဖို့ device context |
| `fErase` | BOOL | နောက်ခံ ဖျက်ဖို့ လိုလား |
| `rcPaint` | RECT | ပြန်ဆွဲရမယ့် အပိုင်း |

## Pitfalls (သတိထားစရာ)

- WM_PAINT မှာ BeginPaint/EndPaint မခေါ်ရင် Windows က WM_PAINT ကို ထပ်ခါထပ်ခါ ပို့နေမယ်။
- fRestore/fIncUpdate/rgbReserved က system သုံးဖို့ — မထိနဲ့။
