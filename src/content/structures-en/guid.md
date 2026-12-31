---
name: GUID
header: guiddef.h (Windows.h)
summary: >-
  128-bit globally unique ID (UUID) struct.
related: [CoCreateGuid, StringFromGUID2, CLSIDFromString]
last_updated: "2026-12-31"
---

Used for COM class/interface IDs, device IDs, etc. Text form is `{xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx}`.

## Definition

```c
typedef struct _GUID {
  unsigned long  Data1;
  unsigned short Data2;
  unsigned short Data3;
  unsigned char  Data4[8];
} GUID;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `Data1` | unsigned long | First part (32-bit) |
| `Data2` | unsigned short | Second part (16-bit) |
| `Data3` | unsigned short | Third part (16-bit) — contains version bits |
| `Data4` | unsigned char[8] | Last 8 bytes — contains variant bits |

## Pitfalls

- Byte order in memory differs from the text form (Data1-3 little-endian) — careful when searching bytes.
- Compare with IsEqualGUID/memcmp — not field by field.
