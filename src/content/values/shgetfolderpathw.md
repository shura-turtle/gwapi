---
title: "SHGetFolderPathW တန်ဖိုးများ"
api: "SHGetFolderPathW"
slug_ref: "shgetfolderpathw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## nFolder — CSIDL_* အဓိကများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `CSIDL_DESKTOP` | `0x0000` | Desktop |
| `CSIDL_INTERNET` | `0x0001` | Internet |
| `CSIDL_PROGRAMS` | `0x0002` | Start menu Programs |
| `CSIDL_CONTROLS` | `0x0003` | Control Panel |
| `CSIDL_PRINTERS` | `0x0004` | Printers |
| `CSIDL_PERSONAL / CSIDL_MYDOCUMENTS` | `0x0005` | Documents |
| `CSIDL_FAVORITES` | `0x0006` | Favorites |
| `CSIDL_STARTUP` | `0x0007` | Startup folder |
| `CSIDL_RECENT` | `0x0008` | Recent |
| `CSIDL_SENDTO` | `0x0009` | SendTo |
| `CSIDL_BITBUCKET` | `0x000A` | Recycle Bin |
| `CSIDL_STARTMENU` | `0x000B` | Start menu |
| `CSIDL_MYMUSIC` | `0x000D` | Music |
| `CSIDL_MYVIDEO` | `0x000E` | Videos |
| `CSIDL_DESKTOPDIRECTORY` | `0x0010` | Desktop folder |
| `CSIDL_DRIVES` | `0x0011` | This PC |
| `CSIDL_NETWORK` | `0x0012` | Network |
| `CSIDL_NETHOOD` | `0x0013` | Network shortcuts |
| `CSIDL_FONTS` | `0x0014` | Fonts |
| `CSIDL_TEMPLATES` | `0x0015` | Templates |
| `CSIDL_COMMON_STARTMENU` | `0x0016` | Common Start menu |
| `CSIDL_COMMON_PROGRAMS` | `0x0017` | Common Programs |
| `CSIDL_COMMON_STARTUP` | `0x0018` | Common Startup |
| `CSIDL_COMMON_DESKTOPDIRECTORY` | `0x0019` | Common Desktop |
| `CSIDL_APPDATA` | `0x001A` | AppData\Roaming |
| `CSIDL_PRINTHOOD` | `0x001B` | Printer shortcuts |
| `CSIDL_LOCAL_APPDATA` | `0x001C` | AppData\Local |
| `CSIDL_ALTSTARTUP` | `0x001D` | Alt Startup |
| `CSIDL_COMMON_ALTSTARTUP` | `0x001E` | Common Alt Startup |
| `CSIDL_COMMON_FAVORITES` | `0x001F` | Common Favorites |
| `CSIDL_INTERNET_CACHE` | `0x0020` | Internet cache |
| `CSIDL_COOKIES` | `0x0021` | Cookies |
| `CSIDL_HISTORY` | `0x0022` | History |
| `CSIDL_COMMON_APPDATA` | `0x0023` | ProgramData |
| `CSIDL_WINDOWS` | `0x0024` | Windows folder |
| `CSIDL_SYSTEM` | `0x0025` | System32 |
| `CSIDL_PROGRAM_FILES` | `0x0026` | Program Files |
| `CSIDL_MYPICTURES` | `0x0027` | Pictures |
| `CSIDL_PROFILE` | `0x0028` | User profile |
| `CSIDL_SYSTEMX86` | `0x0029` | SysWOW64 |
| `CSIDL_PROGRAM_FILESX86` | `0x002A` | Program Files (x86) |
| `CSIDL_PROGRAM_FILES_COMMON` | `0x002B` | Program Files\Common Files |
| `CSIDL_PROGRAM_FILES_COMMONX86` | `0x002C` | Common Files (x86) |
| `CSIDL_COMMON_TEMPLATES` | `0x002D` | Common Templates |
| `CSIDL_COMMON_DOCUMENTS` | `0x002E` | Public Documents |
| `CSIDL_COMMON_ADMINTOOLS` | `0x002F` | Common Admin Tools |
| `CSIDL_ADMINTOOLS` | `0x0030` | Admin Tools |
| `CSIDL_CONNECTIONS` | `0x0031` | Network connections |
| `CSIDL_COMMON_MUSIC` | `0x0035` | Public Music |
| `CSIDL_COMMON_PICTURES` | `0x0036` | Public Pictures |
| `CSIDL_COMMON_VIDEO` | `0x0037` | Public Videos |
| `CSIDL_RESOURCES` | `0x0038` | Resources |
| `CSIDL_RESOURCES_LOCALIZED` | `0x0039` | Localized resources |
| `CSIDL_COMMON_OEM_LINKS` | `0x003A` | OEM links |
| `CSIDL_CDBURN_AREA` | `0x003B` | CD burning |
| `CSIDL_COMPUTERSNEARME` | `0x003D` | Computers near me |
| `CSIDL_FLAG_CREATE` | `0x8000` | မရှိရင် ဖန်တီးပေး (flag) |
| `CSIDL_FLAG_DONT_VERIFY` | `0x4000` | မစစ်နဲ့ (flag) |
| `CSIDL_FLAG_DONT_UNEXPAND` | `0x2000` | Environment မဖြန့်နဲ့ (flag) |
| `CSIDL_FLAG_NO_ALIAS` | `0x1000` | Alias မသုံး (flag) |
| `CSIDL_FLAG_PER_USER_INIT` | `0x0800` | Per-user init (flag) |
| `CSIDL_FLAG_MASK` | `0xFF00` | Flag mask |
