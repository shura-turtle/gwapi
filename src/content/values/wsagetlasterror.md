---
title: "WSAGetLastError တန်ဖိုးများ"
api: "WSAGetLastError"
slug_ref: "wsagetlasterror"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## WSA error code အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `WSAEINTR` | `0x2714` (10004) | Blocking call ကို ကြားဖြတ်ခံရတယ် |
| `WSAEACCES` | `0x271D` (10013) | ခွင့်မပြုဘူး (broadcast စသည်) |
| `WSAEFAULT` | `0x271E` (10014) | Pointer/address မမှန်ဘူး |
| `WSAEINVAL` | `0x2726` (10022) | Parameter မမှန်ဘူး |
| `WSAEMFILE` | `0x2728` (10024) | Socket အများကြီး ဖွင့်ထားတယ် |
| `WSAEWOULDBLOCK` | `0x2733` (10035) | Non-blocking socket — အခုချက်ချင်း မရသေးဘူး၊ နောက်မှ ပြန်ကြိုးစား |
| `WSAEINPROGRESS` | `0x2734` (10036) | Blocking လုပ်ဆောင်ချက် လုပ်နေတုန်း |
| `WSAEALREADY` | `0x2735` (10037) | Non-blocking လုပ်ဆောင်ချက် လုပ်နေပြီးသား |
| `WSAENOTSOCK` | `0x2736` (10038) | Socket မဟုတ်ဘူး |
| `WSAEDESTADDRREQ` | `0x2737` (10039) | ပို့မယ့် လိပ်စာ လိုတယ် |
| `WSAEMSGSIZE` | `0x2738` (10040) | Message ကြီးလွန်းတယ် |
| `WSAEPROTOTYPE` | `0x2739` (10041) | Protocol အမျိုးအစား မမှန်ဘူး |
| `WSAENOPROTOOPT` | `0x273A` (10042) | Protocol option မမှန်ဘူး |
| `WSAEPROTONOSUPPORT` | `0x273B` (10043) | Protocol မရဘူး |
| `WSAESOCKTNOSUPPORT` | `0x273C` (10044) | Socket type မရဘူး |
| `WSAEOPNOTSUPP` | `0x273D` (10045) | ဒီ လုပ်ဆောင်ချက် မရဘူး |
| `WSAEPFNOSUPPORT` | `0x273E` (10046) | Protocol family မရဘူး |
| `WSAEAFNOSUPPORT` | `0x273F` (10047) | Address family မရဘူး |
| `WSAEADDRINUSE` | `0x2740` (10048) | Address/port သုံးနေပြီးသား — bind ကျတဲ့ အဖြစ်အများဆုံး |
| `WSAEADDRNOTAVAIL` | `0x2741` (10049) | Address မရဘူး (ကိုယ့်စက်မှာ မရှိတဲ့ IP) |
| `WSAENETDOWN` | `0x2742` (10050) | Network ကျသွားပြီ |
| `WSAENETUNREACH` | `0x2743` (10051) | Network ကို မရောက်ဘူး |
| `WSAENETRESET` | `0x2744` (10052) | Network reset ဖြစ်သွားပြီ |
| `WSAECONNABORTED` | `0x2745` (10053) | ဆက်သွယ်မှု ပျက်သွားပြီ (software) |
| `WSAECONNRESET` | `0x2746` (10054) | တစ်ဖက်က အတင်း ပိတ်ပစ်လိုက်တယ် (reset) |
| `WSAENOBUFS` | `0x2747` (10055) | Buffer နေရာ မရှိတော့ဘူး |
| `WSAEISCONN` | `0x2748` (10056) | ဆက်ပြီးသား |
| `WSAENOTCONN` | `0x2749` (10057) | မဆက်ရသေးဘူး |
| `WSAESHUTDOWN` | `0x274A` (10058) | Shutdown လုပ်ပြီးသား socket ကို သုံးဖို့ ကြိုးစားတယ် |
| `WSAETOOMANYREFS` | `0x274B` (10059) | Reference များလွန်းတယ် |
| `WSAETIMEDOUT` | `0x274C` (10060) | အချိန်ကုန်သွားပြီ (တစ်ဖက်က မဖြေဘူး) |
| `WSAECONNREFUSED` | `0x274D` (10061) | တစ်ဖက်က ငြင်းလိုက်တယ် — အဲဒီ port မှာ ဘယ်သူမှ နားမထောင်ဘူး |
| `WSAELOOP` | `0x274E` (10062) | Link ပတ်နေတယ် |
| `WSAENAMETOOLONG` | `0x274F` (10063) | နာမည် ရှည်လွန်းတယ် |
| `WSAEHOSTDOWN` | `0x2750` (10064) | Host ကျသွားပြီ |
| `WSAEHOSTUNREACH` | `0x2751` (10065) | Host ကို မရောက်ဘူး |
| `WSAENOTEMPTY` | `0x2752` (10066) | Folder မလွတ်ဘူး |
| `WSAEPROCLIM` | `0x2753` (10067) | Process အများဆုံး ရောက်ပြီ |
| `WSAEUSERS` | `0x2754` (10068) | User quota ကျော်ပြီ |
| `WSAEDQUOT` | `0x2755` (10069) | Disk quota ကျော်ပြီ |
| `WSAESTALE` | `0x2756` (10070) | File handle ဟောင်းသွားပြီ |
| `WSAEREMOTE` | `0x2757` (10071) | Remote မှာ ရှိတယ် |
| `WSASYSNOTREADY` | `0x276B` (10091) | Network subsystem အဆင်သင့် မဖြစ်သေး |
| `WSAVERNOTSUPPORTED` | `0x276C` (10092) | Winsock version မရဘူး |
| `WSANOTINITIALISED` | `0x276D` (10093) | WSAStartup မခေါ်ရသေးဘူး |
| `WSAEDISCON` | `0x2775` (10101) | ဆက်သွယ်မှု ပြတ်သွားပြီ |
| `WSAENOMORE` | `0x2776` (10102) | ထပ် မရှိတော့ဘူး |
| `WSAECANCELLED` | `0x2777` (10103) | ပယ်ဖျက်ခံရပြီ |
| `WSAEINVALIDPROCTABLE` | `0x2778` (10104) | Procedure table မမှန်ဘူး |
| `WSAEINVALIDPROVIDER` | `0x2779` (10105) | Provider မမှန်ဘူး |
| `WSAEPROVIDERFAILEDINIT` | `0x277A` (10106) | Provider စတင်တာ ကျတယ် |
| `WSASYSCALLFAILURE` | `0x277B` (10107) | System call ကျတယ် |
| `WSASERVICE_NOT_FOUND` | `0x277C` (10108) | Service မတွေ့ဘူး |
| `WSATYPE_NOT_FOUND` | `0x277D` (10109) | Type မတွေ့ဘူး |
| `WSA_E_NO_MORE` | `0x277E` (10110) | ထပ် မရှိတော့ဘူး |
| `WSA_E_CANCELLED` | `0x277F` (10111) | ပယ်ဖျက်ခံရပြီ |
| `WSAEREFUSED` | `0x2780` (10112) | ငြင်းခံရပြီ |
| `WSAHOST_NOT_FOUND` | `0x2AF9` (11001) | Host နာမည် မတွေ့ဘူး (DNS) |
| `WSATRY_AGAIN` | `0x2AFA` (11002) | DNS ခဏကျတယ် — ပြန်ကြိုးစား |
| `WSANO_RECOVERY` | `0x2AFB` (11003) | DNS ပြန်ကောင်းစရာ မရှိ |
| `WSANO_DATA` | `0x2AFC` (11004) | နာမည်ရှိတယ်၊ ဒါပေမယ့် data မရှိ |
