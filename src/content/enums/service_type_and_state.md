---
name: Service Type / State / Start
header: winsvc.h
summary: >-
  Service ရဲ့ type, state, start type, controls accepted တန်ဖိုးတွေ စုထားတာ။
related: [CreateServiceW, QueryServiceStatusEx, EnumServicesStatusExW, OpenSCManagerW]
last_updated: "2026-12-31"
---

SERVICE_STATUS / QUERY_SERVICE_CONFIGW ရဲ့ field တွေမှာ ဒီတန်ဖိုးတွေ ပါတယ်။ Type နဲ့ controls က bit flag — ပေါင်းသုံးလို့ရတယ်။ State နဲ့ start type က တစ်ခုတည်း ရွေးရတယ်။

## Service type (dwServiceType)

| Value | Name | Meaning |
|---|---|---|
| `0x00000001` | `SERVICE_KERNEL_DRIVER` | Kernel driver |
| `0x00000002` | `SERVICE_FILE_SYSTEM_DRIVER` | File system driver |
| `0x00000010` | `SERVICE_WIN32_OWN_PROCESS` | ကိုယ်ပိုင် process နဲ့ run တဲ့ service |
| `0x00000020` | `SERVICE_WIN32_SHARE_PROCESS` | Process မျှသုံးတဲ့ service (svchost) |
| `0x00000040` | `SERVICE_USER_SERVICE` | User service |
| `0x00000050` | `SERVICE_USER_OWN_PROCESS` | User ကိုယ်ပိုင် process |
| `0x00000060` | `SERVICE_USER_SHARE_PROCESS` | User မျှသုံး process |
| `0x00000100` | `SERVICE_INTERACTIVE_PROCESS` | Desktop နဲ့ interact လုပ်နိုင် (ခေတ်ဟောင်း) |
| `0x00000200` | `SERVICE_PACKAGE_SERVICE` | Package service |

## State (dwCurrentState)

| Value | Name | Meaning |
|---|---|---|
| `1` | `SERVICE_STOPPED` | ရပ်နေတယ် |
| `2` | `SERVICE_START_PENDING` | စဖို့ လုပ်နေတယ် |
| `3` | `SERVICE_STOP_PENDING` | ရပ်ဖို့ လုပ်နေတယ် |
| `4` | `SERVICE_RUNNING` | Run နေတယ် |
| `5` | `SERVICE_CONTINUE_PENDING` | ပြန်ဆက်ဖို့ လုပ်နေတယ် |
| `6` | `SERVICE_PAUSE_PENDING` | Pause လုပ်နေတယ် |
| `7` | `SERVICE_PAUSED` | Pause ထားတယ် |

## Start type (dwStartType)

| Value | Name | Meaning |
|---|---|---|
| `0` | `SERVICE_BOOT_START` | Boot အဆင့်မှာ driver load (driver ပဲ) |
| `1` | `SERVICE_SYSTEM_START` | Kernel စပြီးရင် driver load |
| `2` | `SERVICE_AUTO_START` | Boot တိုင်း အလိုအလျောက် စ |
| `3` | `SERVICE_DEMAND_START` | လိုမှ စ (manual) |
| `4` | `SERVICE_DISABLED` | ပိတ်ထားတယ် — စလို့ မရဘူး |

## Controls accepted (dwControlsAccepted)

| Value | Name | Meaning |
|---|---|---|
| `0x00000001` | `SERVICE_ACCEPT_STOP` | Stop လက်ခံ |
| `0x00000002` | `SERVICE_ACCEPT_PAUSE_CONTINUE` | Pause/continue လက်ခံ |
| `0x00000004` | `SERVICE_ACCEPT_SHUTDOWN` | Shutdown အကြောင်းကြား လက်ခံ |
| `0x00000008` | `SERVICE_ACCEPT_PARAMCHANGE` | Parameter ပြောင်းတာ လက်ခံ |
| `0x00000010` | `SERVICE_ACCEPT_NETBINDCHANGE` | Network binding ပြောင်းတာ |
| `0x00000020` | `SERVICE_ACCEPT_HARDWAREPROFILECHANGE` | Hardware profile ပြောင်းတာ |
| `0x00000040` | `SERVICE_ACCEPT_POWEREVENT` | Power event |
| `0x00000080` | `SERVICE_ACCEPT_SESSIONCHANGE` | Session ပြောင်းတာ (logon/logoff) |
| `0x00000100` | `SERVICE_ACCEPT_PRESHUTDOWN` | Pre-shutdown အကြောင်းကြား |
| `0x00000200` | `SERVICE_ACCEPT_TIMECHANGE` | အချိန် ပြောင်းတာ |
| `0x00000400` | `SERVICE_ACCEPT_TRIGGEREVENT` | Trigger event |

## Pitfalls (သတိထားစရာ)

- SERVICE_AUTO_START + LocalSystem account က persistence အတွက် အသုံးများတဲ့ ပုံစံ — defensive အမြင်နဲ့ စောင့်ကြည့်သင့်တယ်။
- EnumServicesStatusExW မှာ SERVICE_WIN32 က OWN+SHARE နှစ်ခုပေါင်း mask အနေနဲ့ သုံးတယ်။
