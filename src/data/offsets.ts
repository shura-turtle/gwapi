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

// Every feature release. `layout` = nearest verified offset layout;
// older builds share it approximately — exact offsets can differ, verify with dt.
export interface OffBuild { id:string; os:string; version:string; codename:string; build:string; date:string; layout:string }
const B=(os:string,version:string,codename:string,build:string,date:string,layout:string):OffBuild=>({id:(os==='Windows 10'?'win10-':'win11-')+version.toLowerCase(),os,version,codename,build,date,layout});
export const offBuilds: OffBuild[] = [
  B('Windows 10','1507','Threshold','10.0.10240','2015-07-29','win10-22h2'),
  B('Windows 10','1511','Threshold 2','10.0.10586','2015-11-10','win10-22h2'),
  B('Windows 10','1607','Redstone','10.0.14393','2016-08-02','win10-22h2'),
  B('Windows 10','1703','Redstone 2','10.0.15063','2017-04-05','win10-22h2'),
  B('Windows 10','1709','Redstone 3','10.0.16299','2017-10-17','win10-22h2'),
  B('Windows 10','1803','Redstone 4','10.0.17134','2018-04-30','win10-22h2'),
  B('Windows 10','1809','Redstone 5','10.0.17763','2018-11-13','win10-22h2'),
  B('Windows 10','1903','19H1','10.0.18362','2019-05-21','win10-22h2'),
  B('Windows 10','1909','19H2','10.0.18363','2019-11-12','win10-22h2'),
  B('Windows 10','2004','Vibranium','10.0.19041','2020-05-27','win10-22h2'),
  B('Windows 10','20H2','Vibranium R2','10.0.19042','2020-10-20','win10-22h2'),
  B('Windows 10','21H1','Vibranium R3','10.0.19043','2021-05-18','win10-22h2'),
  B('Windows 10','21H2','Vibranium R4','10.0.19044','2021-11-16','win10-22h2'),
  B('Windows 10','22H2','Vibranium R5','10.0.19045','2022-10-18','win10-22h2'),
  B('Windows 11','21H2','Sun Valley','10.0.22000','2021-10-05','win10-22h2'),
  B('Windows 11','22H2','Sun Valley 2','10.0.22621','2022-09-20','win11-23h2'),
  B('Windows 11','23H2','Sun Valley 3','10.0.22631','2023-10-31','win11-23h2'),
  B('Windows 11','24H2','Hudson Valley','10.0.26100','2024-10-01','win11-24h2'),
  B('Windows 11','25H2','Germanium','10.0.26200','2025-09-30','win11-24h2'),
  B('Windows 11','26H1','Bromine','10.0.28000','2026-02-10','win11-24h2'),
  B('Windows 11','26H2','Germanium','10.0.26300','2026-09-29','win11-24h2'),
];
export const offVersions = offBuilds;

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
  ['0x038', 'PVOID', 'FastPebLock', 'PEB lock', 'PEB lock'],
  ['0x048', 'PVOID', 'IFEOKey', 'Image File Execution Options key', 'IFEO key'],
  ['0x058', 'PVOID', 'KernelCallbackTable', 'User32 callback table', 'Callback table'],
  ['0x068', 'PVOID', 'ApiSetMap', 'API set schema map', 'API set map'],
  ['0x078', 'PVOID', 'TlsBitmap', 'TLS slot bitmap', 'TLS bitmap'],
  ['0x0b8', 'ULONG', 'NumberOfProcessors', 'CPU count', 'CPU အရေအတွက်'],
  ['0x0bc', 'ULONG', 'NtGlobalFlag', 'Debug heap flags', 'Debug flag များ'],
  ['0x0e8', 'ULONG', 'NumberOfHeaps', 'Heap count', 'Heap အရေအတွက်'],
  ['0x0f0', 'PVOID*', 'ProcessHeaps', 'Heap list', 'Heap စာရင်း'],
  ['0x110', 'PVOID', 'LoaderLock', 'Loader lock (LdrpLoadComplete)', 'Loader lock'],
  ['0x118', 'ULONG', 'OSMajorVersion', 'OS major version', 'OS major'],
  ['0x11c', 'ULONG', 'OSMinorVersion', 'OS minor version', 'OS minor'],
  ['0x120', 'USHORT', 'OSBuildNumber', 'OS build number', 'OS build'],
  ['0x128', 'ULONG', 'ImageSubsystem', 'Subsystem (2=GUI, 3=CUI)', 'Subsystem'],
  ['0x1f8', 'ULONG', 'SessionId', 'Session id', 'Session id'],
  ['0x220', 'UNICODE_STRING', 'CSDVersion', 'Service pack string', 'Service pack'],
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
  ['0x068', 'ULONG', 'LastErrorValue', 'GetLastError value', 'LastError တန်ဖိုး'],
  ['0x06c', 'ULONG', 'CountOfOwnedCriticalSections', 'Owned critical sections', 'Critical section အရေအတွက်'],
  ['0x078', 'PVOID', 'Win32ThreadInfo', 'Win32 thread info', 'Win32 thread info'],
  ['0x0b8', 'ULONG', 'CurrentLocale', 'Thread locale', 'Locale'],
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

// --- Expansion batch (core fields; undocumented ones: verify with dt) ---
const extraStructs: OffStruct[] = [
  { slug:"kuser-shared-data", name:"_KUSER_SHARED_DATA", group:"User mode", en:"Fixed VA 0x7FFE0000, read-only shared page.", my:"0x7FFE0000 shared page။", variants: both(F([["0x000","ULONG","TickCountLowDeprecated","Tick count low (deprecated)","Tick count"],["0x004","ULONG","TickCountMultiplier","Tick multiplier","Multiplier"],["0x008","KSYSTEM_TIME","InterruptTime","Interrupt time","Interrupt time"],["0x014","KSYSTEM_TIME","SystemTime","System time","System time"],["0x020","KSYSTEM_TIME","TimeZoneBias","Time zone bias","Time zone bias"],["0x02c","USHORT","ImageNumberLow","Image number low","Image number"],["0x030","WCHAR[260]","NtSystemRoot","System root path","System root path"],["0x238","ULONG","MaxStackTraceDepth","Max stack trace depth","Stack depth"],["0x320","NT_PRODUCT_TYPE","NtProductType","Product type","Product type"]])) },
  { slug:"ldr-data-table-entry", name:"_LDR_DATA_TABLE_ENTRY", group:"User mode", en:"One loaded DLL in PEB loader lists.", my:"Load ထားတဲ့ DLL တစ်ခု။", variants: both(F([["0x000","LIST_ENTRY","InLoadOrderLinks","Load-order list","Load အစဉ် list"],["0x010","LIST_ENTRY","InMemoryOrderLinks","Memory-order list","Memory အစဉ် list"],["0x020","LIST_ENTRY","InInitializationOrderLinks","Init-order list","Init အစဉ် list"],["0x030","PVOID","DllBase","DLL base","DLL base"],["0x038","PVOID","EntryPoint","Entry point","Entry point"],["0x040","ULONG","SizeOfImage","Image size","Image အရွယ်"],["0x048","UNICODE_STRING","FullDllName","Full path","Path အပြည့်"],["0x058","UNICODE_STRING","BaseDllName","DLL name","DLL နာမည်"],["0x068","ULONG","Flags","LDR flags","Flag များ"],["0x080","ULONG","TimeDateStamp","PE timestamp","PE timestamp"]])) },
  { slug:"peb-ldr-data", name:"_PEB_LDR_DATA", group:"User mode", en:"Loader lists inside PEB.", my:"PEB ထဲက loader list။", variants: both(F([["0x000","ULONG","Length","Struct length","အရှည်"],["0x004","BOOLEAN","Initialized","Initialized?","Initialized လား"],["0x008","HANDLE","SsHandle","Session handle","Session handle"],["0x010","LIST_ENTRY","InLoadOrderModuleList","Load-order modules","Load အစဉ်"],["0x020","LIST_ENTRY","InMemoryOrderModuleList","Memory-order modules","Memory အစဉ်"],["0x030","LIST_ENTRY","InInitializationOrderModuleList","Init-order modules","Init အစဉ်"],["0x040","PVOID","EntryInProgress","Entry in progress","Entry in progress"]])) },
  { slug:"rtl-user-process-parameters", name:"_RTL_USER_PROCESS_PARAMETERS", group:"User mode", en:"Cmdline, paths, environment, std handles.", my:"Command line / path / environment။", variants: both(F([["0x000","ULONG","MaximumLength","Max length","Max အရှည်"],["0x004","ULONG","Length","Length","အရှည်"],["0x008","ULONG","Flags","Flags","Flag များ"],["0x010","HANDLE","ConsoleHandle","Console handle","Console handle"],["0x020","HANDLE","StandardInput","stdin","stdin"],["0x028","HANDLE","StandardOutput","stdout","stdout"],["0x030","HANDLE","StandardError","stderr","stderr"],["0x038","CURDIR","CurrentDirectory","Current directory","လက်ရှိ directory"],["0x048","UNICODE_STRING","DllPath","DLL search path","DLL path"],["0x058","UNICODE_STRING","ImagePathName","Exe path","Exe path"],["0x068","UNICODE_STRING","CommandLine","Command line","Command line"],["0x078","PVOID","Environment","Environment block","Environment"]])) },
  { slug:"client-id", name:"_CLIENT_ID", group:"Process / Thread", en:"PID + TID pair.", my:"PID + TID။", variants: both(F([["0x000","HANDLE","UniqueProcess","PID","PID"],["0x008","HANDLE","UniqueThread","TID","TID"]])) },
  { slug:"object-type", name:"_OBJECT_TYPE", group:"Object manager", en:"Object type descriptor. Verify with dt.", my:"Object type။ dt နဲ့ စစ်။", variants: both(F([["0x000","LIST_ENTRY","TypeList","Type list","Type list"],["0x010","UNICODE_STRING","Name","Type name e.g. Process","Type နာမည်"],["0x020","PVOID","DefaultObject","Default object","Default object"],["0x028","ULONG","Index","Type index","Type index"],["0x02c","ULONG","TotalNumberOfObjects","Object count","Object အရေအတွက်"],["0x030","ULONG","TotalNumberOfHandles","Handle count","Handle အရေအတွက်"]])) },
  { slug:"object-directory", name:"_OBJECT_DIRECTORY", group:"Object manager", en:"Object namespace directory (hash buckets).", my:"Object namespace directory။", variants: both(F([["0x000","_OBJECT_DIRECTORY_ENTRY*[37]","HashBuckets","37 hash buckets","Hash bucket ၃၇ ခု"],["0x128","EX_PUSH_LOCK","Lock","Directory lock","Lock"],["0x130","PVOID","DeviceMap","Device map","Device map"],["0x138","ULONG","SessionId","Session id","Session id"]])) },
  { slug:"mmvad", name:"_MMVAD", group:"Memory", en:"Virtual address descriptor (VAD tree node). Verify with dt.", my:"VAD tree node။ dt နဲ့ စစ်။", variants: both(F([["0x000","RTL_BALANCED_NODE","Core.VadNode","AVL node","AVL node"],["0x018","ULONG","Core.StartingVpn","Start VPN low","စတဲ့ VPN"],["0x01c","ULONG","Core.EndingVpn","End VPN low","ဆုံးတဲ့ VPN"],["0x020","UCHAR","Core.StartingVpnHigh","Start VPN high byte","VPN high"],["0x021","UCHAR","Core.EndingVpnHigh","End VPN high byte","VPN high"],["0x028","ULONG","Core.u.LongFlags","Protection / type flags","Flag များ"]])) },
  { slug:"control-area", name:"_CONTROL_AREA", group:"Memory", en:"Section control area. Verify with dt.", my:"Section control area။ dt နဲ့ စစ်။", variants: both(F([["0x000","_SEGMENT*","Segment","Segment","Segment"],["0x008","LIST_ENTRY","ListHead","Control area list","List"],["0x018","ULONG_PTR","NumberOfSectionReferences","Section refs","Section ref"],["0x020","ULONG_PTR","NumberOfPfnReferences","PFN refs","PFN ref"],["0x028","ULONG_PTR","NumberOfMappedViews","Mapped views","Mapped view"],["0x040","ULONG","u.LongFlags","Flags","Flag များ"],["0x048","EX_FAST_REF","FilePointer","Backing file object","File object"]])) },
  { slug:"section-object-pointers", name:"_SECTION_OBJECT_POINTERS", group:"Memory", en:"Cache / section pointers in FILE_OBJECT.", my:"FILE_OBJECT ထဲက section pointer။", variants: both(F([["0x000","PVOID","DataSectionObject","Data section","Data section"],["0x008","PVOID","SharedCacheMap","Shared cache map","Cache map"],["0x010","PVOID","ImageSectionObject","Image section","Image section"]])) },
  { slug:"io-status-block", name:"_IO_STATUS_BLOCK", group:"I/O", en:"Status + Information returned by I/O.", my:"I/O status / information။", variants: both(F([["0x000","NTSTATUS","Status","Status code","Status code"],["0x008","ULONG_PTR","Information","Bytes / info","Byte အရေအတွက်"]])) },
  { slug:"security-descriptor", name:"_SECURITY_DESCRIPTOR", group:"Security", en:"Owner/group/DACL/SACL pointers (absolute form).", my:"Owner / DACL / SACL။", variants: both(F([["0x000","UCHAR","Revision","Revision","Revision"],["0x002","USHORT","Control","SE_* control flags","Control flag"],["0x008","PSID","Owner","Owner SID","Owner SID"],["0x010","PSID","Group","Group SID","Group SID"],["0x018","PACL","Sacl","System ACL","SACL"],["0x020","PACL","Dacl","Discretionary ACL","DACL"]])) },
  { slug:"token", name:"_TOKEN", group:"Security", en:"Kernel token object. Verify with dt.", my:"Kernel token။ dt နဲ့ စစ်။", variants: both(F([["0x000","TOKEN_SOURCE","TokenSource","Token source","Source"],["0x010","LUID","TokenId","Token id","Token id"],["0x018","LUID","AuthenticationId","Logon session id","Logon id"],["0x020","LUID","ParentTokenId","Parent token id","Parent id"],["0x028","LARGE_INTEGER","ExpirationTime","Expiration","သက်တမ်း"],["0x030","ERESOURCE*","TokenLock","Token lock","Lock"]])) },
  { slug:"sid", name:"_SID", group:"Security", en:"Security identifier.", my:"Security identifier။", variants: both(F([["0x000","UCHAR","Revision","Revision (1)","Revision"],["0x001","UCHAR","SubAuthorityCount","Sub-authority count","အရေအတွက်"],["0x002","UCHAR[6]","IdentifierAuthority","Authority e.g. 5 = NT","Authority"],["0x008","ULONG[]","SubAuthority","RID values","RID များ"]])) },
  { slug:"acl", name:"_ACL", group:"Security", en:"Access control list header, ACEs follow.", my:"ACL header။", variants: both(F([["0x000","UCHAR","AclRevision","Revision","Revision"],["0x002","USHORT","AclSize","ACL size","အရွယ်"],["0x004","USHORT","AceCount","ACE count","ACE အရေအတွက်"]])) },
  { slug:"kapc", name:"_KAPC", group:"Process / Thread", en:"Asynchronous procedure call.", my:"APC။", variants: both(F([["0x000","UCHAR","Type","Object type","Type"],["0x008","_KTHREAD*","Thread","Target thread","Target thread"],["0x010","LIST_ENTRY","ApcListEntry","APC queue entry","APC queue"],["0x020","PVOID","KernelRoutine","Kernel routine","Kernel routine"],["0x028","PVOID","RundownRoutine","Rundown routine","Rundown routine"],["0x030","PVOID","NormalRoutine","Normal routine (user APC)","Normal routine"],["0x038","PVOID","NormalContext","Normal context","Context"],["0x040","PVOID","SystemArgument1","System arg 1","Arg 1"],["0x048","PVOID","SystemArgument2","System arg 2","Arg 2"],["0x050","CCHAR","ApcStateIndex","APC state index","State index"],["0x051","KPROCESSOR_MODE","ApcMode","Kernel/User mode","Mode"],["0x052","BOOLEAN","Inserted","Queued?","Queue ထဲလား"]])) },
  { slug:"kdpc", name:"_KDPC", group:"Per-CPU", en:"Deferred procedure call.", my:"DPC။", variants: both(F([["0x000","UCHAR","Type","Object type","Type"],["0x001","UCHAR","Importance","Importance","အရေးကြီးမှု"],["0x008","LIST_ENTRY","DpcListEntry","DPC queue entry","DPC queue"],["0x018","PVOID","DeferredRoutine","DPC routine","DPC routine"],["0x020","PVOID","DeferredContext","Context","Context"],["0x028","PVOID","SystemArgument1","System arg 1","Arg 1"],["0x030","PVOID","SystemArgument2","System arg 2","Arg 2"],["0x038","PVOID","DpcData","DPC data / queue","DPC data"]])) },
  { slug:"ktimer", name:"_KTIMER", group:"Synchronization", en:"Kernel timer.", my:"Kernel timer။", variants: both(F([["0x000","DISPATCHER_HEADER","Header","Waitable header","Header"],["0x018","ULARGE_INTEGER","DueTime","Due time","Due time"],["0x020","LIST_ENTRY","TimerListEntry","Timer list","Timer list"],["0x030","_KDPC*","Dpc","DPC on expiry","DPC"],["0x038","ULONG","Processor","Processor","Processor"],["0x03c","ULONG","Period","Period ms (0 = one-shot)","Period"]])) },
  { slug:"eresource", name:"_ERESOURCE", group:"Synchronization", en:"Executive resource (reader/writer lock). Verify with dt.", my:"Reader/writer lock။ dt နဲ့ စစ်။", variants: both(F([["0x000","LIST_ENTRY","SystemResourcesList","Resource list","List"],["0x010","PVOID","OwnerTable","Owner table","Owner table"],["0x018","SHORT","ActiveCount","Active count","Active အရေအတွက်"],["0x020","PVOID","SharedWaiters","Shared waiters","Shared waiter"],["0x028","PVOID","ExclusiveWaiters","Exclusive waiters","Exclusive waiter"]])) },
  { slug:"fast-mutex", name:"_FAST_MUTEX", group:"Synchronization", en:"Fast mutex.", my:"Fast mutex။", variants: both(F([["0x000","LONG","Count","Count (1 = free)","Count"],["0x008","_KTHREAD*","Owner","Owner thread","Owner thread"],["0x010","ULONG","Contention","Contention count","Contention"],["0x018","KEVENT","Event","Wait event","Event"],["0x030","ULONG","OldIrql","Saved IRQL","IRQL အဟောင်း"]])) },
  { slug:"kmutant", name:"_KMUTANT", group:"Synchronization", en:"Kernel mutant (mutex object).", my:"Mutex object။", variants: both(F([["0x000","DISPATCHER_HEADER","Header","Waitable header","Header"],["0x018","LIST_ENTRY","MutantListEntry","Owner mutant list","List"],["0x028","_KTHREAD*","OwnerThread","Owner thread","Owner thread"],["0x030","BOOLEAN","Abandoned","Abandoned?","Abandoned လား"],["0x031","BOOLEAN","ApcDisable","APC disabled count","APC disable"]])) },
  { slug:"kevent", name:"_KEVENT", group:"Synchronization", en:"Kernel event.", my:"Kernel event။", variants: both(F([["0x000","DISPATCHER_HEADER","Header","Type/Signaled/WaitList","Header"],["0x000","UCHAR","Header.Type","Notification / Synchronization","Event အမျိုးအစား"],["0x004","LONG","Header.SignalState","Signaled state","Signaled လား"],["0x008","LIST_ENTRY","Header.WaitListHead","Waiters","Waiter များ"]])) },
  { slug:"ksemaphore", name:"_KSEMAPHORE", group:"Synchronization", en:"Kernel semaphore.", my:"Kernel semaphore။", variants: both(F([["0x000","DISPATCHER_HEADER","Header","Waitable header","Header"],["0x018","LONG","Limit","Max count","Max count"]])) },
  { slug:"pool-header", name:"_POOL_HEADER", group:"Memory", en:"Pool allocation header (before block).", my:"Pool block ရှေ့က header။", variants: both(F([["0x000","USHORT","PreviousSize/PoolIndex","Prev size / pool index","Prev size"],["0x002","USHORT","BlockSize/PoolType","Block size / pool type","Block size"],["0x004","ULONG","PoolTag","Pool tag (4 chars)","Pool tag"],["0x008","PVOID","ProcessBilled","Billed process","Process"]])) },
  { slug:"list-entry", name:"_LIST_ENTRY", group:"Common", en:"Doubly linked list node.", my:"Linked list node။", variants: both(F([["0x000","_LIST_ENTRY*","Flink","Next","နောက်"],["0x008","_LIST_ENTRY*","Blink","Previous","အရင်"]])) },
  { slug:"unicode-string", name:"_UNICODE_STRING", group:"Common", en:"Length-counted wide string, not NUL-terminated.", my:"Wide string။", variants: both(F([["0x000","USHORT","Length","Bytes used","သုံးတဲ့ byte"],["0x002","USHORT","MaximumLength","Buffer bytes","Buffer byte"],["0x008","PWCH","Buffer","String buffer","Buffer"]])) },
  { slug:"object-attributes", name:"_OBJECT_ATTRIBUTES", group:"Common", en:"Name + root + flags for NtCreate* calls.", my:"NtCreate* အတွက် name/flags။", variants: both(F([["0x000","ULONG","Length","sizeof = 0x30","အရွယ်"],["0x008","HANDLE","RootDirectory","Root directory handle","Root handle"],["0x010","UNICODE_STRING*","ObjectName","Object name","နာမည်"],["0x018","ULONG","Attributes","OBJ_* flags","OBJ flag"],["0x020","PVOID","SecurityDescriptor","Security descriptor","Security descriptor"],["0x028","PVOID","SecurityQualityOfService","QoS","QoS"]])) },
  { slug:"context", name:"_CONTEXT", group:"Process / Thread", en:"x64 thread context (registers).", my:"x64 register များ။", variants: both(F([["0x030","DWORD","ContextFlags","CONTEXT_* flags","Flag များ"],["0x034","DWORD","MxCsr","MXCSR","MXCSR"],["0x038","WORD","SegCs","CS","CS"],["0x078","DWORD64","Rax","RAX","RAX"],["0x080","DWORD64","Rcx","RCX","RCX"],["0x088","DWORD64","Rdx","RDX","RDX"],["0x090","DWORD64","Rbx","RBX","RBX"],["0x098","DWORD64","Rsp","RSP","RSP"],["0x0a0","DWORD64","Rbp","RBP","RBP"],["0x0a8","DWORD64","Rsi","RSI","RSI"],["0x0b0","DWORD64","Rdi","RDI","RDI"],["0x0b8","DWORD64","R8","R8","R8"],["0x0f8","DWORD64","Rip","RIP","RIP"],["0x100","DWORD","EFlags","EFLAGS","EFLAGS"]])) },
  { slug:"exception-record", name:"_EXCEPTION_RECORD", group:"Common", en:"Exception code + address + parameters.", my:"Exception အချက်အလက်။", variants: both(F([["0x000","NTSTATUS","ExceptionCode","Exception code","Code"],["0x004","ULONG","ExceptionFlags","Flags","Flag များ"],["0x008","_EXCEPTION_RECORD*","ExceptionRecord","Nested record","Nested record"],["0x010","PVOID","ExceptionAddress","Fault address","Fault address"],["0x018","ULONG","NumberParameters","Parameter count","Parameter အရေအတွက်"],["0x020","ULONG_PTR[15]","ExceptionInformation","Parameters","Parameter များ"]])) },
  { slug:"image-dos-header", name:"_IMAGE_DOS_HEADER", group:"PE", en:"DOS header, e_lfanew points to NT headers.", my:"DOS header။", variants: both(F([["0x000","USHORT","e_magic","MZ (0x5A4D)","MZ"],["0x002","USHORT","e_cblp","Bytes on last page","Last page byte"],["0x003c","LONG","e_lfanew","Offset to PE header","PE header offset"]])) },
  { slug:"image-nt-headers", name:"_IMAGE_NT_HEADERS64", group:"PE", en:"PE signature + file header + optional header.", my:"PE header။", variants: both(F([["0x000","ULONG","Signature","PE\\0\\0","PE signature"],["0x004","IMAGE_FILE_HEADER","FileHeader","Machine, sections, characteristics","File header"],["0x018","IMAGE_OPTIONAL_HEADER64","OptionalHeader","Entry, image base, directories","Optional header"]])) },
  { slug:"image-section-header", name:"_IMAGE_SECTION_HEADER", group:"PE", en:"One PE section (.text, .data…).", my:"PE section တစ်ခု။", variants: both(F([["0x000","BYTE[8]","Name","Section name","နာမည်"],["0x008","ULONG","Misc.VirtualSize","Virtual size","Virtual size"],["0x00c","ULONG","VirtualAddress","RVA","RVA"],["0x010","ULONG","SizeOfRawData","Raw size","Raw size"],["0x014","ULONG","PointerToRawData","File offset","File offset"],["0x024","ULONG","Characteristics","Section flags","Flag များ"]])) },
  { slug:"ktrap-frame", name:"_KTRAP_FRAME", group:"Per-CPU", en:"Trap frame on kernel stack. Verify with dt.", my:"Kernel stack trap frame။ dt နဲ့ စစ်။", variants: both(F([["0x000","ULONG64","P1Home","Home space","Home space"],["0x028","UCHAR","PreviousMode","Previous mode","Mode အဟောင်း"],["0x02c","ULONG","MxCsr","MXCSR","MXCSR"],["0x030","ULONG64","Rax","RAX","RAX"],["0x038","ULONG64","Rcx","RCX","RCX"],["0x040","ULONG64","Rdx","RDX","RDX"],["0x048","ULONG64","R8","R8","R8"],["0x050","ULONG64","R9","R9","R9"],["0x058","ULONG64","R10","R10","R10"],["0x060","ULONG64","R11","R11","R11"]])) },
  { slug:"kexception-frame", name:"_KEXCEPTION_FRAME", group:"Per-CPU", en:"Exception frame (callee-saved regs). Verify with dt.", my:"Exception frame။ dt နဲ့ စစ်။", variants: both(F([["0x000","ULONG64","P1Home","Home space","Home space"],["0x008","ULONG64","P2Home","Home space","Home space"],["0x010","ULONG64","P3Home","Home space","Home space"],["0x018","ULONG64","P4Home","Home space","Home space"],["0x020","ULONG64","P5Home","Home space","Home space"]])) },
  { slug:"io-remove-lock", name:"_IO_REMOVE_LOCK", group:"I/O", en:"Driver remove lock.", my:"Driver remove lock။", variants: both(F([["0x000","BOOLEAN","Common.Removed","Removed?","Removed လား"],["0x008","LONG","Common.IoCount","I/O count","I/O အရေအတွက်"],["0x010","KEVENT","Common.RemoveEvent","Remove event","Remove event"]])) },
  { slug:"port-message", name:"_PORT_MESSAGE", group:"ALPC", en:"ALPC/LPC message header.", my:"ALPC message header။", variants: both(F([["0x000","USHORT","u1.s1.DataLength","Data length","Data အရှည်"],["0x002","USHORT","u1.s1.TotalLength","Total length","Total အရှည်"],["0x004","USHORT","u2.s2.Type","Message type","Type"],["0x008","CLIENT_ID","ClientId","Client PID/TID","Client PID/TID"],["0x010","ULONG","MessageId","Message id","Message id"],["0x018","ULONG_PTR","ClientViewSize","Client view size","View size"]])) },
  { slug:"segment", name:"_SEGMENT", group:"Memory", en:"Section segment. Verify with dt.", my:"Section segment။ dt နဲ့ စစ်။", variants: both(F([["0x000","_CONTROL_AREA*","ControlArea","Control area","Control area"],["0x008","ULONG","TotalNumberOfPtes","PTE count","PTE အရေအတွက်"],["0x00c","ULONG","SegmentFlags","Flags","Flag များ"]])) },
  { slug:"mmpte", name:"_MMPTE", group:"Memory", en:"Page table entry (hardware form).", my:"Page table entry။", variants: both(F([["0x000","ULONG64","u.Hard.Valid","Bit 0: valid","Valid bit"],["0x000","ULONG64","u.Hard.PageFrameNumber","PFN in bits 12..","PFN"],["0x000","ULONG64","u.Long","Raw PTE value","PTE တန်ဖိုး"]])) },
  { slug:"physical-memory-descriptor", name:"_PHYSICAL_MEMORY_DESCRIPTOR", group:"Memory", en:"Physical memory runs.", my:"Physical memory run များ။", variants: both(F([["0x000","ULONG","NumberOfRuns","Run count","Run အရေအတွက်"],["0x008","ULONG_PTR","NumberOfPages","Page count","Page အရေအတွက်"],["0x010","PHYSICAL_MEMORY_RUN[]","Run","BasePage + PageCount pairs","Run များ"]])) },
  { slug:"loader-parameter-block", name:"_LOADER_PARAMETER_BLOCK", group:"Boot", en:"Boot loader parameter block. Verify with dt.", my:"Boot parameter block။ dt နဲ့ စစ်။", variants: both(F([["0x000","ULONG","OsMajorVersion","OS major","OS major"],["0x004","ULONG","OsMinorVersion","OS minor","OS minor"],["0x008","ULONG","Size","Struct size","အရွယ်"],["0x010","LIST_ENTRY","LoadOrderListHead","Loaded modules","Module များ"],["0x020","LIST_ENTRY","MemoryDescriptorListHead","Memory descriptors","Memory descriptor"],["0x030","PVOID","KernelStack","Kernel stack","Kernel stack"],["0x038","_KPRCB*","Prcb","Boot PRCB","PRCB"],["0x040","_EPROCESS*","Process","System process","System process"],["0x048","_ETHREAD*","Thread","Boot thread","Boot thread"]])) },
  { slug:"kldr-data-table-entry", name:"_KLDR_DATA_TABLE_ENTRY", group:"Modules", en:"Kernel loaded-module entry.", my:"Kernel module entry။", variants: both(F([["0x000","LIST_ENTRY","InLoadOrderLinks","Module list","Module list"],["0x008","PVOID","ExceptionTable","Exception table","Exception table"],["0x010","ULONG","ExceptionTableSize","Table size","အရွယ်"],["0x030","PVOID","DllBase","Image base","Image base"],["0x038","PVOID","EntryPoint","Entry point","Entry point"],["0x040","ULONG","SizeOfImage","Image size","Image အရွယ်"],["0x048","UNICODE_STRING","FullDllName","Full path","Path အပြည့်"],["0x058","UNICODE_STRING","BaseDllName","Module name","နာမည်"],["0x068","ULONG","Flags","Flags","Flag များ"]])) },
  { slug:"kddebugger-data64", name:"_KDDEBUGGER_DATA64", group:"Debug", en:"Debugger data block (KdDebuggerDataBlock). Verify with dt.", my:"Debugger data block။ dt နဲ့ စစ်။", variants: both(F([["0x000","DBGKD_DEBUG_DATA_HEADER64","Header","List + size + owner tag","Header"],["0x010","ULONG64","KernBase","Kernel base","Kernel base"],["0x018","ULONG64","BreakpointWithStatus","Breakpoint fn","Breakpoint fn"],["0x020","ULONG64","SavedContext","Saved context","Context"],["0x028","USHORT","ThCallbackStack","Callback stack","Callback stack"],["0x040","ULONG64","KiCallUserMode","KiCallUserMode","KiCallUserMode"]])) },
  { slug:"cm-key-body", name:"_CM_KEY_BODY", group:"Registry", en:"Registry key object body. Verify with dt.", my:"Registry key object။ dt နဲ့ စစ်။", variants: both(F([["0x000","ULONG","Type","Type tag","Type"],["0x008","_CM_KEY_CONTROL_BLOCK*","KeyControlBlock","Key control block","KCB"],["0x010","PVOID","NotifyBlock","Notify block","Notify block"],["0x018","PVOID","ProcessID","Owning process id","Process id"],["0x020","LIST_ENTRY","KeyBodyList","Key body list","List"]])) },
  { slug:"cm-key-control-block", name:"_CM_KEY_CONTROL_BLOCK", group:"Registry", en:"Registry key control block. Verify with dt.", my:"Registry KCB။ dt နဲ့ စစ်။", variants: both(F([["0x000","ULONG","RefCount","Ref count","Ref အရေအတွက်"],["0x004","ULONG","ExtFlags","Ext flags","Flag များ"],["0x008","ULONG","Flags","Flags","Flag များ"],["0x010","_CM_KEY_CONTROL_BLOCK*","ParentKcb","Parent key","Parent key"],["0x018","PVOID","NameBlock","Name block","Name block"]])) },
  { slug:"cmhive", name:"_CMHIVE", group:"Registry", en:"Registry hive. Verify with dt.", my:"Registry hive။ dt နဲ့ စစ်။", variants: both(F([["0x000","_HHIVE","Hive","Base hive","Base hive"]])) },
  { slug:"kwait-block", name:"_KWAIT_BLOCK", group:"Synchronization", en:"Wait block in thread wait list.", my:"Wait block။", variants: both(F([["0x000","LIST_ENTRY","WaitListEntry","Wait list entry","Wait list"],["0x010","UCHAR","WaitType","WaitAll / WaitAny","Wait အမျိုးအစား"],["0x011","UCHAR","BlockState","Block state","State"],["0x012","USHORT","WaitKey","Wait key","Wait key"],["0x018","_KTHREAD*","Thread","Waiting thread","Thread"],["0x020","PVOID","Object","Waited object","Object"]])) },
  { slug:"kqueue", name:"_KQUEUE", group:"Synchronization", en:"Kernel queue object.", my:"Kernel queue။", variants: both(F([["0x000","DISPATCHER_HEADER","Header","Waitable header","Header"],["0x018","LIST_ENTRY","EntryListHead","Queue entries","Entry များ"],["0x028","ULONG","CurrentCount","Current count","လက်ရှိ အရေအတွက်"],["0x02c","ULONG","MaximumCount","Maximum count","Max အရေအတွက်"],["0x030","LIST_ENTRY","ThreadListHead","Waiting threads","Thread များ"]])) },
  { slug:"ex-push-lock", name:"_EX_PUSH_LOCK", group:"Synchronization", en:"Push lock bitfield in one pointer-sized value.", my:"Push lock bit များ။", variants: both(F([["0x000","ULONG_PTR","Value","Raw value","တန်ဖိုး"],["0x000","ULONG_PTR","Locked","Bit 0","Bit 0"],["0x000","ULONG_PTR","Waiting","Bit 1","Bit 1"],["0x000","ULONG_PTR","Waking","Bit 2","Bit 2"],["0x000","ULONG_PTR","MultipleShared","Bit 3","Bit 3"],["0x000","ULONG_PTR","Shared","Bits 4.. shared count / waiter ptr","Shared count"]])) },
  { slug:"rtl-avl-table", name:"_RTL_AVL_TABLE", group:"Common", en:"AVL table (VAD tree root holder).", my:"AVL table။", variants: both(F([["0x000","RTL_BALANCED_LINKS","BalancedRoot","Root node","Root node"],["0x020","ULONG","WhichOrderedElement","Ordered element","Ordered element"],["0x024","ULONG","NumberGenericTableElements","Element count","အရေအတွက်"],["0x028","ULONG","DepthOfTree","Tree depth","Depth"],["0x040","PVOID","CompareRoutine","Compare routine","Compare routine"],["0x048","PVOID","AllocateRoutine","Allocate routine","Allocate routine"],["0x050","PVOID","FreeRoutine","Free routine","Free routine"]])) },
  { slug:"rtl-balanced-node", name:"_RTL_BALANCED_NODE", group:"Common", en:"AVL/red-black node.", my:"AVL node။", variants: both(F([["0x000","_RTL_BALANCED_NODE*[2]","Children","Left / right child","Child များ"],["0x010","ULONG_PTR","ParentValue","Parent + balance bits","Parent + balance"]])) },
  { slug:"kprocessor-state", name:"_KPROCESSOR_STATE", group:"Per-CPU", en:"Special registers + context frame. Verify with dt.", my:"Processor state။ dt နဲ့ စစ်။", variants: both(F([["0x000","_KSPECIAL_REGISTERS","SpecialRegisters","CR/DR/GDT/IDT…","Special register များ"]])) },
  { slug:"xsave-area", name:"_XSAVE_AREA", group:"Per-CPU", en:"XSAVE state area.", my:"XSAVE area။", variants: both(F([["0x000","_XMM_SAVE_AREA32","LegacyState","Legacy FXSAVE area (512 bytes)","Legacy area"],["0x200","XSAVE_AREA_HEADER","Header","XSAVE header","Header"]])) },
  { slug:"kapc-state", name:"_KAPC_STATE", group:"Process / Thread", en:"APC queues + process, inside KTHREAD.", my:"APC queue များ။", variants: both(F([["0x000","LIST_ENTRY[2]","ApcListHead","Kernel + user APC queues","APC queue"],["0x020","_KPROCESS*","Process","Owning process","Process"],["0x028","UCHAR","InProgressFlags","In-progress flags","Flag များ"],["0x029","BOOLEAN","KernelApcPending","Kernel APC pending","Kernel APC pending"],["0x02a","BOOLEAN","UserApcPending","User APC pending","User APC pending"]])) },
  { slug:"kinterrupt", name:"_KINTERRUPT", group:"Per-CPU", en:"Interrupt object. Verify with dt.", my:"Interrupt object။ dt နဲ့ စစ်။", variants: both(F([["0x000","SHORT","Type","Object type","Type"],["0x002","SHORT","Size","Struct size","အရွယ်"],["0x008","LIST_ENTRY","InterruptListEntry","Interrupt list","List"],["0x018","PVOID","ServiceRoutine","ISR","ISR"],["0x030","PVOID","ServiceContext","ISR context","Context"],["0x038","ULONG_PTR","SpinLock","Spin lock","Spin lock"],["0x058","ULONG","Vector","Interrupt vector","Vector"],["0x05c","UCHAR","Irql","IRQL","IRQL"]])) },
  { slug:"kidtentry64", name:"_KIDTENTRY64", group:"Per-CPU", en:"IDT gate descriptor (16 bytes).", my:"IDT entry။", variants: both(F([["0x000","USHORT","OffsetLow","Handler offset low","Offset low"],["0x002","USHORT","Selector","Code selector","Selector"],["0x004","UCHAR","IstIndex","IST index","IST index"],["0x005","UCHAR","Type/Dpl/Present","Gate type + DPL + present","Gate type"],["0x006","USHORT","OffsetMiddle","Handler offset middle","Offset middle"],["0x008","ULONG","OffsetHigh","Handler offset high","Offset high"]])) },
  { slug:"kgdtentry64", name:"_KGDTENTRY64", group:"Per-CPU", en:"GDT segment descriptor (16 bytes).", my:"GDT entry။", variants: both(F([["0x000","USHORT","LimitLow","Limit low","Limit low"],["0x002","USHORT","BaseLow","Base low","Base low"],["0x004","UCHAR","BaseMiddle","Base middle","Base middle"],["0x005","UCHAR","Type/Dpl/Present","Type + DPL + present","Type"],["0x006","UCHAR","LimitHigh/Granularity","Limit high + flags","Limit high"],["0x007","UCHAR","BaseHigh","Base high","Base high"],["0x008","ULONG","BaseUpper","Base upper (system segments)","Base upper"]])) },
  { slug:"ktss64", name:"_KTSS64", group:"Per-CPU", en:"Task state segment (IST stacks).", my:"TSS။", variants: both(F([["0x000","ULONG","Reserved0","Reserved","Reserved"],["0x004","ULONG64","Rsp0","Ring-0 stack","Ring-0 stack"],["0x00c","ULONG64","Rsp1","Ring-1 stack","Ring-1 stack"],["0x014","ULONG64","Rsp2","Ring-2 stack","Ring-2 stack"],["0x01c","ULONG64[8]","Ist","IST stacks 1..7","IST stack များ"],["0x066","USHORT","IoMapBase","I/O map base","I/O map base"]])) },
  { slug:"dispatcher-header", name:"_DISPATCHER_HEADER", group:"Synchronization", en:"Waitable object header (event/mutex/timer…).", my:"Waitable header။", variants: both(F([["0x000","UCHAR","Type","Object type","Type"],["0x001","UCHAR","Absolute","Absolute timer?","Absolute လား"],["0x002","UCHAR","Size","Size in dwords","အရွယ်"],["0x003","UCHAR","Inserted","Inserted in timer list","Timer list ထဲလား"],["0x004","LONG","SignalState","Signaled state","Signaled လား"],["0x008","LIST_ENTRY","WaitListHead","Waiters","Waiter များ"]])) },
  { slug:"nt-tib", name:"_NT_TIB", group:"User mode", en:"Thread information block head (TEB start).", my:"TEB အစ။", variants: both(F([["0x000","PVOID","ExceptionList","SEH chain head","SEH chain"],["0x008","PVOID","StackBase","Stack top","Stack ထိပ်"],["0x010","PVOID","StackLimit","Stack bottom","Stack အောက်"],["0x018","PVOID","SubSystemTib","Subsystem TIB","Subsystem TIB"],["0x020","PVOID","FiberData","Fiber data","Fiber data"],["0x028","PVOID","ArbitraryUserPointer","Arbitrary user pointer","User pointer"],["0x030","_NT_TIB*","Self","Self pointer","ကိုယ်တိုင်"]])) },
  { slug:"curdir", name:"_CURDIR", group:"User mode", en:"Current directory in process parameters.", my:"လက်ရှိ directory။", variants: both(F([["0x000","UNICODE_STRING","DosPath","DOS path","DOS path"],["0x010","HANDLE","Handle","Directory handle","Directory handle"]])) },
  { slug:"guid", name:"_GUID", group:"Common", en:"128-bit GUID.", my:"GUID။", variants: both(F([["0x000","ULONG","Data1","Data1","Data1"],["0x004","USHORT","Data2","Data2","Data2"],["0x006","USHORT","Data3","Data3","Data3"],["0x008","UCHAR[8]","Data4","Data4","Data4"]])) },
  { slug:"large-integer", name:"_LARGE_INTEGER", group:"Common", en:"64-bit integer union.", my:"64-bit integer။", variants: both(F([["0x000","ULONG","LowPart","Low 32 bits","Low 32"],["0x004","LONG","HighPart","High 32 bits","High 32"],["0x000","LONGLONG","QuadPart","Full 64-bit value","64-bit တန်ဖိုး"]])) },
];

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
  ...extraStructs,
];
