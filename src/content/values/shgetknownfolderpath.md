---
title: "SHGetKnownFolderPath တန်ဖိုးများ"
api: "SHGetKnownFolderPath"
slug_ref: "shgetknownfolderpath"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## dwFlags — KF_FLAG_* flag အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `KF_FLAG_DEFAULT` | `0x00000000` | Default |
| `KF_FLAG_FORCE_APP_DATA_REDIRECTION` | `0x00080000` | App data redirection အတင်းလုပ် |
| `KF_FLAG_RETURN_FILTER_REDIRECTION_TARGET` | `0x00040000` | Redirection target ပြန်ပေး |
| `KF_FLAG_FORCE_PACKAGE_REDIRECTION` | `0x00020000` | Package redirection အတင်းလုပ် |
| `KF_FLAG_NO_PACKAGE_REDIRECTION` | `0x00010000` | Package redirection မလုပ်နဲ့ |
| `KF_FLAG_FORCE_APPCONTAINER_REDIRECTION` | `0x00020000` | AppContainer redirection အတင်းလုပ် |
| `KF_FLAG_NO_APPCONTAINER_REDIRECTION` | `0x00010000` | AppContainer redirection မလုပ်နဲ့ |
| `KF_FLAG_CREATE` | `0x00008000` | မရှိရင် ဖန်တီးပေး |
| `KF_FLAG_DONT_VERIFY` | `0x00004000` | မစစ်နဲ့ |
| `KF_FLAG_DONT_UNEXPAND` | `0x00002000` | Environment မဖြန့်နဲ့ |
| `KF_FLAG_NO_ALIAS` | `0x00001000` | Alias မသုံး |
| `KF_FLAG_INIT` | `0x00000800` | Init လုပ် |
| `KF_FLAG_DEFAULT_PATH` | `0x00000400` | Default လမ်းကြောင်း ပြန်ပေး |
| `KF_FLAG_NOT_PARENT_RELATIVE` | `0x00000200` | Parent နဲ့ မဆိုင်ဘူး |
| `KF_FLAG_SIMPLE_IDLIST` | `0x00000100` | Simple ID list |
| `KF_FLAG_ALIAS_ONLY` | `0x80000000` | Alias ပဲ |

## rfid — FOLDERID_* GUID အဓိကများ

| တန်ဖိုးနာမည် | GUID တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `FOLDERID_Desktop` | `{B4BFCC3A-DB2C-424C-B029-7FE99A87C641}` | Desktop |
| `FOLDERID_Documents` | `{FDD39AD0-238F-46AF-ADB4-6C85480369C7}` | Documents |
| `FOLDERID_Downloads` | `{374DE290-123F-4565-9164-39C4925E467B}` | Downloads |
| `FOLDERID_Pictures` | `{33E28130-4E1E-4676-835A-98395C3BC3BB}` | Pictures |
| `FOLDERID_Music` | `{4BD8D571-6D19-48D3-BE97-422220080E43}` | Music |
| `FOLDERID_Videos` | `{18989B1D-99B5-455B-841C-AB7C74E4DDFC}` | Videos |
| `FOLDERID_Profile` | `{5E6C858F-0E22-4760-9AFE-EA3317B67173}` | User profile |
| `FOLDERID_RoamingAppData` | `{3EB685DB-65F9-4CF6-A03A-E3EF65729F3D}` | AppData\Roaming |
| `FOLDERID_LocalAppData` | `{F1B32785-6FBA-4FCF-9D55-7B8E7F157091}` | AppData\Local |
| `FOLDERID_ProgramData` | `{62AB5D82-FDC1-4DC3-A9DD-070D1D495D97}` | ProgramData |
| `FOLDERID_ProgramFiles` | `{905E63B6-C1BF-494E-B29C-65B732D3D21A}` | Program Files |
| `FOLDERID_ProgramFilesX86` | `{7C5A40EF-A0FB-4BFC-874A-C0F2E0B9FA8E}` | Program Files (x86) |
| `FOLDERID_System` | `{1AC14E77-02E7-4E5D-B744-2EB1AE5198B7}` | System32 |
| `FOLDERID_Windows` | `{F38BF404-1D43-42F2-9305-67DE0B28FC23}` | Windows folder |
| `FOLDERID_Startup` | `{B97D20BB-F46A-4C97-BA10-5E3608430854}` | Startup folder |
| `FOLDERID_StartMenu` | `{625B53C3-AB48-4EC1-BA1F-A1EF4146FC19}` | Start menu |
| `FOLDERID_Public` | `{DFDF76A2-C82A-4D63-906A-5644AC457385}` | Public |
| `FOLDERID_Fonts` | `{FD228CB7-AE11-4AE3-864C-16F3910AB8FE}` | Fonts |
| `FOLDERID_Temp` | `{D3C5AAC8-3E10-4D79-A81D-7D35B2C5DB84}` | Temp (Windows 11+) |
