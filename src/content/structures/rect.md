---
name: RECT
header: windef.h (Windows.h)
summary: >-
  ထောင့်မှန်စတုဂံ — left/top/right/bottom coordinate တွေ။
related: [GetWindowRect, GetClientRect, SetWindowPos]
last_updated: "2026-12-31"
---

Window နေရာ၊ client area၊ clip region စတာတွေမှာ နေရာတိုင်း သုံးတယ်။ right/bottom က exclusive (မပါဝင်) — width = right - left။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct tagRECT {
  LONG left;
  LONG top;
  LONG right;
  LONG bottom;
} RECT;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `left / top` | LONG | ဘယ်အပေါ်ထောင့် |
| `right / bottom` | LONG | ညာအောက်ထောင့် (exclusive) |

## Pitfalls (သတိထားစရာ)

- right/bottom မပါဝင်ဘူး — 0,0,100,100 ဆိုရင် 100×100 pixel အတိအကျ။
- Screen coordinate လား client coordinate လား ခွဲသိရမယ် — ClientToScreen/ScreenToClient နဲ့ ပြောင်း။
