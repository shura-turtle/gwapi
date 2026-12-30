---
title: "GetModuleInformation တန်ဖိုးများ"
api: "GetModuleInformation"
slug_ref: "getmoduleinformation"
---

## MODULEINFO struct ရဲ့ field များ

```c
typedef struct _MODULEINFO {
  LPVOID lpBaseOfDll;
  DWORD  SizeOfImage;
  LPVOID EntryPoint;
} MODULEINFO;
```

| Field | Type | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| lpBaseOfDll | LPVOID | Module ကို memory ထဲ load လုပ်ထားတဲ့ စတင်လိပ်စာ (base address)။ နာမည်မှာ Dll ပါပေမယ့် exe အတွက်လည်း ဒါပဲ။ ပုံမှန် hModule တန်ဖိုးနဲ့ အတူတူပဲ |
| SizeOfImage | DWORD | Module က memory ထဲမှာ ယူထားတဲ့ အရွယ်အစား (byte)။ Base ကနေ base+SizeOfImage အထိက ဒီ module ရဲ့ နေရာ |
| EntryPoint | LPVOID | Module စတင် run တဲ့ လိပ်စာ။ Exe ဆိုရင် program စတဲ့နေရာ၊ DLL ဆိုရင် DllMain ရှိတဲ့နေရာ |

## hProcess မှာ လိုတဲ့ access rights

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `PROCESS_QUERY_INFORMATION` | `0x0400` | Process အချက်အလက် မေးခွင့် (ဒါမှမဟုတ် အောက်က limited) |
| `PROCESS_QUERY_LIMITED_INFORMATION` | `0x1000` | အချက်အလက် အချို့ပဲ မေးခွင့် — ဒီ API အတွက် ဒါလည်း ရတယ် |
| `PROCESS_VM_READ` | `0x0010` | သူ့ memory ဖတ်ခွင့်။ ဒါလည်း မဖြစ်မနေ လိုတယ် |
