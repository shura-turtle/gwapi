---
title: "CreateJobObjectW တန်ဖိုးများ"
api: "CreateJobObjectW"
slug_ref: "createjobobjectw"
---

## Job handle မှာ ရတဲ့ JOB_OBJECT_* access rights အကုန်

ဖန်တီးလိုက်တဲ့ handle မှာ access အကုန် ပါတယ်။ နာမည်နဲ့ ပြန်ဖွင့်ရင်
(OpenJobObjectW) လိုတဲ့ access ကို တောင်းရတယ်။

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `JOB_OBJECT_ASSIGN_PROCESS` | `0x0001` | AssignProcessToJobObject နဲ့ job ထဲ process ထည့်ခွင့် |
| `JOB_OBJECT_SET_ATTRIBUTES` | `0x0002` | SetInformationJobObject နဲ့ job ရဲ့ ကန့်သတ်ချက်/သတ်မှတ်ချက်တွေ ပြင်ခွင့် |
| `JOB_OBJECT_QUERY` | `0x0004` | QueryInformationJobObject / IsProcessInJob နဲ့ job အချက်အလက် မေးခွင့် |
| `JOB_OBJECT_TERMINATE` | `0x0008` | TerminateJobObject နဲ့ job ထဲက process အကုန် ပိတ်ခွင့် |
| `JOB_OBJECT_SET_SECURITY_ATTRIBUTES` | `0x0010` | Security ကန့်သတ်ချက် သတ်မှတ်ခွင့် — Vista နောက်ပိုင်း မထောက်ပံ့တော့ဘူး၊ process တစ်ခုချင်းစီမှာ သပ်သပ် သတ်မှတ်ရတယ် |
| `JOB_OBJECT_ALL_ACCESS` | `0x001F001F` | အပေါ်က အကုန် + standard rights + SYNCHRONIZE |

## Standard rights — handle တိုင်းမှာပါတဲ့ အခြေခံ လုပ်ခွင့်များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် |
|---|---|---|
| `DELETE` | `0x00010000` | Object ကို ဖျက်ခွင့် |
| `READ_CONTROL` | `0x00020000` | Security descriptor (ဘယ်သူ ဘာလုပ်ခွင့်ရှိလဲ စာရင်း) ဖတ်ခွင့် |
| `WRITE_DAC` | `0x00040000` | DACL (ဘယ်သူ ဘာလုပ်ခွင့်ရှိလဲ) ပြင်ခွင့် |
| `WRITE_OWNER` | `0x00080000` | Object ပိုင်ရှင် ပြောင်းခွင့် |
| `SYNCHRONIZE` | `0x00100000` | WaitForSingleObject နဲ့ စောင့်ခွင့် (job ထဲက process အကုန် ပြီးတဲ့အထိ) |
| `MAXIMUM_ALLOWED` | `0x02000000` | Windows က ပေးနိုင်သမျှ အများဆုံး access တောင်းတာ |
