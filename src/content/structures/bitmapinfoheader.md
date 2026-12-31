---
name: BITMAPINFOHEADER
header: wingdi.h (Windows.h)
summary: >-
  Bitmap ရဲ့ အရွယ်၊ bit depth၊ compression ပြောတဲ့ header — DIB ရဲ့ အစ။
related: [CreateDIBSection, StretchDIBits, GetDIBits]
last_updated: "2026-12-31"
---

BITMAPINFO ရဲ့ ပထမအပိုင်း။ .bmp file မှာရော CreateDIBSection/StretchDIBits မှာပါ သုံးတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct tagBITMAPINFOHEADER {
  DWORD biSize;
  LONG  biWidth;
  LONG  biHeight;
  WORD  biPlanes;
  WORD  biBitCount;
  DWORD biCompression;
  DWORD biSizeImage;
  LONG  biXPelsPerMeter;
  LONG  biYPelsPerMeter;
  DWORD biClrUsed;
  DWORD biClrImportant;
} BITMAPINFOHEADER;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `biSize` | DWORD | sizeof(BITMAPINFOHEADER) = 40 |
| `biWidth / biHeight` | LONG | Pixel အလျား / အနံ — biHeight အနှုတ်ဆိုရင် top-down |
| `biPlanes` | WORD | အမြဲ 1 |
| `biBitCount` | WORD | Pixel တစ်ခုကို bit — 24 / 32 စသည် |
| `biCompression` | DWORD | BI_RGB (0) = compression မရှိ |
| `biSizeImage` | DWORD | Pixel data အရွယ် — BI_RGB မှာ 0 ထားလို့ရတယ် |

## Pitfalls (သတိထားစရာ)

- biHeight အပေါင်းဆိုရင် bottom-up (အောက်ကနေ စသိမ်း) — DIB ရဲ့ ရှေးဟောင်း ပုံစံ။ Screenshot ရိုက်ရင် အများစု top-down လိုချင်လို့ အနှုတ် ထားတယ်။
- Row တစ်ခုချင်းစီက 4 byte boundary အထိ padding ပါတတ်တယ် (stride)။
