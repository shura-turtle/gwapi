// Kernel structure offsets — core fields only, compiled from public
// research (WDK headers for documented I/O structs; PDB-derived public
// references for undocumented ones). NOT copied from any single site.
// Offsets move between builds: always confirm with `dt nt!_EPROCESS`
// (etc.) in WinDbg against the exact build's PDB before relying on them.
//
// Field tuple: [offsetHex, type, name, meaningEn, meaningMy]
// Variant key: `${arch}:${version}` — missing variant = not shown there.
export type OffField = [string, string, string, string, string];
export interface OffStruct {
  slug: string;
  name: string;
  group: string;
  en: string;
  my: string;
  variants: Record<string, OffField[]>;
}

export const offVersions = [
  { id: 'win10-22h2', label: 'Windows 10 22H2 (19045)' },
  { id: 'win11-23h2', label: 'Windows 11 23H2 (22631)' },
  { id: 'win11-24h2', label: 'Windows 11 24H2 (26100)' },
] as const;

const F = (rows: OffField[]) => rows;

// --- EPROCESS -------------------------------------------------------------
const eprocessOld = F([
  ['0x000', '_KPROCESS', 'Pcb', 'Embedded kernel process block', 'Kernel process block'],
  ['0x438', 'EX_PUSH_LOCK', 'ProcessLock', 'Process lock', 'Process lock'],
  ['0x440', 'HANDLE', 'UniqueProcessId', 'PID', 'PID'],
  ['0x448', 'LIST_ENTRY', 'ActiveProcessLinks', 'All-process list (PsActiveProcessHead)', 'Process အားလုံး list'],
  ['0x458', 'EX_RUNDOWN_REF', 'RundownProtect', 'Rundown protection', 'Rundown ကာကွယ်မှု'],
  ['0x4b8', 'EX_FAST_REF', 'Token', 'Process token (low 4 bits = ref count)', 'Process token'],
  ['0x520', 'PVOID', 'SectionBaseAddress', 'Image section base', 'Image section base'],
  ['0x550', '_PEB*', 'Peb', 'User-mode PEB', 'User-mode PEB'],
  ['0x570', '_HANDLE_TABLE*', 'ObjectTable', 'Handle table', 'Handle table'],
  ['0x5a8', 'UCHAR[15]', 'ImageFileName', 'Short exe name, max 15 chars', 'Exe နာမည် အတို'],
  ['0x87a', 'PS_PROTECTION', 'Protection', 'PPL protection level', 'PPL အဆင့်'],
]);
const eprocess24 = F([
  ['0x000', '_KPROCESS', 'Pcb', 'Embedded kernel process block (shrunk in 24H2)', 'Kernel process block'],
  ['0x1d0', 'HANDLE', 'UniqueProcessId', 'PID', 'PID'],
  ['0x1d8', 'LIST_ENTRY', 'ActiveProcessLinks', 'All-process list', 'Process အားလုံး list'],
  ['0x248', 'EX_FAST_REF', 'Token', 'Process token (low 4 bits = ref count)', 'Process token'],
  ['0x2b0', 'PVOID', 'SectionBaseAddress', 'Image section base', 'Image section base'],
  ['0x2e0', '_PEB*', 'Peb', 'User-mode PEB', 'User-mode PEB'],
  ['0x338', 'UCHAR[15]', 'ImageFileName', 'Short exe name, max 15 chars', 'Exe နာမည် အတို'],
  ['0x5fa', 'PS_PROTECTION', 'Protection', 'PPL protection level', 'PPL အဆင့်'],
]);

// --- ETHREAD --------------------------------------------------------------
const ethread = (cid: string, win32: string) => F([
  ['0x000', '_KTHREAD', 'Tcb', 'Embedded kernel thread block', 'Kernel thread block'],
  [cid, 'CLIENT_ID', 'Cid', 'UniqueProcess + UniqueThread (PID/TID)', 'PID / TID'],
  [win32, 'PVOID', 'Win32StartAddress', 'User-mode thread start', 'User-mode စတဲ့နေရာ'],
]);

// --- KTHREAD / KPROCESS ---------------------------------------------------
const kthread = F([
  ['0x000', 'DISPATCHER_HEADER', 'Header', 'Waitable object header', 'Wait လုပ်လို့ရတဲ့ header'],
  ['0x028', 'PVOID', 'InitialStack', 'Kernel stack top (initial)', 'Kernel stack ထိပ်'],
  ['0x030', 'PVOID', 'StackLimit', 'Kernel stack limit', 'Kernel stack အောက်'],
  ['0x038', 'PVOID', 'StackBase', 'Kernel stack base', 'Kernel stack base'],
  ['0x058', 'PVOID', 'KernelStack', 'Current kernel stack pointer', 'လက်ရှိ kernel stack'],
  ['0x098', '_KAPC_STATE', 'ApcState', 'APC state; +0x20 = Process', 'APC state'],
  ['0x0b8', '_KPROCESS*', 'ApcState.Process', 'Owning process (= EPROCESS)', 'ပိုင်တဲ့ process'],
  ['0x220', '_KPROCESS*', 'Process', 'Owning process (stable Win10+)', 'ပိုင်တဲ့ process'],
]);
const kprocess = F([
  ['0x000', 'DISPATCHER_HEADER', 'Header', 'Waitable object header', 'Wait လုပ်လို့ရတဲ့ header'],
  ['0x018', 'LIST_ENTRY', 'ProfileListHead', 'Profile list', 'Profile list'],
  ['0x028', 'ULONG_PTR', 'DirectoryTableBase', 'CR3 / page-table base (physical)', 'CR3 တန်ဖိုး'],
  ['0x030', 'LIST_ENTRY', 'ThreadListHead', 'Threads of this process', 'ဒီ process ရဲ့ thread များ'],
]);

// --- PEB / TEB ------------------------------------------------------------
const peb64 = F([
  ['0x000', 'BOOLEAN', 'InheritedAddressSpace', 'Inherited address space', 'အမွေရတဲ့ address space'],
  ['0x001', 'BOOLEAN', 'ReadImageFileExecOptions', 'IFEO read flag', 'IFEO flag'],
  ['0x002', 'BOOLEAN', 'BeingDebugged', 'Debugger attached?', 'Debugger ချိတ်ထားလား'],
  ['0x008', 'HANDLE', 'Mutant', 'Process mutant', 'Process mutant'],
  ['0x010', 'PVOID', 'ImageBaseAddress', 'Exe base address', 'Exe base'],
  ['0x018', '_PEB_LDR_DATA*', 'Ldr', 'Loaded module lists', 'Load ထားတဲ့ DLL စာရင်း'],
  ['0x020', '_RTL_USER_PROCESS_PARAMETERS*', 'ProcessParameters', 'Cmdline, path, environment', 'Command line / path'],
  ['0x028', 'PVOID', 'SubSystemData', 'Subsystem data', 'Subsystem data'],
  ['0x030', 'PVOID', 'ProcessHeap', 'Default process heap', 'Default heap'],
  ['0x0bc', 'ULONG', 'NtGlobalFlag', 'Debug heap flags', 'Debug flag များ'],
]);
const peb32 = F([
  ['0x000', 'BOOLEAN', 'InheritedAddressSpace', 'Inherited address space', 'အမွေရတဲ့ address space'],
  ['0x002', 'BOOLEAN', 'BeingDebugged', 'Debugger attached?', 'Debugger ချိတ်ထားလား'],
  ['0x008', 'PVOID', 'ImageBaseAddress', 'Exe base address', 'Exe base'],
  ['0x00c', '_PEB_LDR_DATA*', 'Ldr', 'Loaded module lists', 'Load ထားတဲ့ DLL စာရင်း'],
  ['0x010', '_RTL_USER_PROCESS_PARAMETERS*', 'ProcessParameters', 'Cmdline, path, environment', 'Command line / path'],
  ['0x018', 'PVOID', 'ProcessHeap', 'Default process heap', 'Default heap'],
  ['0x068', 'ULONG', 'NtGlobalFlag', 'Debug heap flags', 'Debug flag များ'],
]);
const teb64 = F([
  ['0x000', '_NT_TIB', 'NtTib', 'SEH chain + stack base/limit', 'SEH / stack'],
  ['0x008', 'PVOID', 'NtTib.StackBase', 'Stack top', 'Stack ထိပ်'],
  ['0x010', 'PVOID', 'NtTib.StackLimit', 'Stack bottom', 'Stack အောက်'],
  ['0x030', '_TEB*', 'NtTib.Self', 'Pointer to this TEB (gs:[0x30])', 'TEB ကိုယ်တိုင်'],
  ['0x038', 'PVOID', 'EnvironmentPointer', 'Legacy, usually NULL', 'အဟောင်း၊ NULL များ'],
  ['0x040', 'CLIENT_ID', 'ClientId', 'PID + TID', 'PID / TID'],
  ['0x050', 'PVOID', 'ActiveRpcHandle', 'Active RPC handle', 'RPC handle'],
  ['0x058', 'PVOID', 'ThreadLocalStoragePointer', 'TLS pointer', 'TLS pointer'],
  ['0x060', '_PEB*', 'ProcessEnvironmentBlock', 'PEB (gs:[0x60])', 'PEB'],
]);
const teb32 = F([
  ['0x000', '_NT_TIB', 'NtTib', 'SEH chain + stack base/limit', 'SEH / stack'],
  ['0x004', 'PVOID', 'NtTib.StackBase', 'Stack top', 'Stack ထိပ်'],
  ['0x008', 'PVOID', 'NtTib.StackLimit', 'Stack bottom', 'Stack အောက်'],
  ['0x018', '_TEB*', 'NtTib.Self', 'Pointer to this TEB (fs:[0x18])', 'TEB ကိုယ်တိုင်'],
  ['0x020', 'CLIENT_ID', 'ClientId', 'PID + TID', 'PID / TID'],
  ['0x02c', 'PVOID', 'ThreadLocalStoragePointer', 'TLS pointer', 'TLS pointer'],
  ['0x030', '_PEB*', 'ProcessEnvironmentBlock', 'PEB (fs:[0x30])', 'PEB'],
]);

// --- Object manager -------------------------------------------------------
const objectHeader = F([
  ['0x000', 'LONG_PTR', 'PointerCount', 'Reference count', 'Reference အရေအတွက်'],
  ['0x008', 'LONG_PTR', 'HandleCount', 'Open handle count', 'Handle အရေအတွက်'],
  ['0x010', 'EX_PUSH_LOCK', 'Lock', 'Header lock', 'Header lock'],
  ['0x018', 'UCHAR', 'TypeIndex', 'Object type index (encoded)', 'Object type နံပါတ်'],
  ['0x019', 'UCHAR', 'TraceFlags', 'Trace flags', 'Trace flag'],
  ['0x01a', 'UCHAR', 'InfoMask', 'Optional info present', 'အပိုအချက်အလက်'],
  ['0x01b', 'UCHAR', 'Flags', 'Header flags', 'Header flag'],
  ['0x020', 'PVOID', 'ObjectCreateInfo', 'Create info / quota charged', 'Create info'],
  ['0x028', 'PSECURITY_DESCRIPTOR', 'SecurityDescriptor', 'Security descriptor', 'Security descriptor'],
  ['0x030', 'QUAD', 'Body', 'Object body starts here', 'Object အစ'],
]);
const handleTable = F([
  ['0x000', 'ULONG_PTR', 'TableCode', 'Table pointer + level in low bits', 'Table pointer'],
  ['0x008', '_EPROCESS*', 'QuotaProcess', 'Owning process (quota)', 'ပိုင်တဲ့ process'],
  ['0x010', 'HANDLE', 'UniqueProcessId', 'Owner PID', 'ပိုင်ရှင် PID'],
  ['0x018', 'EX_PUSH_LOCK[?]', 'HandleLock', 'Table locks (array)', 'Table lock များ'],
]);

// --- I/O (WDK-documented layouts) -----------------------------------------
const driver64 = F([
  ['0x000', 'SHORT', 'Type', 'IO_TYPE_DRIVER (4)', 'Type နံပါတ်'],
  ['0x002', 'SHORT', 'Size', 'sizeof(DRIVER_OBJECT) = 0x150', 'အရွယ်အစား'],
  ['0x008', '_DEVICE_OBJECT*', 'DeviceObject', 'First device', 'ပထမ device'],
  ['0x010', 'ULONG', 'Flags', 'Driver flags', 'Driver flag'],
  ['0x018', 'PVOID', 'DriverStart', 'Image base', 'Image base'],
  ['0x020', 'ULONG', 'DriverSize', 'Image size', 'Image အရွယ်'],
  ['0x028', 'PVOID', 'DriverSection', 'Section / LDR entry', 'Section'],
  ['0x030', '_DRIVER_EXTENSION*', 'DriverExtension', 'Driver extension', 'Extension'],
  ['0x038', 'UNICODE_STRING', 'DriverName', '\\Driver\\Name', 'Driver နာမည်'],
  ['0x048', 'UNICODE_STRING*', 'HardwareDatabase', 'Hardware registry path', 'Hardware path'],
  ['0x050', '_FAST_IO_DISPATCH*', 'FastIoDispatch', 'Fast I/O table', 'Fast I/O table'],
  ['0x058', 'PDRIVER_INITIALIZE', 'DriverInit', 'DriverEntry', 'DriverEntry'],
  ['0x060', 'PDRIVER_STARTIO', 'DriverStartIo', 'StartIo routine', 'StartIo'],
  ['0x068', 'PDRIVER_UNLOAD', 'DriverUnload', 'Unload routine', 'Unload'],
  ['0x070', 'PDRIVER_DISPATCH[28]', 'MajorFunction', 'IRP dispatch table (IRP_MJ_*)', 'IRP dispatch table'],
]);
const driver32 = F([
  ['0x000', 'SHORT', 'Type', 'IO_TYPE_DRIVER (4)', 'Type နံပါတ်'],
  ['0x002', 'SHORT', 'Size', 'sizeof(DRIVER_OBJECT)', 'အရွယ်အစား'],
  ['0x004', '_DEVICE_OBJECT*', 'DeviceObject', 'First device', 'ပထမ device'],
  ['0x008', 'ULONG', 'Flags', 'Driver flags', 'Driver flag'],
  ['0x00c', 'PVOID', 'DriverStart', 'Image base', 'Image base'],
  ['0x010', 'ULONG', 'DriverSize', 'Image size', 'Image အရွယ်'],
  ['0x014', 'PVOID', 'DriverSection', 'Section / LDR entry', 'Section'],
  ['0x018', '_DRIVER_EXTENSION*', 'DriverExtension', 'Driver extension', 'Extension'],
  ['0x01c', 'UNICODE_STRING', 'DriverName', '\\Driver\\Name', 'Driver နာမည်'],
  ['0x024', 'UNICODE_STRING*', 'HardwareDatabase', 'Hardware registry path', 'Hardware path'],
  ['0x028', '_FAST_IO_DISPATCH*', 'FastIoDispatch', 'Fast I/O table', 'Fast I/O table'],
  ['0x02c', 'PDRIVER_INITIALIZE', 'DriverInit', 'DriverEntry', 'DriverEntry'],
  ['0x030', 'PDRIVER_STARTIO', 'DriverStartIo', 'StartIo routine', 'StartIo'],
  ['0x034', 'PDRIVER_UNLOAD', 'DriverUnload', 'Unload routine', 'Unload'],
  ['0x038', 'PDRIVER_DISPATCH[28]', 'MajorFunction', 'IRP dispatch table (IRP_MJ_*)', 'IRP dispatch table'],
]);
const device64 = F([
  ['0x000', 'SHORT', 'Type', 'IO_TYPE_DEVICE (3)', 'Type နံပါတ်'],
  ['0x002', 'SHORT', 'Size', 'sizeof(DEVICE_OBJECT)', 'အရွယ်အစား'],
  ['0x004', 'LONG', 'ReferenceCount', 'Reference count', 'Reference အရေအတွက်'],
  ['0x008', '_DRIVER_OBJECT*', 'DriverObject', 'Owning driver', 'ပိုင်တဲ့ driver'],
  ['0x010', '_DEVICE_OBJECT*', 'NextDevice', 'Next device of same driver', 'နောက် device'],
  ['0x018', '_DEVICE_OBJECT*', 'AttachedDevice', 'Device attached above', 'အပေါ်ထပ် device'],
  ['0x020', '_IRP*', 'CurrentIrp', 'Current IRP (StartIo)', 'လက်ရှိ IRP'],
  ['0x028', 'PIO_TIMER', 'Timer', 'Device timer', 'Timer'],
  ['0x030', 'ULONG', 'Flags', 'DO_* flags', 'DO flag များ'],
  ['0x034', 'ULONG', 'Characteristics', 'FILE_DEVICE_* characteristics', 'Device အမျိုးအစား flag'],
  ['0x038', 'PVPB', 'Vpb', 'Volume parameter block', 'Volume block'],
  ['0x040', 'PVOID', 'DeviceExtension', 'Driver-private extension', 'Driver ကိုယ်ပိုင်နေရာ'],
  ['0x048', 'DEVICE_TYPE', 'DeviceType', 'FILE_DEVICE_* type', 'Device type'],
  ['0x04c', 'CCHAR', 'StackSize', 'IRP stack locations needed', 'IRP stack အရေအတွက်'],
]);
const device32 = F([
  ['0x000', 'SHORT', 'Type', 'IO_TYPE_DEVICE (3)', 'Type နံပါတ်'],
  ['0x002', 'SHORT', 'Size', 'sizeof(DEVICE_OBJECT)', 'အရွယ်အစား'],
  ['0x004', 'LONG', 'ReferenceCount', 'Reference count', 'Reference အရေအတွက်'],
  ['0x008', '_DRIVER_OBJECT*', 'DriverObject', 'Owning driver', 'ပိုင်တဲ့ driver'],
  ['0x00c', '_DEVICE_OBJECT*', 'NextDevice', 'Next device of same driver', 'နောက် device'],
  ['0x010', '_DEVICE_OBJECT*', 'AttachedDevice', 'Device attached above', 'အပေါ်ထပ် device'],
  ['0x014', '_IRP*', 'CurrentIrp', 'Current IRP (StartIo)', 'လက်ရှိ IRP'],
  ['0x018', 'PIO_TIMER', 'Timer', 'Device timer', 'Timer'],
  ['0x01c', 'ULONG', 'Flags', 'DO_* flags', 'DO flag များ'],
  ['0x020', 'ULONG', 'Characteristics', 'FILE_DEVICE_* characteristics', 'Device အမျိုးအစား flag'],
  ['0x024', 'PVPB', 'Vpb', 'Volume parameter block', 'Volume block'],
  ['0x028', 'PVOID', 'DeviceExtension', 'Driver-private extension', 'Driver ကိုယ်ပိုင်နေရာ'],
  ['0x02c', 'DEVICE_TYPE', 'DeviceType', 'FILE_DEVICE_* type', 'Device type'],
  ['0x030', 'CCHAR', 'StackSize', 'IRP stack locations needed', 'IRP stack အရေအတွက်'],
]);
const irp64 = F([
  ['0x000', 'SHORT', 'Type', 'IO_TYPE_IRP (6)', 'Type နံပါတ်'],
  ['0x002', 'USHORT', 'Size', 'IRP size', 'အရွယ်အစား'],
  ['0x008', '_MDL*', 'MdlAddress', 'MDL for direct I/O', 'Direct I/O MDL'],
  ['0x010', 'ULONG', 'Flags', 'IRP_* flags', 'IRP flag များ'],
  ['0x018', 'PVOID', 'AssociatedIrp.SystemBuffer', 'Buffered I/O buffer', 'Buffered I/O buffer'],
  ['0x020', 'LIST_ENTRY', 'ThreadListEntry', 'Thread IRP list', 'Thread IRP list'],
  ['0x030', 'IO_STATUS_BLOCK', 'IoStatus', 'Status + Information', 'Status / Information'],
  ['0x040', 'KPROCESSOR_MODE', 'RequestorMode', 'KernelMode / UserMode', 'တောင်းတဲ့ဘက်'],
  ['0x041', 'BOOLEAN', 'PendingReturned', 'Pending returned?', 'Pending ပြန်လား'],
  ['0x042', 'CHAR', 'StackCount', 'Stack locations', 'Stack အရေအတွက်'],
  ['0x043', 'CHAR', 'CurrentLocation', 'Current stack location', 'လက်ရှိ stack'],
  ['0x044', 'BOOLEAN', 'Cancel', 'Cancel requested', 'Cancel တောင်းထား'],
  ['0x048', 'IO_STATUS_BLOCK*', 'UserIosb', 'User status block', 'User status block'],
  ['0x050', 'KEVENT*', 'UserEvent', 'User event', 'User event'],
  ['0x068', 'PDRIVER_CANCEL', 'CancelRoutine', 'Cancel routine', 'Cancel routine'],
  ['0x070', 'PVOID', 'UserBuffer', 'User buffer (METHOD_NEITHER)', 'User buffer'],
  ['0x078', 'union', 'Tail', 'Tail: thread, stack location…', 'Tail အပိုင်း'],
]);
const irp32 = F([
  ['0x000', 'SHORT', 'Type', 'IO_TYPE_IRP (6)', 'Type နံပါတ်'],
  ['0x002', 'USHORT', 'Size', 'IRP size', 'အရွယ်အစား'],
  ['0x004', '_MDL*', 'MdlAddress', 'MDL for direct I/O', 'Direct I/O MDL'],
  ['0x008', 'ULONG', 'Flags', 'IRP_* flags', 'IRP flag များ'],
  ['0x00c', 'PVOID', 'AssociatedIrp.SystemBuffer', 'Buffered I/O buffer', 'Buffered I/O buffer'],
  ['0x010', 'LIST_ENTRY', 'ThreadListEntry', 'Thread IRP list', 'Thread IRP list'],
  ['0x018', 'IO_STATUS_BLOCK', 'IoStatus', 'Status + Information', 'Status / Information'],
  ['0x020', 'KPROCESSOR_MODE', 'RequestorMode', 'KernelMode / UserMode', 'တောင်းတဲ့ဘက်'],
  ['0x021', 'BOOLEAN', 'PendingReturned', 'Pending returned?', 'Pending ပြန်လား'],
  ['0x022', 'CHAR', 'StackCount', 'Stack locations', 'Stack အရေအတွက်'],
  ['0x023', 'CHAR', 'CurrentLocation', 'Current stack location', 'လက်ရှိ stack'],
  ['0x024', 'BOOLEAN', 'Cancel', 'Cancel requested', 'Cancel တောင်းထား'],
  ['0x028', 'IO_STATUS_BLOCK*', 'UserIosb', 'User status block', 'User status block'],
  ['0x02c', 'KEVENT*', 'UserEvent', 'User event', 'User event'],
  ['0x038', 'PDRIVER_CANCEL', 'CancelRoutine', 'Cancel routine', 'Cancel routine'],
  ['0x03c', 'PVOID', 'UserBuffer', 'User buffer (METHOD_NEITHER)', 'User buffer'],
  ['0x040', 'union', 'Tail', 'Tail: thread, stack location…', 'Tail အပိုင်း'],
]);
const mdl64 = F([
  ['0x000', '_MDL*', 'Next', 'Next MDL in chain', 'နောက် MDL'],
  ['0x008', 'SHORT', 'Size', 'MDL size incl. PFN array', 'အရွယ်အစား'],
  ['0x00a', 'SHORT', 'MdlFlags', 'MDL_* flags', 'MDL flag များ'],
  ['0x010', '_EPROCESS*', 'Process', 'Owning process', 'ပိုင်တဲ့ process'],
  ['0x018', 'PVOID', 'MappedSystemVa', 'System-space mapping', 'System mapping'],
  ['0x020', 'PVOID', 'StartVa', 'Page-aligned start VA', 'စတဲ့ VA'],
  ['0x028', 'ULONG', 'ByteCount', 'Buffer length', 'Buffer အရှည်'],
  ['0x02c', 'ULONG', 'ByteOffset', 'Offset in first page', 'Page ထဲ offset'],
  ['0x030', 'PFN_NUMBER[]', '(PFN array)', 'Physical page numbers follow', 'Physical page နံပါတ်များ'],
]);
const mdl32 = F([
  ['0x000', '_MDL*', 'Next', 'Next MDL in chain', 'နောက် MDL'],
  ['0x004', 'SHORT', 'Size', 'MDL size incl. PFN array', 'အရွယ်အစား'],
  ['0x006', 'SHORT', 'MdlFlags', 'MDL_* flags', 'MDL flag များ'],
  ['0x008', '_EPROCESS*', 'Process', 'Owning process', 'ပိုင်တဲ့ process'],
  ['0x00c', 'PVOID', 'MappedSystemVa', 'System-space mapping', 'System mapping'],
  ['0x010', 'PVOID', 'StartVa', 'Page-aligned start VA', 'စတဲ့ VA'],
  ['0x014', 'ULONG', 'ByteCount', 'Buffer length', 'Buffer အရှည်'],
  ['0x018', 'ULONG', 'ByteOffset', 'Offset in first page', 'Page ထဲ offset'],
  ['0x01c', 'PFN_NUMBER[]', '(PFN array)', 'Physical page numbers follow', 'Physical page နံပါတ်များ'],
]);
const ioStack64 = F([
  ['0x000', 'UCHAR', 'MajorFunction', 'IRP_MJ_* code', 'IRP_MJ code'],
  ['0x001', 'UCHAR', 'MinorFunction', 'IRP_MN_* code', 'IRP_MN code'],
  ['0x002', 'UCHAR', 'Flags', 'Stack flags (SL_*)', 'SL flag များ'],
  ['0x003', 'UCHAR', 'Control', 'Completion control', 'Completion control'],
  ['0x008', 'union', 'Parameters', 'Per-major parameters (0x20 bytes)', 'Parameter များ'],
  ['0x028', '_DEVICE_OBJECT*', 'DeviceObject', 'Target device', 'Target device'],
  ['0x030', '_FILE_OBJECT*', 'FileObject', 'Open file object', 'File object'],
  ['0x038', 'PIO_COMPLETION_ROUTINE', 'CompletionRoutine', 'Completion routine', 'Completion routine'],
  ['0x040', 'PVOID', 'Context', 'Completion context', 'Context'],
]);
const fileObject64 = F([
  ['0x000', 'SHORT', 'Type', 'IO_TYPE_FILE (5)', 'Type နံပါတ်'],
  ['0x002', 'SHORT', 'Size', 'sizeof(FILE_OBJECT)', 'အရွယ်အစား'],
  ['0x008', '_DEVICE_OBJECT*', 'DeviceObject', 'Device opened', 'ဖွင့်တဲ့ device'],
  ['0x010', 'PVPB', 'Vpb', 'Volume parameter block', 'Volume block'],
  ['0x018', 'PVOID', 'FsContext', 'FS/driver context', 'FS context'],
  ['0x020', 'PVOID', 'FsContext2', 'Second context', 'Context ၂'],
  ['0x028', '_SECTION_OBJECT_POINTERS*', 'SectionObjectPointer', 'Section pointers', 'Section pointer'],
  ['0x038', 'NTSTATUS', 'FinalStatus', 'Final status', 'နောက်ဆုံး status'],
  ['0x040', '_FILE_OBJECT*', 'RelatedFileObject', 'Related file object', 'ဆက်စပ် file'],
  ['0x050', 'ULONG', 'Flags', 'FO_* flags', 'FO flag များ'],
  ['0x058', 'UNICODE_STRING', 'FileName', 'File name', 'File နာမည်'],
  ['0x068', 'LARGE_INTEGER', 'CurrentByteOffset', 'Current offset', 'လက်ရှိ offset'],
]);

// --- Per-CPU --------------------------------------------------------------
const kpcr = F([
  ['0x000', '_NT_TIB / _KGDTENTRY64*', 'NtTib / GdtBase', 'GDT base (gs:[0] = KPCR)', 'GDT base'],
  ['0x008', '_KTSS64*', 'TssBase', 'TSS base', 'TSS base'],
  ['0x010', 'ULONG_PTR', 'UserRsp', 'Saved user RSP', 'User RSP'],
  ['0x018', '_KPCR*', 'Self', 'Pointer to this KPCR', 'KPCR ကိုယ်တိုင်'],
  ['0x020', '_KPRCB*', 'CurrentPrcb', 'Points to Prcb below', 'Prcb ကို ညွှန်'],
  ['0x050', 'UCHAR', 'Irql', 'Current IRQL (legacy field)', 'လက်ရှိ IRQL'],
  ['0x180', '_KPRCB', 'Prcb', 'Embedded PRCB', 'PRCB'],
  ['0x188', '_KTHREAD*', 'Prcb.CurrentThread', 'gs:[0x188] = current thread', 'လက်ရှိ thread'],
]);
const kprcb = F([
  ['0x000', 'ULONG', 'MxCsr', 'MXCSR value', 'MXCSR'],
  ['0x004', 'UCHAR', 'LegacyNumber', 'Legacy processor number', 'Processor နံပါတ် အဟောင်း'],
  ['0x008', '_KTHREAD*', 'CurrentThread', 'Running thread', 'ပြေးနေတဲ့ thread'],
  ['0x010', '_KTHREAD*', 'NextThread', 'Next thread to run', 'နောက် thread'],
  ['0x018', '_KTHREAD*', 'IdleThread', 'Idle thread', 'Idle thread'],
  ['0x024', 'ULONG', 'Number', 'Processor index', 'Processor index'],
]);

// --- Modules --------------------------------------------------------------
const systemModule = F([
  ['0x000', 'HANDLE', 'Section', 'Section handle', 'Section handle'],
  ['0x008', 'PVOID', 'MappedBase', 'Mapped base', 'Mapped base'],
  ['0x010', 'PVOID', 'ImageBase', 'Image base (kernel VA)', 'Image base'],
  ['0x018', 'ULONG', 'ImageSize', 'Image size', 'Image အရွယ်'],
  ['0x01c', 'ULONG', 'Flags', 'Module flags', 'Flag များ'],
  ['0x020', 'USHORT', 'LoadOrderIndex', 'Load order', 'Load အစဉ်'],
  ['0x022', 'USHORT', 'InitOrderIndex', 'Init order', 'Init အစဉ်'],
  ['0x024', 'USHORT', 'LoadCount', 'Load count', 'Load အရေအတွက်'],
  ['0x026', 'USHORT', 'OffsetToFileName', 'Name offset in FullPathName', 'နာမည် offset'],
  ['0x028', 'CHAR[256]', 'FullPathName', 'Full path, e.g. \\SystemRoot\\…\\ntoskrnl.exe', 'Path အပြည့်'],
]);

const both = (f: OffField[]) => ({
  'x64:win10-22h2': f, 'x64:win11-23h2': f, 'x64:win11-24h2': f,
});
const bothArch = (f64: OffField[], f32: OffField[]) => ({
  ...both(f64), 'x86:win10-22h2': f32,
});

export const offStructs: OffStruct[] = [
  { slug: 'eprocess', name: '_EPROCESS', group: 'Process / Thread',
    en: 'Kernel process object. 24H2 shrank it — offsets moved.', my: 'Kernel process object။ 24H2 မှာ offset ပြောင်းတယ်။',
    variants: { 'x64:win10-22h2': eprocessOld, 'x64:win11-23h2': eprocessOld, 'x64:win11-24h2': eprocess24 } },
  { slug: 'ethread', name: '_ETHREAD', group: 'Process / Thread',
    en: 'Kernel thread object (KTHREAD + executive part).', my: 'Kernel thread object။',
    variants: { 'x64:win10-22h2': ethread('0x478', '0x4d0'), 'x64:win11-23h2': ethread('0x4c8', '0x520'), 'x64:win11-24h2': ethread('0x508', '0x560') } },
  { slug: 'kthread', name: '_KTHREAD', group: 'Process / Thread',
    en: 'Scheduler thread block, embedded in ETHREAD.', my: 'Scheduler thread block။',
    variants: both(kthread) },
  { slug: 'kprocess', name: '_KPROCESS', group: 'Process / Thread',
    en: 'Scheduler process block, embedded in EPROCESS.', my: 'Scheduler process block။',
    variants: both(kprocess) },
  { slug: 'peb', name: '_PEB', group: 'User mode',
    en: 'Process Environment Block (user mode). gs:[0x60] / fs:[0x30].', my: 'Process Environment Block။',
    variants: bothArch(peb64, peb32) },
  { slug: 'teb', name: '_TEB', group: 'User mode',
    en: 'Thread Environment Block (user mode). gs:[0] / fs:[0].', my: 'Thread Environment Block။',
    variants: bothArch(teb64, teb32) },
  { slug: 'object-header', name: '_OBJECT_HEADER', group: 'Object manager',
    en: 'Header before every kernel object body (body - 0x30).', my: 'Kernel object တိုင်းရှေ့က header။',
    variants: both(objectHeader) },
  { slug: 'handle-table', name: '_HANDLE_TABLE', group: 'Object manager',
    en: 'Per-process handle table (EPROCESS.ObjectTable).', my: 'Process တစ်ခုချင်းရဲ့ handle table။',
    variants: both(handleTable) },
  { slug: 'driver-object', name: '_DRIVER_OBJECT', group: 'I/O',
    en: 'Loaded driver. MajorFunction = dispatch table.', my: 'Load ထားတဲ့ driver။',
    variants: bothArch(driver64, driver32) },
  { slug: 'device-object', name: '_DEVICE_OBJECT', group: 'I/O',
    en: 'Device created by a driver (IoCreateDevice).', my: 'Driver ဖန်တီးတဲ့ device။',
    variants: bothArch(device64, device32) },
  { slug: 'irp', name: '_IRP', group: 'I/O',
    en: 'I/O request packet.', my: 'I/O request packet။',
    variants: bothArch(irp64, irp32) },
  { slug: 'io-stack-location', name: '_IO_STACK_LOCATION', group: 'I/O',
    en: 'One driver layer inside an IRP.', my: 'IRP ထဲက driver အလွှာတစ်ခု။',
    variants: both(ioStack64) },
  { slug: 'file-object', name: '_FILE_OBJECT', group: 'I/O',
    en: 'Open file / device handle target.', my: 'ဖွင့်ထားတဲ့ file object။',
    variants: both(fileObject64) },
  { slug: 'mdl', name: '_MDL', group: 'Memory',
    en: 'Memory descriptor list — locked pages.', my: 'Lock ထားတဲ့ page စာရင်း။',
    variants: bothArch(mdl64, mdl32) },
  { slug: 'kpcr', name: '_KPCR', group: 'Per-CPU',
    en: 'Per-processor control region. Kernel gs:[0].', my: 'CPU တစ်ခုချင်းရဲ့ control region။',
    variants: both(kpcr) },
  { slug: 'kprcb', name: '_KPRCB', group: 'Per-CPU',
    en: 'Per-processor control block, inside KPCR+0x180.', my: 'CPU control block။',
    variants: both(kprcb) },
  { slug: 'system-module', name: '_RTL_PROCESS_MODULE_INFORMATION', group: 'Modules',
    en: 'One loaded kernel module (NtQuerySystemInformation).', my: 'Load ထားတဲ့ kernel module တစ်ခု။',
    variants: both(systemModule) },
];
