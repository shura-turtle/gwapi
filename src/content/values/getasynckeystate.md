---
title: "GetAsyncKeyState တန်ဖိုးများ"
api: "GetAsyncKeyState"
slug_ref: "getasynckeystate"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## vKey — VK_* virtual key code အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `VK_LBUTTON` | `0x01 (1)` | ဘယ် mouse ခလုတ် |
| `VK_RBUTTON` | `0x02 (2)` | ညာ mouse ခလုတ် |
| `VK_CANCEL` | `0x03 (3)` | Cancel |
| `VK_MBUTTON` | `0x04 (4)` | အလယ် mouse ခလုတ် |
| `VK_XBUTTON1` | `0x05 (5)` | X1 mouse ခလုတ် |
| `VK_XBUTTON2` | `0x06 (6)` | X2 mouse ခလုတ် |
| `VK_BACK` | `0x08 (8)` | Backspace |
| `VK_TAB` | `0x09 (9)` | Tab |
| `VK_CLEAR` | `0x0C (12)` | Clear |
| `VK_RETURN` | `0x0D (13)` | Enter |
| `VK_SHIFT` | `0x10 (16)` | Shift |
| `VK_CONTROL` | `0x11 (17)` | Ctrl |
| `VK_MENU` | `0x12 (18)` | Alt |
| `VK_PAUSE` | `0x13 (19)` | Pause |
| `VK_CAPITAL` | `0x14 (20)` | Caps Lock |
| `VK_ESCAPE` | `0x1B (27)` | Esc |
| `VK_SPACE` | `0x20 (32)` | Spacebar |
| `VK_PRIOR` | `0x21 (33)` | Page Up |
| `VK_NEXT` | `0x22 (34)` | Page Down |
| `VK_END` | `0x23 (35)` | End |
| `VK_HOME` | `0x24 (36)` | Home |
| `VK_LEFT` | `0x25 (37)` | ဘယ်မြှား |
| `VK_UP` | `0x26 (38)` | အပေါ်မြှား |
| `VK_RIGHT` | `0x27 (39)` | ညာမြှား |
| `VK_DOWN` | `0x28 (40)` | အောက်မြှား |
| `VK_SELECT` | `0x29 (41)` | Select |
| `VK_PRINT` | `0x2A (42)` | Print |
| `VK_EXECUTE` | `0x2B (43)` | Execute |
| `VK_SNAPSHOT` | `0x2C (44)` | Print Screen |
| `VK_INSERT` | `0x2D (45)` | Insert |
| `VK_DELETE` | `0x2E (46)` | Delete |
| `VK_HELP` | `0x2F (47)` | Help |
| `VK_LWIN` | `0x5B (91)` | ဘယ် Windows key |
| `VK_RWIN` | `0x5C (92)` | ညာ Windows key |
| `VK_APPS` | `0x5D (93)` | Menu key |
| `VK_SLEEP` | `0x5F (95)` | Sleep |
| `VK_NUMPAD0` | `0x60 (96)` | Numpad 0 |
| `VK_NUMPAD1` | `0x61 (97)` | Numpad 1 |
| `VK_NUMPAD2` | `0x62 (98)` | Numpad 2 |
| `VK_NUMPAD3` | `0x63 (99)` | Numpad 3 |
| `VK_NUMPAD4` | `0x64 (100)` | Numpad 4 |
| `VK_NUMPAD5` | `0x65 (101)` | Numpad 5 |
| `VK_NUMPAD6` | `0x66 (102)` | Numpad 6 |
| `VK_NUMPAD7` | `0x67 (103)` | Numpad 7 |
| `VK_NUMPAD8` | `0x68 (104)` | Numpad 8 |
| `VK_NUMPAD9` | `0x69 (105)` | Numpad 9 |
| `VK_MULTIPLY` | `0x6A (106)` | Numpad * |
| `VK_ADD` | `0x6B (107)` | Numpad + |
| `VK_SEPARATOR` | `0x6C (108)` | Separator |
| `VK_SUBTRACT` | `0x6D (109)` | Numpad - |
| `VK_DECIMAL` | `0x6E (110)` | Numpad . |
| `VK_DIVIDE` | `0x6F (111)` | Numpad / |
| `VK_F1` | `0x70 (112)` | F1 |
| `VK_F2` | `0x71 (113)` | F2 |
| `VK_F3` | `0x72 (114)` | F3 |
| `VK_F4` | `0x73 (115)` | F4 |
| `VK_F5` | `0x74 (116)` | F5 |
| `VK_F6` | `0x75 (117)` | F6 |
| `VK_F7` | `0x76 (118)` | F7 |
| `VK_F8` | `0x77 (119)` | F8 |
| `VK_F9` | `0x78 (120)` | F9 |
| `VK_F10` | `0x79 (121)` | F10 |
| `VK_F11` | `0x7A (122)` | F11 |
| `VK_F12` | `0x7B (123)` | F12 |
| `VK_F13` | `0x7C (124)` | F13 |
| `VK_F14` | `0x7D (125)` | F14 |
| `VK_F15` | `0x7E (126)` | F15 |
| `VK_F16` | `0x7F (127)` | F16 |
| `VK_F17` | `0x80 (128)` | F17 |
| `VK_F18` | `0x81 (129)` | F18 |
| `VK_F19` | `0x82 (130)` | F19 |
| `VK_F20` | `0x83 (131)` | F20 |
| `VK_F21` | `0x84 (132)` | F21 |
| `VK_F22` | `0x85 (133)` | F22 |
| `VK_F23` | `0x86 (134)` | F23 |
| `VK_F24` | `0x87 (135)` | F24 |
| `VK_NUMLOCK` | `0x90 (144)` | Num Lock |
| `VK_SCROLL` | `0x91 (145)` | Scroll Lock |
| `VK_LSHIFT` | `0xA0 (160)` | ဘယ် Shift |
| `VK_RSHIFT` | `0xA1 (161)` | ညာ Shift |
| `VK_LCONTROL` | `0xA2 (162)` | ဘယ် Ctrl |
| `VK_RCONTROL` | `0xA3 (163)` | ညာ Ctrl |
| `VK_LMENU` | `0xA4 (164)` | ဘယ် Alt |
| `VK_RMENU` | `0xA5 (165)` | ညာ Alt |
| `VK_BROWSER_BACK` | `0xA6 (166)` | Browser နောက်ပြန် |
| `VK_BROWSER_FORWARD` | `0xA7 (167)` | Browser ရှေ့သွား |
| `VK_BROWSER_REFRESH` | `0xA8 (168)` | Browser refresh |
| `VK_BROWSER_STOP` | `0xA9 (169)` | Browser ရပ် |
| `VK_BROWSER_SEARCH` | `0xAA (170)` | Browser ရှာ |
| `VK_BROWSER_FAVORITES` | `0xAB (171)` | Browser favorites |
| `VK_BROWSER_HOME` | `0xAC (172)` | Browser home |
| `VK_VOLUME_MUTE` | `0xAD (173)` | အသံပိတ် |
| `VK_VOLUME_DOWN` | `0xAE (174)` | အသံလျှော့ |
| `VK_VOLUME_UP` | `0xAF (175)` | အသံတိုး |
| `VK_MEDIA_NEXT_TRACK` | `0xB0 (176)` | နောက်သီချင်း |
| `VK_MEDIA_PREV_TRACK` | `0xB1 (177)` | အရင်သီချင်း |
| `VK_MEDIA_STOP` | `0xB2 (178)` | Media ရပ် |
| `VK_MEDIA_PLAY_PAUSE` | `0xB3 (179)` | Play/pause |
| `VK_OEM_1` | `0xBA (186)` | ; : key |
| `VK_OEM_PLUS` | `0xBB (187)` | = + key |
| `VK_OEM_COMMA` | `0xBC (188)` | , < key |
| `VK_OEM_MINUS` | `0xBD (189)` | - _ key |
| `VK_OEM_PERIOD` | `0xBE (190)` | . > key |
| `VK_OEM_2` | `0xBF (191)` | / ? key |
| `VK_OEM_3` | `0xC0 (192)` | ` ~ key |
| `VK_OEM_4` | `0xDB (219)` | [ { key |
| `VK_OEM_5` | `0xDC (220)` | backslash \| key |
| `VK_OEM_6` | `0xDD (221)` | ] } key |
| `VK_OEM_7` | `0xDE (222)` | ' " key |
| `'0' – '9'` | `0x30 – 0x39` | ကိန်းဂဏန်း key တွေ (ASCII နဲ့ တူတယ်) |
| `'A' – 'Z'` | `0x41 – 0x5A` | အင်္ဂလိပ်စာလုံး key တွေ (အကြီးစာလုံး ASCII နဲ့ တူတယ်) |

Return ရဲ့ အမြင့်ဆုံး bit (`0x8000`) က key နှိပ်ထားလား ဆိုတာ။ `GetAsyncKeyState` မှာ အောက်ဆုံး bit (`0x0001`) က နောက်ဆုံးခေါ်ပြီးမှ နှိပ်ခဲ့လား ဆိုတာ။
