---
name: LIST_ENTRY
header: winnt.h (Windows.h)
summary: >-
  Doubly-linked list node — kernel/user struct တွေထဲမှာ နေရာတိုင်း ပါတယ်။
related: [InitializeListHead, InsertTailList, RemoveEntryList]
last_updated: "2026-12-31"
---

PEB loader list လို စာရင်းတွေက LIST_ENTRY တွေကို ဆက်ထားတာ။ CONTAINING_RECORD နဲ့ node ကနေ ပိုင်ရှင် struct ကို ပြန်ရတယ်။

## Definition (C struct အဓိပ္ပာယ်)

```c
typedef struct _LIST_ENTRY {
  struct _LIST_ENTRY *Flink;  // next
  struct _LIST_ENTRY *Blink;  // previous
} LIST_ENTRY;
```

## Fields (field တစ်ခုချင်း)

| Field | Type | Meaning |
|---|---|---|
| `Flink` | LIST_ENTRY* | နောက် node |
| `Blink` | LIST_ENTRY* | အရင် node |

## Pitfalls (သတိထားစရာ)

- List head က data မပါတဲ့ node — head ကို ပြန်ရောက်ရင် စာရင်း ဆုံးပြီ။
- CONTAINING_RECORD(ptr, TYPE, field) macro နဲ့ struct အပြည့်ကို ရတယ်။
