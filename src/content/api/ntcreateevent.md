---
name: NtCreateEvent
dll: ntdll.dll
header: phnt / winternl.h (တစ်စိတ်တစ်ပိုင်း)
category: nt-process-thread
status: undocumented
min_windows: NT 3.1+
summary: "Event object ဆောက်တယ် — thread တွေ အချင်းချင်း “ပြီးပြီ / စလို့ရပြီ” လို့ အချက်ပေးတဲ့ အလံတစ်ခုလို။ CreateEventW အောက်က NT function။"
why_use: "NT layer ကနေ သွားချင်တဲ့အခါ၊ ဒါမှမဟုတ် object နာမည်ကို NT namespace (\\BaseNamedObjects\\...) နဲ့ တိုက်ရိုက် သတ်မှတ်ချင်တဲ့အခါ။"
related: [NtSetEvent, NtWaitForSingleObject, NtCreateMutant]
pitfalls:
  - "Documented alternative: CreateEventW — documented၊ ပုံမှန်ဆို အဲဒါပဲ။ Manual-reset = NotificationEvent၊ auto-reset = SynchronizationEvent။"
  - "Event type မှားရွေးရင် thread တွေ မနိုးတာ / အကုန်လုံး တစ်ပြိုင်တည်း နိုးတာ ဖြစ်တတ်တယ် — Notification (manual) က အကုန်နိုးပြီး ကိုယ်တိုင် reset လုပ်ရတယ်။"
  - "နာမည်တူ event ရှိပြီးသားဆို OBJ_OPENIF မပါရင် STATUS_OBJECT_NAME_COLLISION ကျတယ်။"
  - "SYNCHRONIZE access မပါရင် wait လုပ်လို့မရဘူး။"
  - "Undocumented: Microsoft တရားဝင် အာမခံထားတာ မဟုတ်ဘူး။ Signature/struct ပုံစံ Windows version အလိုက် ပြောင်းနိုင်တယ် — phnt header နဲ့ တိုက်စစ်ပြီး သုံးပါ။ ZwCreateEvent ဆိုတာ kernel-mode နာမည်ဖြစ်ပြီး user-mode မှာ အတူတူပဲ (ntdll ထဲမှာ နှစ်ခုလုံး တူညီတဲ့ stub ကို ညွှန်တယ်)။"
keywords: [undocumented, ntdll, event, synchronization, signal, အချက်ပေး]
last_updated: "2026-12-30"
---

## Prototype

```c
NTSTATUS NtCreateEvent(
  PHANDLE            EventHandle,
  ACCESS_MASK        DesiredAccess,
  POBJECT_ATTRIBUTES ObjectAttributes,
  EVENT_TYPE         EventType,
  BOOLEAN            InitialState
);
```

## Parameters

| Parameter | Direction | Type | Meaning |
|---|---|---|---|
| EventHandle | <span class="sal sal-out">[out]</span> | PHANDLE | ဆောက်ရတဲ့ event ရဲ့ handle ဒီထဲ ထည့်ပေးတယ် (OUT) |
| DesiredAccess | <span class="sal sal-in">[in]</span> | ACCESS_MASK | တောင်းတဲ့ အခွင့် — EVENT_ALL_ACCESS ဒါမှမဟုတ် EVENT_MODIFY_STATE \| SYNCHRONIZE |
| ObjectAttributes | <span class="sal sal-in">[in]</span> <span class="sal sal-optional">[optional]</span> | POBJECT_ATTRIBUTES | နာမည်နဲ့ attribute — နာမည်မလိုရင် NULL ပေးလို့ရတယ် |
| EventType | <span class="sal sal-in">[in]</span> | EVENT_TYPE | Manual-reset လား auto-reset လား — အောက်က တန်ဖိုးများ ကြည့် |
| InitialState | <span class="sal sal-in">[in]</span> | BOOLEAN | TRUE ဆို အစမှာတင် signal ဖြစ်နေမယ် (စောင့်တဲ့သူ ချက်ချင်း ဖြတ်သွားမယ်) |

## Values

**[EventType, DesiredAccess (EVENT_*), ObjectAttributes.Attributes (OBJ_*) Values →](/gwapi/api/ntcreateevent/values/)**

## Terms

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `PHANDLE` | Handle handle ထည့်ပေးမယ့် variable ရဲ့ လိပ်စာ (pointer)။ API က အဲဒီနေရာမှာ နံပါတ်အသစ် ရေးပေးတယ် (OUT) |
| `ACCESS_MASK` | ဘာလုပ်ခွင့် တောင်းတယ်ဆိုတဲ့ bit တွေ စုထားတဲ့ ကိန်း။ OR (\\|) နဲ့ ပေါင်းပေးရတယ် |
| `POBJECT_ATTRIBUTES` | NT API မှာ ပစ္စည်းနာမည်နဲ့ attribute တွေ စုပေးတဲ့ struct ရဲ့ လိပ်စာ။ InitializeObjectAttributes() နဲ့ ပြင်ဆင်ရတယ်။ နာမည်မလိုရင် NULL / ObjectName NULL |
| `BOOLEAN` | 1-byte ဟုတ်/မဟုတ်။ Win32 BOOL (4-byte) နဲ့ မတူဘူး — TRUE=1, FALSE=0 |
| `NTSTATUS` | NT API တွေ ပြန်ပေးတဲ့ အခြေအနေကုဒ်။ 0 = အောင်မြင် (STATUS_SUCCESS)၊ အနှုတ်ကိန်း (0xC.../0x8...) = error။ Win32 error code နဲ့ မတူဘူး — NT_SUCCESS(status) နဲ့ စစ်ရတယ် |

## Return value — NTSTATUS

| Value | Meaning |
|---|---|
| 0x00000000 STATUS_SUCCESS | ဆောက်ပြီးပြီ |
| 0x40000000 STATUS_OBJECT_NAME_EXISTS | နာမည်တူ ရှိပြီးသား (OBJ_OPENIF နဲ့ ဖွင့်လိုက်တာ) — handle က သုံးလို့ရတယ် |
| 0xC0000035 STATUS_OBJECT_NAME_COLLISION | နာမည်တူ ရှိပြီးသား (OBJ_OPENIF မပါ) |
| 0xC0000022 STATUS_ACCESS_DENIED | ရှိပြီးသား event ကို တောင်းတဲ့ access နဲ့ ဖွင့်ခွင့်မရ |

## Example

```c
HANDLE hEvent;
NTSTATUS st = NtCreateEvent(&hEvent, EVENT_ALL_ACCESS, NULL,
    NotificationEvent, FALSE); // manual-reset, အစ signal မဖြစ်
// တခြား thread က NtWaitForSingleObject(hEvent, ...) နဲ့ စောင့်
// အလုပ်ပြီးရင် NtSetEvent(hEvent, NULL)
```
