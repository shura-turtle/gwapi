---
name: Create Disposition
header: winbase.h / winternl.h
summary: >-
  File ဖွင့်တဲ့အခါ ရှိပြီးသား/မရှိရင် ဘာလုပ်မလဲ ရွေးတဲ့ တန်ဖိုးတွေ — Win32 နဲ့ NT နှစ်မျိုးလုံး။
related: [CreateFileW, NtCreateFile]
last_updated: "2026-12-31"
---

CreateFileW ရဲ့ dwCreationDisposition နဲ့ NtCreateFile ရဲ့ CreateDisposition က အဓိပ္ပာယ် တူပေမယ့် နံပါတ် မတူဘူး — ရောသုံးရင် bug ဖြစ်တယ်။

## Win32 — CreateFileW

| Value | Name | Meaning |
|---|---|---|
| `1` | `CREATE_NEW` | အသစ်ပဲ ဆောက် — ရှိပြီးရင် fail (ERROR_FILE_EXISTS) |
| `2` | `CREATE_ALWAYS` | အသစ်ဆောက် — ရှိရင် အဟောင်းကို truncate |
| `3` | `OPEN_EXISTING` | ရှိမှ ဖွင့် — မရှိရင် fail (ERROR_FILE_NOT_FOUND) |
| `4` | `OPEN_ALWAYS` | ရှိရင် ဖွင့်၊ မရှိရင် ဆောက် |
| `5` | `TRUNCATE_EXISTING` | ရှိတဲ့ file ကို truncate ပြီး ဖွင့် |

## NT — NtCreateFile

| Value | Name | Meaning |
|---|---|---|
| `0` | `FILE_SUPERSEDE` | ရှိရင် အစားထိုး၊ မရှိရင် ဆောက် |
| `1` | `FILE_OPEN` | ရှိမှ ဖွင့် |
| `2` | `FILE_CREATE` | အသစ်ပဲ ဆောက် |
| `3` | `FILE_OPEN_IF` | ရှိရင် ဖွင့်၊ မရှိရင် ဆောက် |
| `4` | `FILE_OVERWRITE` | ရှိတဲ့ file ကို overwrite ဖွင့် |
| `5` | `FILE_OVERWRITE_IF` | ရှိရင် overwrite၊ မရှိရင် ဆောက် |

## Pitfalls (သတိထားစရာ)

- NtCreateFile အောင်မြင်ရင် IO_STATUS_BLOCK.Information က FILE_CREATED (2) / FILE_OPENED (1) / FILE_OVERWRITTEN (3) ပြောတယ် — အသစ်ဆောက်ခဲ့လား သိနိုင်တယ်။
- CREATE_ALWAYS က ရှိပြီးသား file ရဲ့ attribute/security ကို ထိန်းထားပြီး content ပဲ truncate လုပ်တယ်။
