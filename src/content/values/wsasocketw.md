---
title: "WSASocketW တန်ဖိုးများ"
api: "WSASocketW"
slug_ref: "wsasocketw"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

## af — AF_* address family အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `AF_UNSPEC` | `0x00 (0)` | မသတ်မှတ်ထားဘူး — getaddrinfo က ရွေးပေးတယ် |
| `AF_UNIX` | `0x01 (1)` | Unix domain socket (Windows မှာ AF_UNIX path socket အဖြစ် ရတယ်) |
| `AF_INET` | `0x02 (2)` | IPv4 — အသုံးအများဆုံး |
| `AF_IMPLINK` | `0x03 (3)` | ARPANET IMP (ခေတ်ဟောင်း) |
| `AF_PUP` | `0x04 (4)` | PUP protocol (ခေတ်ဟောင်း) |
| `AF_CHAOS` | `0x05 (5)` | MIT CHAOS (ခေတ်ဟောင်း) |
| `AF_NS / AF_IPX` | `0x06 (6)` | IPX/SPX (Novell၊ ခေတ်ဟောင်း) |
| `AF_ISO / AF_OSI` | `0x07 (7)` | ISO/OSI protocol |
| `AF_ECMA` | `0x08 (8)` | ECMA protocol |
| `AF_DATAKIT` | `0x09 (9)` | Datakit protocol |
| `AF_CCITT` | `0x0A (10)` | CCITT (X.25) protocol |
| `AF_SNA` | `0x0B (11)` | IBM SNA |
| `AF_DECnet` | `0x0C (12)` | DECnet |
| `AF_DLI` | `0x0D (13)` | Direct data-link interface |
| `AF_LAT` | `0x0E (14)` | LAT protocol |
| `AF_HYLINK` | `0x0F (15)` | NSC Hyperchannel |
| `AF_APPLETALK` | `0x10 (16)` | AppleTalk |
| `AF_NETBIOS` | `0x11 (17)` | NetBIOS |
| `AF_VOICEVIEW` | `0x12 (18)` | VoiceView |
| `AF_FIREFOX` | `0x13 (19)` | Firefox protocol |
| `AF_UNKNOWN1` | `0x14 (20)` | မသိတဲ့ family (reserved) |
| `AF_BANYAN` | `0x15 (21)` | Banyan |
| `AF_ATM` | `0x16 (22)` | ATM network |
| `AF_INET6` | `0x17 (23)` | IPv6 |
| `AF_CLUSTER` | `0x18 (24)` | Microsoft cluster |
| `AF_12844` | `0x19 (25)` | IEEE 1284.4 |
| `AF_IRDA` | `0x1A (26)` | Infrared (IrDA) |
| `AF_NETDES` | `0x1C (28)` | Network design (reserved) |
| `AF_TCNPROCESS` | `0x1D (29)` | TCN process |
| `AF_TCNMESSAGE` | `0x1E (30)` | TCN message |
| `AF_ICLFXBM` | `0x1F (31)` | ICL FXBM |
| `AF_BTH` | `0x20 (32)` | Bluetooth |
| `AF_LINK` | `0x21 (33)` | Link layer |
| `AF_HYPERV` | `0x22 (34)` | Hyper-V socket (VM နဲ့ host ဆက်သွယ်ဖို့) |

နေ့တိုင်းသုံးတာက `AF_INET` (IPv4)၊ `AF_INET6` (IPv6)၊ `AF_BTH` (Bluetooth)၊ `AF_UNIX` လောက်ပဲ။ ကျန်တာတွေက header ထဲက အပြည့်အစုံ စာရင်းပါ။

## type — SOCK_* အမျိုးအစား အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `SOCK_STREAM` | `0x1 (1)` | ယုံကြည်ရတဲ့ အစဉ်လိုက် data စီးကြောင်း — TCP |
| `SOCK_DGRAM` | `0x2 (2)` | Packet တစ်ခုချင်း ပို့တာ၊ ရောက်ဖို့ အာမမခံ — UDP |
| `SOCK_RAW` | `0x3 (3)` | Raw packet ကိုယ်တိုင် လုပ်ပို့တာ (admin လိုတတ်တယ်) |
| `SOCK_RDM` | `0x4 (4)` | ယုံကြည်ရတဲ့ message ပုံစံ |
| `SOCK_SEQPACKET` | `0x5 (5)` | အစဉ်လိုက် packet ပုံစံ |

## protocol — IPPROTO_* အကုန်

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `IPPROTO_HOPOPTS / IPPROTO_IP` | `0x00 (0)` | IP header option / ပုံမှန် IP (protocol 0 = type ကနေ မှန်းပေး) |
| `IPPROTO_ICMP` | `0x01 (1)` | ICMP (ping) |
| `IPPROTO_IGMP` | `0x02 (2)` | IGMP (multicast group စီမံ) |
| `IPPROTO_GGP` | `0x03 (3)` | Gateway-to-Gateway |
| `IPPROTO_IPV4` | `0x04 (4)` | IPv4 encapsulation |
| `IPPROTO_ST` | `0x05 (5)` | Stream protocol |
| `IPPROTO_TCP` | `0x06 (6)` | TCP — SOCK_STREAM နဲ့ တွဲ |
| `IPPROTO_CBT` | `0x07 (7)` | Core-Based Trees |
| `IPPROTO_EGP` | `0x08 (8)` | Exterior Gateway Protocol |
| `IPPROTO_IGP` | `0x09 (9)` | Interior Gateway Protocol |
| `IPPROTO_PUP` | `0x0C (12)` | PUP |
| `IPPROTO_UDP` | `0x11 (17)` | UDP — SOCK_DGRAM နဲ့ တွဲ |
| `IPPROTO_IDP` | `0x16 (22)` | XNS IDP |
| `IPPROTO_RDP` | `0x1B (27)` | Reliable Datagram Protocol |
| `IPPROTO_IPV6` | `0x29 (41)` | IPv6 encapsulation |
| `IPPROTO_ROUTING` | `0x2B (43)` | IPv6 routing header |
| `IPPROTO_FRAGMENT` | `0x2C (44)` | IPv6 fragment header |
| `IPPROTO_ESP` | `0x32 (50)` | IPsec ESP (encrypt) |
| `IPPROTO_AH` | `0x33 (51)` | IPsec AH (authentication) |
| `IPPROTO_ICMPV6` | `0x3A (58)` | ICMPv6 (IPv6 ping) |
| `IPPROTO_NONE` | `0x3B (59)` | IPv6 next header မရှိ |
| `IPPROTO_DSTOPTS` | `0x3C (60)` | IPv6 destination option |
| `IPPROTO_ND` | `0x4D (77)` | UNOFFICIAL net disk |
| `IPPROTO_ICLFXBM` | `0x4E (78)` | ICL FXBM |
| `IPPROTO_PIM` | `0x67 (103)` | Protocol Independent Multicast |
| `IPPROTO_PGM` | `0x71 (113)` | PGM (reliable multicast) |
| `IPPROTO_L2TP` | `0x73 (115)` | L2TP (VPN) |
| `IPPROTO_SCTP` | `0x84 (132)` | SCTP |
| `IPPROTO_RAW` | `0xFF (255)` | Raw IP packet |

`0` ပေးရင် type ကနေ protocol ကို Windows က မှန်းပေးတယ် (STREAM ဆို TCP၊ DGRAM ဆို UDP)။ ကျရင် `INVALID_SOCKET` = `(SOCKET)~0` ပြန်တယ်။

## dwFlags — WSA_FLAG_*

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `WSA_FLAG_OVERLAPPED` | `0x01` | Overlapped (async) I/O သုံးခွင့်ပေး — အသုံးအများဆုံး |
| `WSA_FLAG_MULTIPOINT_C_ROOT` | `0x02` | Multipoint session ရဲ့ control root |
| `WSA_FLAG_MULTIPOINT_C_LEAF` | `0x04` | Multipoint control leaf |
| `WSA_FLAG_MULTIPOINT_D_ROOT` | `0x08` | Multipoint data root |
| `WSA_FLAG_MULTIPOINT_D_LEAF` | `0x10` | Multipoint data leaf |
| `WSA_FLAG_ACCESS_SYSTEM_SECURITY` | `0x40` | SACL ကို ဖတ်/ရေးခွင့်တောင်း |
| `WSA_FLAG_NO_HANDLE_INHERIT` | `0x80` | Child process က ဒီ socket ကို ဆက်ခံခွင့်မရ |
