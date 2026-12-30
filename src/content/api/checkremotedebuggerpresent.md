---
name: CheckRemoteDebuggerPresent
dll: kernel32.dll
header: debugapi.h
category: debug
status: documented
min_windows: Windows XP+
summary: >-
  တခြား process တစ်ခုကို debugger တွဲထားလား စစ်ပေးတာ။
  IsDebuggerPresent က ကိုယ့်အတွက်ပဲ ရတယ်၊ ဒါက handle ပေးပြီး
  သူများအတွက်ပါ စစ်လို့ရတယ်။
why_use: >-
  ကိုယ် စောင့်ကြည့်နေတဲ့ program ကို တစ်ယောက်ယောက်က debug လုပ်နေလား
  သိချင်တဲ့အခါ သုံးတယ်။ Anti-debug စစ်ဆေးချက်တွေထဲမှာလည်း ပါတယ်။
related: [IsDebuggerPresent, OpenProcess, DebugActiveProcess]
pitfalls:
  - "အဖြေက return value မဟုတ်ဘူး — pbDebuggerPresent ညွှန်တဲ့ BOOL ထဲမှာ ရတယ်။ Return က API အောင်မြင်/ကျရှုံးပဲ ပြောတာ။ နှစ်ခု ရောမသွားနဲ့။"
  - "Handle မှာ PROCESS_QUERY_INFORMATION (ဒါမှမဟုတ် PROCESS_QUERY_LIMITED_INFORMATION) အခွင့် လိုတယ်။"
keywords: [anti-debug, remote debugger, debugger စစ်]
last_updated: "2026-12-30"
---

## Prototype

```c
BOOL CheckRemoteDebuggerPresent(
  HANDLE hProcess,
  PBOOL  pbDebuggerPresent
);
```

## Parameter များ

| Parameter | Type | အဓိပ္ပာယ် |
|---|---|---|
| hProcess | HANDLE | စစ်မယ့် process ရဲ့ handle။ ကိုယ့်အတွက်ဆို `GetCurrentProcess()` ပေး |
| pbDebuggerPresent | PBOOL | အဖြေ လက်ခံမယ့် `BOOL` ရဲ့ လိပ်စာ။ Debugger ရှိရင် `TRUE` ဖြစ်လာမယ် |


## တန်ဖိုးများ

ဒီ page မှာသုံးတဲ့ တန်ဖိုးအကုန်ကို ဒီမှာစုထားတယ် — တခြားနေရာ ရှာစရာမလိုဘူး။

### တန်ဖိုးများ

| တန်ဖိုးနာမည် | Hex တန်ဖိုး | မြန်မာလိုအဓိပ္ပာယ် / ဘာလုပ်ခွင့်ရလဲ |
|---|---|---|
| `TRUE` | `0x1` | Debugger ရှိနေတယ် |
| `FALSE` | `0x0` | Debugger မရှိ |

## ဒီ page က စကားလုံးတွေ ရှင်းပြချက်

| စကားလုံး | မြန်မာလို ရှင်းပြချက် |
|---|---|
| `HANDLE` | Windows ကပေးတဲ့ လက်မှတ်နံပါတ်။ Process ကိုယ်တိုင်မဟုတ် — “ဒီဟာကို သုံးမယ်” လို့ ပြတဲ့ နံပါတ်။ အသေးစိတ် [Handle guide](/gwapi/guides/what-is-a-handle/) ဖတ် |
| `PBOOL` | `BOOL` တန်ဖိုး ထည့်မယ့်နေရာရဲ့ လိပ်စာ (pointer)။ API က ဒီနေရာမှာ အဖြေ ရေးပေးတယ် |
| `BOOL` | မှန်/မှား တန်ဖိုး |

## Return value

API အောင်မြင်ရင် `TRUE` ပြန်ပြီး အဖြေအစစ်က `*pbDebuggerPresent` ထဲမှာ ရတယ်။ ကျရင် `FALSE` + `GetLastError()`။

## Example

```c
HANDLE h = OpenProcess(PROCESS_QUERY_INFORMATION, FALSE, pid);
if (h) {
    BOOL debugged = FALSE;
    if (CheckRemoteDebuggerPresent(h, &debugged))
        printf("debugger %s\n", debugged ? "ရှိတယ်" : "မရှိဘူး");
    CloseHandle(h);
}
```


## တိုက်ခိုက်သူတွေ ဘယ်လိုသုံးလဲ (Malicious usage)

**Technique — Anti-debugging (MITRE ATT&CK T1622)။** `CheckRemoteDebuggerPresent` က သတ်မှတ်ထားတဲ့ process ကို debugger တပ်ထားသလား စစ်နိုင်လို့ malware က ကိုယ့်ကိုယ်ကို စစ်ရုံမက တခြား process တွေကိုပါ စစ်နိုင်တယ်။ `IsDebuggerPresent` ထက် တစ်ဆင့်ပိုပြီး PEB flag ကို တိုက်ရိုက်ပြင်ထားတဲ့ ရှောင်ကွင်းမှုတချို့ကိုပါ ဖမ်းနိုင်လို့ anti-debug အလွှာတစ်ခုအဖြစ် တွဲသုံးတတ်တယ်။ Debugger တွေ့ရင် malware က ရပ်ပစ်၊ အိပ်ပစ် ဒါမှမဟုတ် လမ်းကြောင်းပြောင်းပြီး analyst ကို လှည့်စားတယ်။

**Defender detection:** Event log မရှိလို့ binary analysis မှာသာ အချက်ပြအဖြစ် မြင်ရတယ် — anti-debug function တွေ အများကြီး import လုပ်ထားတဲ့ binary က သံသယပိုရှိတယ်။ Sandbox behavior ကို debugger ပါတာနဲ့ မပါတာ နှိုင်းယှဉ်ကြည့်ပါ။

ကာကွယ်ရန် — analysis environment ကို ပုံမှန် user စက်နဲ့ တူအောင်ထားပြီး anti-analysis ပါတဲ့ sample ကို အချိန်ပိုပေးစစ်ပါ။
