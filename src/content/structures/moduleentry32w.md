---
name: MODULEENTRY32W
header: tlhelp32.h
summary: >-
  Process ထဲ load ထားတဲ့ DLL/module တစ်ခု အချက်အလက် — Module32FirstW/NextW က ဖြည့်ပေးတယ်။
related: [CreateToolhelp32Snapshot, Module32FirstW, Module32NextW]
last_updated: "2026-12-31"
---

CreateToolhelp32Snapshot(TH32CS_SNAPMODULE, pid) နဲ့ module စာရင်း ကြည့်တဲ့အခါ သုံးတယ်။ 64-bit process ကနေ 32-bit module တွေပါ လိုရင် TH32CS_SNAPMODULE32 ထည့်ရတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct tagMODULEENTRY32W {
  DWORD   dwSize;
  DWORD   th32ModuleID;
  DWORD   th32ProcessID;
  DWORD   GlblcntUsage;
  DWORD   ProccntUsage;
  BYTE   *modBaseAddr;
  DWORD   modBaseSize;
  HMODULE hModule;
  WCHAR   szModule[MAX_MODULE_NAME32 + 1];
  WCHAR   szExePath[MAX_PATH];
} MODULEENTRY32W;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `dwSize` | DWORD | ခေါ်သူက sizeof ထားရမယ် |
| `modBaseAddr` | BYTE* | Module load ဖြစ်တဲ့ base address |
| `modBaseSize` | DWORD | Module အရွယ် (byte) |
| `hModule` | HMODULE | Module handle (base address နဲ့ တူတယ်) |
| `szModule / szExePath` | WCHAR[] | နာမည် / path အပြည့် |

## Pitfalls (သတိထားစရာ)

- modBaseAddr က တခြား process ရဲ့ address — ကိုယ့် process မှာ dereference လုပ်လို့ မရဘူး။
- ပထမ module က ပုံမှန် exe ကိုယ်တိုင်ပဲ။
