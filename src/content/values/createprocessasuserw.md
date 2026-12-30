---
title: "CreateProcessAsUserW တန်ဖိုးများ"
api: "CreateProcessAsUserW"
slug_ref: "createprocessasuserw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwCreationFlags — CREATE_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `DEBUG_PROCESS` | `0x00000001` | Child ကို debug လုပ်မယ် (သူ့ child တွေပါ) |
| `DEBUG_ONLY_THIS_PROCESS` | `0x00000002` | Child တစ်ခုတည်းကိုပဲ debug လုပ်မယ် |
| `CREATE_SUSPENDED` | `0x00000004` | Main thread ကို ရပ်ထားပြီး စတယ် — ResumeThread မှ run မယ် |
| `DETACHED_PROCESS` | `0x00000008` | Parent ရဲ့ console ကို မဆက်ခံနဲ့ |
| `CREATE_NEW_CONSOLE` | `0x00000010` | Console window အသစ် ဖွင့်ပေး |
| `NORMAL_PRIORITY_CLASS` | `0x00000020` | ပုံမှန် priority |
| `IDLE_PRIORITY_CLASS` | `0x00000040` | အနိမ့်ဆုံး priority — စက်အားမှ run |
| `HIGH_PRIORITY_CLASS` | `0x00000080` | Priority မြင့်တယ် |
| `REALTIME_PRIORITY_CLASS` | `0x00000100` | အမြင့်ဆုံး priority — စက်ကို နှေးသွားစေနိုင်တယ်၊ သတိထား |
| `CREATE_NEW_PROCESS_GROUP` | `0x00000200` | Process group အသစ် (Ctrl+C signal သီးခြား) |
| `CREATE_UNICODE_ENVIRONMENT` | `0x00000400` | Environment block က Unicode (UTF-16) |
| `CREATE_SEPARATE_WOW_VDM` | `0x00000800` | 16-bit program အတွက် သီးခြား VDM (ခေတ်ဟောင်း) |
| `CREATE_SHARED_WOW_VDM` | `0x00001000` | 16-bit program တွေ VDM မျှသုံး (ခေတ်ဟောင်း) |
| `CREATE_FORCEDOS` | `0x00002000` | DOS program အဖြစ် အတင်း run (ခေတ်ဟောင်း) |
| `BELOW_NORMAL_PRIORITY_CLASS` | `0x00004000` | ပုံမှန်ထက် နည်းနည်း နိမ့်တဲ့ priority |
| `ABOVE_NORMAL_PRIORITY_CLASS` | `0x00008000` | ပုံမှန်ထက် နည်းနည်း မြင့်တဲ့ priority |
| `INHERIT_PARENT_AFFINITY` | `0x00010000` | Parent ရဲ့ CPU affinity (ဘယ် CPU core သုံးမလဲ) ဆက်ခံ |
| `INHERIT_CALLER_PRIORITY` | `0x00020000` | ခေါ်တဲ့ process ရဲ့ priority ဆက်ခံ |
| `CREATE_PROTECTED_PROCESS` | `0x00040000` | Protected process အဖြစ် run (media/system သုံး) |
| `EXTENDED_STARTUPINFO_PRESENT` | `0x00080000` | STARTUPINFOEX သုံးထားတယ် (attribute list ပါတယ်) |
| `PROCESS_MODE_BACKGROUND_BEGIN` | `0x00100000` | Background mode စတယ် (priority လျှော့) |
| `PROCESS_MODE_BACKGROUND_END` | `0x00200000` | Background mode ပြီးတယ် |
| `CREATE_SECURE_PROCESS` | `0x00400000` | Secure process (VSM enclave သုံး) |
| `CREATE_BREAKAWAY_FROM_JOB` | `0x01000000` | Parent ရဲ့ job object ကနေ လွတ်ထွက် |
| `CREATE_PRESERVE_CODE_AUTHZ_LEVEL` | `0x02000000` | Code authorization အဆင့် ဆက်ထား |
| `CREATE_DEFAULT_ERROR_MODE` | `0x04000000` | Error dialog တွေ ပုံမှန်အတိုင်း ပြပါ |
| `CREATE_NO_WINDOW` | `0x08000000` | Console window မပြနဲ့ (background run) |
| `PROFILE_USER` | `0x10000000` | User-mode profiling (ခေတ်ဟောင်း) |
| `PROFILE_KERNEL` | `0x20000000` | Kernel-mode profiling (ခေတ်ဟောင်း) |
| `PROFILE_SERVER` | `0x40000000` | Server profiling (ခေတ်ဟောင်း) |
| `CREATE_IGNORE_SYSTEM_DEFAULT` | `0x80000000` | System default mitigation policy ကို လျစ်လျူရှု |

Priority class က တစ်ခုပဲ ရွေးရတယ်၊ ကျန်တဲ့ flag တွေနဲ့ `|` တွဲလို့ရတယ်။ ဥပမာ `CREATE_SUSPENDED | CREATE_NEW_CONSOLE` = `0x14`။

## STARTUPINFOW.dwFlags — STARTF_* flag များ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `STARTF_USESHOWWINDOW` | `0x00000001` | wShowWindow field ကို သုံး (SW_* တန်ဖိုး) |
| `STARTF_USESIZE` | `0x00000002` | dwXSize / dwYSize ကို သုံး |
| `STARTF_USEPOSITION` | `0x00000004` | dwX / dwY နေရာကို သုံး |
| `STARTF_USECOUNTCHARS` | `0x00000008` | Console အရွယ် (စာလုံးအရေအတွက်) ကို သုံး |
| `STARTF_USEFILLATTRIBUTE` | `0x00000010` | Console စာ/နောက်ခံ အရောင်ကို သုံး |
| `STARTF_RUNFULLSCREEN` | `0x00000020` | Fullscreen run (x86 ခေတ်ဟောင်း) |
| `STARTF_FORCEONFEEDBACK` | `0x00000040` | Cursor ကို 'အလုပ်လုပ်နေတယ်' ပုံစံ ၂ စက္ကန့် ပြထား |
| `STARTF_FORCEOFFFEEDBACK` | `0x00000080` | Cursor feedback မပြနဲ့ |
| `STARTF_USESTDHANDLES` | `0x00000100` | hStdInput/Output/Error field တွေကို သုံး (redirect အတွက်) |
| `STARTF_USEHOTKEY` | `0x00000200` | hStdInput ထဲက hotkey ကို သုံး |
| `STARTF_TITLEISLINKNAME` | `0x00000800` | lpTitle က shortcut (.lnk) နာမည် |
| `STARTF_TITLEISAPPID` | `0x00001000` | lpTitle က AppUserModelID |
| `STARTF_PREVENTPINNING` | `0x00002000` | Taskbar မှာ pin လုပ်ခွင့်မပေး |
| `STARTF_UNTRUSTEDSOURCE` | `0x00008000` | Command line က မယုံကြည်ရတဲ့ နေရာက လာတာ |

## STARTUPINFOW.wShowWindow — SW_* တန်ဖိုးများ (STARTF_USESHOWWINDOW ပါမှ)

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SW_HIDE` | `0x0` | Window ဖျောက်ထား |
| `SW_SHOWNORMAL / SW_NORMAL` | `0x1` | ပုံမှန်အတိုင်း ပြ |
| `SW_SHOWMINIMIZED` | `0x2` | Minimize လုပ်ပြီး ပြ |
| `SW_SHOWMAXIMIZED / SW_MAXIMIZE` | `0x3` | Maximize လုပ်ပြီး ပြ |
| `SW_SHOWNOACTIVATE` | `0x4` | ပြတယ်၊ ဒါပေမယ့် focus မယူ |
| `SW_SHOW` | `0x5` | ပြတယ် (လက်ရှိ အရွယ်အတိုင်း) |
| `SW_MINIMIZE` | `0x6` | Minimize လုပ် |
| `SW_SHOWMINNOACTIVE` | `0x7` | Minimize ပြတယ်၊ focus မယူ |
| `SW_SHOWNA` | `0x8` | လက်ရှိအတိုင်း ပြတယ်၊ focus မယူ |
| `SW_RESTORE` | `0x9` | မူလ အရွယ်/နေရာ ပြန်ထား |
| `SW_SHOWDEFAULT` | `0xA` | Parent သတ်မှတ်ထားတဲ့အတိုင်း ပြ |
| `SW_FORCEMINIMIZE` | `0xB` | အတင်း minimize (တခြား thread က window အတွက်) |
