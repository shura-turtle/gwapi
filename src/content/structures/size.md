---
name: SIZE
header: windef.h (Windows.h)
summary: >-
  အရွယ်အစား — cx (အလျား), cy (အနံ)။
related: [GetTextExtentPoint32W, GetBitmapDimensionEx]
last_updated: "2026-12-31"
---

Text အရွယ်တိုင်းတာ (GetTextExtentPoint32W)၊ bitmap အရွယ် စတာတွေမှာ သုံးတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct tagSIZE {
  LONG cx;
  LONG cy;
} SIZE;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `cx / cy` | LONG | အလျား / အနံ |

## Pitfalls (သတိထားစရာ)

- RECT ကနေ SIZE လိုရင် cx = right-left၊ cy = bottom-top ကိုယ်တိုင် တွက်ရတယ်။
