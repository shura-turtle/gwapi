---
name: LARGE_INTEGER
header: winnt.h (Windows.h)
summary: >-
  A 64-bit signed integer wrapped in a union — used all over the NT APIs.
related: [NtQueryPerformanceCounter, QueryPerformanceCounter, SetFilePointerEx]
last_updated: "2026-12-31"
---

Modern C: `LONGLONG`/`int64_t` works, but NT prototypes ask LARGE_INTEGER — e.g. NtQueryPerformanceCounter, file offsets.

## Definition

```c
typedef union _LARGE_INTEGER {
  struct {
    DWORD LowPart;
    LONG  HighPart;
  } DUMMYSTRUCTNAME;
  struct {
    DWORD LowPart;
    LONG  HighPart;
  } u;
  LONGLONG QuadPart;
} LARGE_INTEGER;
```

## Fields

| Field | Type | Meaning |
|---|---|---|
| `QuadPart` | LONGLONG | The full 64-bit value — use this one |
| `LowPart` | DWORD | Low 32 bits |
| `HighPart` | LONG | High 32 bits (signed) |

## Pitfalls

- ULARGE_INTEGER = unsigned twin, for never-negative values like file sizes.
- Editing LowPart/HighPart separately risks sign-extension bugs — prefer QuadPart.
