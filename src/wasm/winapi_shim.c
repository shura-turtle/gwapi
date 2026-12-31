// gwapi Playground: tiny WinAPI shim compiled to WebAssembly.
// Mock process memory lives inside the wasm linear memory itself,
// so ReadProcessMemory really copies bytes and the hex dump is real.
typedef unsigned int u32; typedef unsigned char u8;
#define EXPORT __attribute__((visibility("default")))
// fake target process memory at fixed offset in linear memory
static u8 target_mem[4096];
static u32 last_error; static u32 next_handle = 0x100; static u32 alloc_ptr;
static int initialized;
static void init(void){ if(initialized) return; initialized=1;
  const char *msg = "MZ....This program cannot be run in DOS mode....PE..gwapi-secret-flag{wasm_inside}....";
  for(int i=0; msg[i]; i++) target_mem[i]=(u8)msg[i];
  for(int i=0;i<256;i++) target_mem[512+i]=(u8)i;
}
EXPORT u32 GetLastError(void){ return last_error; }
EXPORT u32 OpenProcess(u32 access, u32 inherit, u32 pid){
  init(); (void)inherit;
  if(pid==0||pid==4){ last_error=5; return 0; }        // ERROR_ACCESS_DENIED (System)
  if(pid>100000){ last_error=87; return 0; }           // ERROR_INVALID_PARAMETER
  if(!(access & 0x0010) && !(access & 0x0008) && !(access & 0x0002)){ last_error=5; return 0; }
  last_error=0; return next_handle += 4;
}
EXPORT u32 VirtualAllocEx(u32 h, u32 addr, u32 size, u32 allocType, u32 protect){
  (void)addr;(void)allocType;(void)protect;
  if(!h){ last_error=6; return 0; }
  if(size>4096){ last_error=8; return 0; }
  alloc_ptr = 0x10000 + ((size + 0xFFF) & ~0xFFFu) * 0 + 0x1000; // fake VA
  last_error=0; return alloc_ptr;
}
EXPORT int WriteProcessMemory(u32 h, u32 va, const u8* buf, u32 n, u32* written){
  if(!h){ last_error=6; return 0; }
  u32 off = va - 0x11000; if(off>4096||off+n>4096){ last_error=299; return 0; }
  for(u32 i=0;i<n;i++) target_mem[off+i]=buf[i];
  if(written) *written=n; last_error=0; return 1;
}
EXPORT int ReadProcessMemory(u32 h, u32 va, u8* buf, u32 n, u32* read){
  init();
  if(!h){ last_error=6; return 0; }
  u32 off = (va>=0x11000)? va-0x11000 : va; // base 0 = target image
  if(off>4096||off+n>4096){ last_error=299; return 0; }
  for(u32 i=0;i<n;i++) buf[i]=target_mem[off+i];
  if(read) *read=n; last_error=0; return 1;
}
EXPORT u32 CreateRemoteThread(u32 h, u32 startVa, u32 param){
  (void)param; if(!h){ last_error=6; return 0; }
  if(!startVa){ last_error=87; return 0; }
  last_error=0; return next_handle += 4;
}
EXPORT int CloseHandle(u32 h){ if(!h){ last_error=6; return 0; } last_error=0; return 1; }
EXPORT u8* scratch(void){ static u8 buf[8192]; return buf; }
EXPORT u32 target_base(void){ init(); return 0; }

// ---- Games missions: target process (game.exe, PID 4141) memory cells.
// Real wasm linear memory: writes here really change the numbers the
// mission memory view reads back.
static u32 cell_hp, cell_ammo, cell_coins, cell_score;
static char cell_name[32];
EXPORT void mission_reset(void){
  cell_hp = 100; cell_ammo = 30; cell_coins = 500; cell_score = 0;
  const char *n = "PLAYER1";
  for(int i=0;i<32;i++) cell_name[i] = n[i] ? n[i] : 0;
}
EXPORT int mission_get(u32 addr){
  if(addr==0x401000) return (int)cell_hp;
  if(addr==0x401004) return (int)cell_ammo;
  if(addr==0x401008) return (int)cell_coins;
  if(addr==0x401030) return (int)cell_score;
  return -1;
}
EXPORT int mission_set(u32 addr, int value){
  if(addr==0x401000){ cell_hp = (u32)value; return 1; }
  if(addr==0x401004){ cell_ammo = (u32)value; return 1; }
  if(addr==0x401008){ cell_coins = (u32)value; return 1; }
  if(addr==0x401030){ cell_score = (u32)value; return 1; }
  return 0;
}
EXPORT char* mission_name(void){ return cell_name; }
