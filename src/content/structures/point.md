---
name: POINT
header: windef.h (Windows.h)
summary: >-
  Coordinate တစ်ခု — x, y။
related: [GetCursorPos, ClientToScreen, ScreenToClient]
last_updated: "2026-12-31"
---

Mouse နေရာ (GetCursorPos)၊ MSG.pt စတာတွေမှာ သုံးတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct tagPOINT {
  LONG x;
  LONG y;
} POINT;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `x / y` | LONG | အလျား / အနံ coordinate |

## Pitfalls (သတိထားစရာ)

- Multi-monitor မှာ secondary monitor က primary ရဲ့ ဘယ်ဘက်/အပေါ်မှာ ရှိရင် coordinate အနှုတ် ဖြစ်နိုင်တယ်။
- POINTS (short version) နဲ့ မရောနဲ့ — lParam ထဲက mouse coordinate က POINTS ပုံစံ။
