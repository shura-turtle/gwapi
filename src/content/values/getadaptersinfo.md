---
title: "GetAdaptersInfo တန်ဖိုးများ"
api: "GetAdaptersInfo"
slug_ref: "getadaptersinfo"
---

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး.

## IP_ADAPTER_INFO field အရေးကြီးတာတွေ

| Name | Hex | Meaning |
|---|---|---|
| `Next` | `pointer` | နောက် adapter၊ နောက်ဆုံးမှာ NULL |
| `AdapterName` | `char[]` | Adapter ရဲ့ GUID နာမည် |
| `Description` | `char[]` | Adapter ဖော်ပြချက် — ဥပမာ Intel Ethernet |
| `Address / AddressLength` | `BYTE[] / UINT` | MAC လိပ်စာနဲ့ သူ့အရှည် |
| `Index` | `DWORD` | Interface index နံပါတ် |
| `Type` | `UINT` | Adapter အမျိုးအစား — အောက်က MIB_IF_TYPE ကြည့် |
| `DhcpEnabled` | `UINT` | DHCP သုံးထားလား |
| `IpAddressList` | `IP_ADDR_STRING list` | IP လိပ်စာနဲ့ subnet mask စာရင်း (စာသား) |
| `GatewayList` | `IP_ADDR_STRING list` | Gateway လိပ်စာ စာရင်း |
| `DhcpServer` | `IP_ADDR_STRING` | DHCP server လိပ်စာ |
| `LeaseObtained / LeaseExpires` | `time_t` | DHCP lease ရတဲ့/ကုန်မယ့် အချိန် |

## Type — MIB_IF_TYPE အသုံးများတာတွေ

| Name | Hex | Meaning |
|---|---|---|
| `MIB_IF_TYPE_OTHER` | `1` | တခြားအမျိုးအစား |
| `MIB_IF_TYPE_ETHERNET` | `6` | Ethernet (ကြိုး) |
| `MIB_IF_TYPE_TOKENRING` | `9` | Token Ring (အဟောင်း) |
| `MIB_IF_TYPE_PPP` | `23` | PPP (dial-up/VPN တချို့) |
| `MIB_IF_TYPE_LOOPBACK` | `24` | Loopback (127.0.0.1) |
| `MIB_IF_TYPE_SLIP` | `28` | SLIP (အဟောင်း) |
| `IF_TYPE_IEEE80211` | `71` | Wi-Fi |
| `ERROR_BUFFER_OVERFLOW` | `111` | Buffer မလောက်ဘူး — pOutBufLen မှာ လိုတဲ့ အရွယ် ပါတယ် |
| `ERROR_NO_DATA` | `232` | Adapter မရှိဘူး |
