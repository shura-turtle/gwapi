---
name: BITMAPINFOHEADER
header: wingdi.h (Windows.h)
summary: >-
  Header describing a bitmap's size, bit depth and compression — the start of a DIB.
related: [CreateDIBSection, StretchDIBits, GetDIBits]
last_updated: "2026-12-31"
---

The first part of BITMAPINFO. Used in .bmp files and with CreateDIBSection/StretchDIBits.

## Definition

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

## Fields

| Field | Type | Meaning |
|---|---|---|
| `biSize` | DWORD | sizeof(BITMAPINFOHEADER) = 40 |
| `biWidth / biHeight` | LONG | Width / height in pixels — negative biHeight means top-down |
| `biPlanes` | WORD | Always 1 |
| `biBitCount` | WORD | Bits per pixel — 24 / 32, etc. |
| `biCompression` | DWORD | BI_RGB (0) = uncompressed |
| `biSizeImage` | DWORD | Pixel data size — may be 0 for BI_RGB |

## Pitfalls

- Positive biHeight means bottom-up storage — the legacy DIB layout. For screenshots you usually want top-down, so use a negative height.
- Each row is padded to a 4-byte boundary (stride).
