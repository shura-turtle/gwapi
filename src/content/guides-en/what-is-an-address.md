---
title: "What is Address / ASLR"
description: "An address is the location number of a place in memory, and a pointer is the variable that holds that address. ASLR randomizes base addresses on every run."
---

**An address is the location number of a place in memory.** A pointer is the variable that holds that address.

## The house-address analogy

Just as every house in a city has an address, every byte of memory has an address. On 64-bit systems an address is a long number like 0x00007FF6_12345000.

## Words to know

| Term | Meaning |
|---|---|
| Virtual address (VA) | The full address as the process sees it |
| Base address | The address where an EXE/DLL starts |
| RVA | How far from the base something is (Relative VA) |
| Offset | How far past the start something is |

```
VA = Base address + RVA
Example: base 0x140000000 + RVA 0x1234 = 0x140001234
```

## What ASLR is

**ASLR (Address Space Layout Randomization)** — changing the base address at random every time a program runs. Why? If an attacker knows in advance "the code lives at this address", attacking is easy. When the location keeps changing, it is hard to guess.

## Good to know

- An address only has meaning inside one process — in another process, the same number can point to something else.
- Touching the NULL (0) address crashes — it is the special value that means "there is no place".
- Cheats and debuggers find locations with base + offset — because of ASLR, they have to find the base first.

## Related APIs

[GetModuleHandleW](/gwapi/en/api/getmodulehandlew/) · [VirtualQuery](/gwapi/en/api/virtualquery/) · [VirtualAlloc](/gwapi/en/api/virtualalloc/) · [What is Memory](/gwapi/en/guides/what-is-memory/) · [What is Pointer](/gwapi/en/guides/what-is-a-pointer/)
