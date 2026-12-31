---
title: "What is Address / ASLR"
description: "An address is a memory location number; a pointer holds it. ASLR randomizes base addresses."
---

**An address is a memory location number.** A pointer is the variable holding it. Every byte has one; 64-bit example: `0x00007FF6_12345000`.

| Term | Meaning |
|---|---|
| Virtual address (VA) | Full address as the process sees it |
| Base address | Where an EXE/DLL starts |
| RVA | Distance from base (Relative VA) |
| Offset | Distance past a start |

```
VA = Base address + RVA
Example: base 0x140000000 + RVA 0x1234 = 0x140001234
```

**ASLR** randomizes the base address every run, so attackers can't know in advance where code lives.

- An address means something only inside its process.
- Touching NULL (0) crashes — "no place".
- Cheats/debuggers use base + offset; ASLR forces finding the base first.

## Related APIs

[GetModuleHandleW](/gwapi/en/api/getmodulehandlew/) · [VirtualQuery](/gwapi/en/api/virtualquery/) · [VirtualAlloc](/gwapi/en/api/virtualalloc/) · [What is Memory](/gwapi/en/guides/what-is-memory/) · [What is Pointer](/gwapi/en/guides/what-is-a-pointer/)
