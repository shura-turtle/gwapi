---
name: MSG
header: winuser.h (Windows.h)
summary: >-
  Window message တစ်ခု — GetMessageW/PeekMessageW က ဖြည့်ပေးတယ်။
related: [GetMessageW, PeekMessageW, DispatchMessageW, PostMessageW]
last_updated: "2026-12-31"
---

Message-loop struct။ TranslateMessage + DispatchMessageW → window procedure။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct tagMSG {
  HWND   hwnd;
  UINT   message;
  WPARAM wParam;
  LPARAM lParam;
  DWORD  time;
  POINT  pt;
#ifdef _MAC
  DWORD  lPrivate;  // only in the real header under _MAC; MSDN lists it, do not use
#endif
} MSG;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `hwnd` | HWND | Message ရမယ့် window — thread message ဆိုရင် NULL |
| `message` | UINT | WM_PAINT / WM_KEYDOWN စသည် |
| `wParam / lParam` | WPARAM / LPARAM | Message အလိုက် အဓိပ္ပာယ် ပြောင်းတယ် |
| `time / pt` | DWORD / POINT | Message ဖြစ်တဲ့အချိန် / mouse နေရာ |

## Pitfalls (သတိထားစရာ)

- GetMessageW: WM_QUIT ဆို 0 (loop ထွက်), error ဆို -1 — မစစ်ရင် အဆုံးမရှိ လည်။
- lPrivate က winuser.h အစစ်မှာ `#ifdef _MAC` အောက်မှာပဲ ရှိတယ် (MSDN မှာတော့ ဖော်ပြထားတယ်) — မသုံးနဲ့။
