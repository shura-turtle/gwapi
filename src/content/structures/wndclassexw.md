---
name: WNDCLASSEXW
header: winuser.h (Windows.h)
summary: >-
  Window class မှတ်ပုံတင်ဖို့ struct — RegisterClassExW ကို ပေးရတယ်။
related: [RegisterClassExW, CreateWindowExW, DefWindowProcW]
last_updated: "2026-12-31"
---

Window မဆောက်ခင် class ကို အရင် register လုပ်ရတယ် — window procedure၊ icon၊ cursor၊ background brush စတာတွေ သတ်မှတ်တယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct tagWNDCLASSEXW {
  UINT      cbSize;
  UINT      style;
  WNDPROC   lpfnWndProc;
  int       cbClsExtra;
  int       cbWndExtra;
  HINSTANCE hInstance;
  HICON     hIcon;
  HCURSOR   hCursor;
  HBRUSH    hbrBackground;
  LPCWSTR   lpszMenuName;
  LPCWSTR   lpszClassName;
  HICON     hIconSm;
} WNDCLASSEXW;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `cbSize` | UINT | sizeof(WNDCLASSEXW) ထားရမယ် |
| `style` | UINT | CS_HREDRAW / CS_VREDRAW / CS_DBLCLKS စသည် |
| `lpfnWndProc` | WNDPROC | Message တွေ ကိုင်တဲ့ function |
| `hInstance` | HINSTANCE | Module handle |
| `hbrBackground` | HBRUSH | နောက်ခံ brush — (HBRUSH)(COLOR_WINDOW+1) စသည် |
| `lpszClassName` | LPCWSTR | Class နာမည် — CreateWindowExW မှာ ပြန်သုံးတယ် |

## Pitfalls (သတိထားစရာ)

- cbSize မထားရင် RegisterClassExW က fail ဖြစ်တယ်။
- Class နာမည် ထပ်နေရင် ERROR_CLASS_ALREADY_EXISTS — DLL တွေမှာ သတိထား။
