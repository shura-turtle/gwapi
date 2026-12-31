---
name: WIN32_FIND_DATAW
header: minwinbase.h (Windows.h)
summary: >-
  File တစ်ခုရဲ့ နာမည်၊ အရွယ်အစား၊ အချိန်၊ attribute တွေ ပါတဲ့ struct။
related: [FindFirstFileW, FindNextFileW, GetFileAttributesW]
last_updated: "2026-12-31"
---

FindFirstFileW / FindNextFileW က ဖြည့်ပေးတယ် — directory စာရင်းကြည့်ဖို့ အဓိက။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _WIN32_FIND_DATAW {
  DWORD    dwFileAttributes;
  FILETIME ftCreationTime;
  FILETIME ftLastAccessTime;
  FILETIME ftLastWriteTime;
  DWORD    nFileSizeHigh;
  DWORD    nFileSizeLow;
  DWORD    dwReserved0;
  DWORD    dwReserved1;
  WCHAR    cFileName[MAX_PATH];        // 260
  WCHAR    cAlternateFileName[14];     // 8.3 name
} WIN32_FIND_DATAW;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `dwFileAttributes` | DWORD | FILE_ATTRIBUTE_* — DIRECTORY (0x10)၊ HIDDEN စသည် |
| `ftCreationTime` | FILETIME | ဆောက်တဲ့အချိန် (UTC) |
| `ftLastAccessTime` | FILETIME | နောက်ဆုံး ဖတ်တဲ့အချိန် (UTC) |
| `ftLastWriteTime` | FILETIME | နောက်ဆုံး ရေးတဲ့အချိန် (UTC) |
| `nFileSizeHigh / nFileSizeLow` | DWORD | File အရွယ်အစား 64-bit ကို နှစ်ပိုင်း — (high<<32)|low |
| `dwReserved0 / dwReserved1` | DWORD | Reserved (reparse tag စသည် ဖြစ်တတ်တယ်) |
| `cFileName` | WCHAR[260] | File နာမည် (path မပါ) |
| `cAlternateFileName` | WCHAR[14] | 8.3 အတိုနာမည် |

## Pitfalls (သတိထားစရာ)

- `.` နဲ့ `..` entry တွေ ပါလာတတ်တယ် — directory လှည့်ရင် ကျော်ရတယ်။
- File အရွယ်အစားကို nFileSizeLow ပဲ ကြည့်ရင် 4GB ကျော် file တွေ လွဲတယ်။
