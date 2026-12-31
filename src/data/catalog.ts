// Batch 1 (163 APIs) generated from ~/workspace/your_files/gwapi-batch1-catalog.md,
// plus Batch 2 Winsock additions (24) and Batch 2 UI/Services/Crypto/System categories (90).

export type ApiStatus = 'documented' | 'semidocumented' | 'undocumented';

export interface Category { title: string; slug: string; dll: string; description: string }
export interface CatalogEntry { name: string; slug: string; dll: string; category: string; status: ApiStatus }

export const categories: Category[] = [
  {
    "title": "File & I/O",
    "slug": "file-io",
    "dll": "kernel32.dll",
    "description": "ဖိုင်ဖွင့်/ဖတ်/ရေး၊ pipe၊ device"
  },
  {
    "title": "Process & Thread",
    "slug": "process-thread",
    "dll": "kernel32.dll",
    "description": "process ဖွင့်၊ thread ဆောက်၊ handle"
  },
  {
    "title": "Memory",
    "slug": "memory",
    "dll": "kernel32.dll",
    "description": "VirtualAlloc, Read/WriteProcessMemory"
  },
  {
    "title": "Registry",
    "slug": "registry",
    "dll": "advapi32.dll",
    "description": "Registry key/value ဖတ်/ရေး"
  },
  {
    "title": "Synchronization",
    "slug": "synchronization",
    "dll": "kernel32.dll",
    "description": "mutex, event, semaphore, lock"
  },
  {
    "title": "DLL / Loader",
    "slug": "dll-loader",
    "dll": "kernel32.dll",
    "description": "DLL load၊ function address ရှာ"
  },
  {
    "title": "Security / Token",
    "slug": "security-token",
    "dll": "advapi32.dll",
    "description": "token, privilege, account"
  },
  {
    "title": "Network / Winsock",
    "slug": "network",
    "dll": "ws2_32.dll",
    "description": "Winsock, WinINet, WinHTTP"
  },
  {
    "title": "NT Native - Process/Thread",
    "slug": "nt-process-thread",
    "dll": "ntdll.dll",
    "description": "ntdll.dll က Nt*/Zw* process/thread function တွေ"
  },
  {
    "title": "NT Native - Memory/File/Section",
    "slug": "nt-memory-file-section",
    "dll": "ntdll.dll",
    "description": "ntdll.dll က Nt* memory/file/section function တွေ"
  },
  {
      "title": "UI / User32",
      "slug": "ui-user32",
      "dll": "user32.dll",
      "description": "window, message loop, hook, DC"
  },
  {
      "title": "Services",
      "slug": "services",
      "dll": "advapi32.dll",
      "description": "Windows service ဆောက်/ဖွင့်/ပိတ်"
  },
  {
      "title": "Crypto / BCrypt",
      "slug": "crypto",
      "dll": "bcrypt.dll",
      "description": "hash, encrypt, random"
  },
  {
      "title": "System / Info",
      "slug": "system-info",
      "dll": "kernel32.dll",
      "description": "system info, error, process စာရင်း"
  }  ,
  {
      "title": "Debug",
      "slug": "debug",
      "dll": "kernel32.dll",
      "description": "debugger attach, debug event, anti-debug စစ်"
  },
  {
      "title": "Pipe / IPC",
      "slug": "pipe-ipc",
      "dll": "kernel32.dll",
      "description": "named pipe, program အချင်းချင်း စကားပြော"
  },
  {
      "title": "Shell",
      "slug": "shell",
      "dll": "shell32.dll",
      "description": "ShellExecute, known folder, command line"
  }
  ,{
    "title": "GDI / Graphics",
    "slug": "gdi",
    "dll": "gdi32.dll",
    "description": "DC, bitmap, pen/brush/font, စာဆွဲ"
  }
  ,{
    "title": "Console",
    "slug": "console",
    "dll": "kernel32.dll",
    "description": "console window, stdin/stdout, color, cursor"
  },
  {
    "title": "Event Log",
    "slug": "event-log",
    "dll": "advapi32.dll",
    "description": "Windows Event Log, EvtQuery"
  }
];

export const catalog: CatalogEntry[] = [
  {
    "name": "CreateFileW",
    "slug": "createfilew",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "ReadFile",
    "slug": "readfile",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "WriteFile",
    "slug": "writefile",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "CloseHandle",
    "slug": "closehandle",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "GetFileSizeEx",
    "slug": "getfilesizeex",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "SetFilePointerEx",
    "slug": "setfilepointerex",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "DeleteFileW",
    "slug": "deletefilew",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "MoveFileExW",
    "slug": "movefileexw",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "CopyFileW",
    "slug": "copyfilew",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "CreateDirectoryW",
    "slug": "createdirectoryw",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "RemoveDirectoryW",
    "slug": "removedirectoryw",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "FindFirstFileW",
    "slug": "findfirstfilew",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "FindNextFileW",
    "slug": "findnextfilew",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "GetFileAttributesW",
    "slug": "getfileattributesw",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "SetFileAttributesW",
    "slug": "setfileattributesw",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "GetTempPathW",
    "slug": "gettemppathw",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "GetTempFileNameW",
    "slug": "gettempfilenamew",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "FlushFileBuffers",
    "slug": "flushfilebuffers",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "LockFileEx",
    "slug": "lockfileex",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "UnlockFileEx",
    "slug": "unlockfileex",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "DeviceIoControl",
    "slug": "deviceiocontrol",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "CreateFileMappingW",
    "slug": "createfilemappingw",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "MapViewOfFile",
    "slug": "mapviewoffile",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "UnmapViewOfFile",
    "slug": "unmapviewoffile",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "FlushViewOfFile",
    "slug": "flushviewoffile",
    "dll": "kernel32.dll",
    "category": "file-io",
    "status": "documented"
  },
  {
    "name": "CreateProcessW",
    "slug": "createprocessw",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "OpenProcess",
    "slug": "openprocess",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "TerminateProcess",
    "slug": "terminateprocess",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "GetCurrentProcess",
    "slug": "getcurrentprocess",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "GetCurrentProcessId",
    "slug": "getcurrentprocessid",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "GetExitCodeProcess",
    "slug": "getexitcodeprocess",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "WaitForSingleObject",
    "slug": "waitforsingleobject",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "WaitForMultipleObjects",
    "slug": "waitformultipleobjects",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "CreateThread",
    "slug": "createthread",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "ExitThread",
    "slug": "exitthread",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "TerminateThread",
    "slug": "terminatethread",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "GetCurrentThread",
    "slug": "getcurrentthread",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "GetCurrentThreadId",
    "slug": "getcurrentthreadid",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "SuspendThread",
    "slug": "suspendthread",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "ResumeThread",
    "slug": "resumethread",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "GetThreadContext",
    "slug": "getthreadcontext",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "SetThreadContext",
    "slug": "setthreadcontext",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "QueueUserAPC",
    "slug": "queueuserapc",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "CreateRemoteThread",
    "slug": "createremotethread",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "OpenThread",
    "slug": "openthread",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "SetThreadPriority",
    "slug": "setthreadpriority",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "GetProcessTimes",
    "slug": "getprocesstimes",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "GetModuleHandleW",
    "slug": "getmodulehandlew",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "GetModuleFileNameW",
    "slug": "getmodulefilenamew",
    "dll": "kernel32.dll",
    "category": "process-thread",
    "status": "documented"
  },
  {
    "name": "VirtualAlloc",
    "slug": "virtualalloc",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "VirtualFree",
    "slug": "virtualfree",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "VirtualProtect",
    "slug": "virtualprotect",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "VirtualQuery",
    "slug": "virtualquery",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "VirtualAllocEx",
    "slug": "virtualallocex",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "VirtualFreeEx",
    "slug": "virtualfreeex",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "VirtualProtectEx",
    "slug": "virtualprotectex",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "ReadProcessMemory",
    "slug": "readprocessmemory",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "WriteProcessMemory",
    "slug": "writeprocessmemory",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "HeapCreate",
    "slug": "heapcreate",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "HeapAlloc",
    "slug": "heapalloc",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "HeapFree",
    "slug": "heapfree",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "GetProcessHeap",
    "slug": "getprocessheap",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "GlobalAlloc",
    "slug": "globalalloc",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "LocalAlloc",
    "slug": "localalloc",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "RtlMoveMemory",
    "slug": "rtlmovememory",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "IsBadReadPtr",
    "slug": "isbadreadptr",
    "dll": "kernel32.dll",
    "category": "memory",
    "status": "documented"
  },
  {
    "name": "RegOpenKeyExW",
    "slug": "regopenkeyexw",
    "dll": "advapi32.dll",
    "category": "registry",
    "status": "documented"
  },
  {
    "name": "RegCreateKeyExW",
    "slug": "regcreatekeyexw",
    "dll": "advapi32.dll",
    "category": "registry",
    "status": "documented"
  },
  {
    "name": "RegQueryValueExW",
    "slug": "regqueryvalueexw",
    "dll": "advapi32.dll",
    "category": "registry",
    "status": "documented"
  },
  {
    "name": "RegSetValueExW",
    "slug": "regsetvalueexw",
    "dll": "advapi32.dll",
    "category": "registry",
    "status": "documented"
  },
  {
    "name": "RegDeleteKeyW",
    "slug": "regdeletekeyw",
    "dll": "advapi32.dll",
    "category": "registry",
    "status": "documented"
  },
  {
    "name": "RegDeleteValueW",
    "slug": "regdeletevaluew",
    "dll": "advapi32.dll",
    "category": "registry",
    "status": "documented"
  },
  {
    "name": "RegEnumKeyExW",
    "slug": "regenumkeyexw",
    "dll": "advapi32.dll",
    "category": "registry",
    "status": "documented"
  },
  {
    "name": "RegEnumValueW",
    "slug": "regenumvaluew",
    "dll": "advapi32.dll",
    "category": "registry",
    "status": "documented"
  },
  {
    "name": "RegCloseKey",
    "slug": "regclosekey",
    "dll": "advapi32.dll",
    "category": "registry",
    "status": "documented"
  },
  {
    "name": "RegFlushKey",
    "slug": "regflushkey",
    "dll": "advapi32.dll",
    "category": "registry",
    "status": "documented"
  },
  {
    "name": "CreateMutexW",
    "slug": "createmutexw",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "OpenMutexW",
    "slug": "openmutexw",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "ReleaseMutex",
    "slug": "releasemutex",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "CreateEventW",
    "slug": "createeventw",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "SetEvent",
    "slug": "setevent",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "ResetEvent",
    "slug": "resetevent",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "CreateSemaphoreW",
    "slug": "createsemaphorew",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "ReleaseSemaphore",
    "slug": "releasesemaphore",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "InitializeCriticalSection",
    "slug": "initializecriticalsection",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "EnterCriticalSection",
    "slug": "entercriticalsection",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "LeaveCriticalSection",
    "slug": "leavecriticalsection",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "DeleteCriticalSection",
    "slug": "deletecriticalsection",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "InitializeSRWLock",
    "slug": "initializesrwlock",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "AcquireSRWLockExclusive",
    "slug": "acquiresrwlockexclusive",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "ReleaseSRWLockExclusive",
    "slug": "releasesrwlockexclusive",
    "dll": "kernel32.dll",
    "category": "synchronization",
    "status": "documented"
  },
  {
    "name": "LoadLibraryW",
    "slug": "loadlibraryw",
    "dll": "kernel32.dll",
    "category": "dll-loader",
    "status": "documented"
  },
  {
    "name": "LoadLibraryExW",
    "slug": "loadlibraryexw",
    "dll": "kernel32.dll",
    "category": "dll-loader",
    "status": "documented"
  },
  {
    "name": "FreeLibrary",
    "slug": "freelibrary",
    "dll": "kernel32.dll",
    "category": "dll-loader",
    "status": "documented"
  },
  {
    "name": "GetProcAddress",
    "slug": "getprocaddress",
    "dll": "kernel32.dll",
    "category": "dll-loader",
    "status": "documented"
  },
  {
    "name": "GetModuleHandleExW",
    "slug": "getmodulehandleexw",
    "dll": "kernel32.dll",
    "category": "dll-loader",
    "status": "documented"
  },
  {
    "name": "DisableThreadLibraryCalls",
    "slug": "disablethreadlibrarycalls",
    "dll": "kernel32.dll",
    "category": "dll-loader",
    "status": "documented"
  },
  {
    "name": "LdrLoadDll",
    "slug": "ldrloaddll",
    "dll": "ntdll.dll",
    "category": "dll-loader",
    "status": "undocumented"
  },
  {
    "name": "LdrGetProcedureAddress",
    "slug": "ldrgetprocedureaddress",
    "dll": "ntdll.dll",
    "category": "dll-loader",
    "status": "undocumented"
  },
  {
    "name": "LdrUnloadDll",
    "slug": "ldrunloaddll",
    "dll": "ntdll.dll",
    "category": "dll-loader",
    "status": "undocumented"
  },
  {
    "name": "OpenProcessToken",
    "slug": "openprocesstoken",
    "dll": "advapi32.dll",
    "category": "security-token",
    "status": "documented"
  },
  {
    "name": "OpenThreadToken",
    "slug": "openthreadtoken",
    "dll": "advapi32.dll",
    "category": "security-token",
    "status": "documented"
  },
  {
    "name": "GetTokenInformation",
    "slug": "gettokeninformation",
    "dll": "advapi32.dll",
    "category": "security-token",
    "status": "documented"
  },
  {
    "name": "AdjustTokenPrivileges",
    "slug": "adjusttokenprivileges",
    "dll": "advapi32.dll",
    "category": "security-token",
    "status": "documented"
  },
  {
    "name": "LookupPrivilegeValueW",
    "slug": "lookupprivilegevaluew",
    "dll": "advapi32.dll",
    "category": "security-token",
    "status": "documented"
  },
  {
    "name": "LookupAccountNameW",
    "slug": "lookupaccountnamew",
    "dll": "advapi32.dll",
    "category": "security-token",
    "status": "documented"
  },
  {
    "name": "LookupAccountSidW",
    "slug": "lookupaccountsidw",
    "dll": "advapi32.dll",
    "category": "security-token",
    "status": "documented"
  },
  {
    "name": "ImpersonateLoggedOnUser",
    "slug": "impersonateloggedonuser",
    "dll": "advapi32.dll",
    "category": "security-token",
    "status": "documented"
  },
  {
    "name": "RevertToSelf",
    "slug": "reverttoself",
    "dll": "advapi32.dll",
    "category": "security-token",
    "status": "documented"
  },
  {
    "name": "DuplicateTokenEx",
    "slug": "duplicatetokenex",
    "dll": "advapi32.dll",
    "category": "security-token",
    "status": "documented"
  },
  {
    "name": "CreateProcessAsUserW",
    "slug": "createprocessasuserw",
    "dll": "advapi32.dll",
    "category": "security-token",
    "status": "documented"
  },
  {
    "name": "LogonUserW",
    "slug": "logonuserw",
    "dll": "advapi32.dll",
    "category": "security-token",
    "status": "documented"
  },
  {
    "name": "WSAStartup",
    "slug": "wsastartup",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WSACleanup",
    "slug": "wsacleanup",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "socket",
    "slug": "socket",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "bind",
    "slug": "bind",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "listen",
    "slug": "listen",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "accept",
    "slug": "accept",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "connect",
    "slug": "connect",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "send",
    "slug": "send",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "recv",
    "slug": "recv",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "closesocket",
    "slug": "closesocket",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "getaddrinfo",
    "slug": "getaddrinfo",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "freeaddrinfo",
    "slug": "freeaddrinfo",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "InternetOpenW",
    "slug": "internetopenw",
    "dll": "wininet.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "InternetConnectW",
    "slug": "internetconnectw",
    "dll": "wininet.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "HttpOpenRequestW",
    "slug": "httpopenrequestw",
    "dll": "wininet.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "HttpSendRequestW",
    "slug": "httpsendrequestw",
    "dll": "wininet.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WinHttpOpen",
    "slug": "winhttpopen",
    "dll": "winhttp.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WinHttpConnect",
    "slug": "winhttpconnect",
    "dll": "winhttp.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WinHttpSendRequest",
    "slug": "winhttpsendrequest",
    "dll": "winhttp.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WSASocketW",
    "slug": "wsasocketw",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WSAConnect",
    "slug": "wsaconnect",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WSASend",
    "slug": "wsasend",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WSARecv",
    "slug": "wsarecv",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WSAIoctl",
    "slug": "wsaioctl",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WSAGetLastError",
    "slug": "wsagetlasterror",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WSASetLastError",
    "slug": "wsasetlasterror",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WSAEventSelect",
    "slug": "wsaeventselect",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WSACreateEvent",
    "slug": "wsacreateevent",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WSAWaitForMultipleEvents",
    "slug": "wsawaitformultipleevents",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "gethostname",
    "slug": "gethostname",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "inet_pton",
    "slug": "inet_pton",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "inet_ntop",
    "slug": "inet_ntop",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "htons",
    "slug": "htons",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "htonl",
    "slug": "htonl",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "ntohs",
    "slug": "ntohs",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "ntohl",
    "slug": "ntohl",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "setsockopt",
    "slug": "setsockopt",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "getsockopt",
    "slug": "getsockopt",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "shutdown",
    "slug": "shutdown",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "getpeername",
    "slug": "getpeername",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "getsockname",
    "slug": "getsockname",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "select",
    "slug": "select",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "WSAPoll",
    "slug": "wsapoll",
    "dll": "ws2_32.dll",
    "category": "network",
    "status": "documented"
  },
  {
    "name": "NtOpenProcess",
    "slug": "ntopenprocess",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtCreateUserProcess",
    "slug": "ntcreateuserprocess",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtTerminateProcess",
    "slug": "ntterminateprocess",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtQueryInformationProcess",
    "slug": "ntqueryinformationprocess",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtSetInformationProcess",
    "slug": "ntsetinformationprocess",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtCreateThreadEx",
    "slug": "ntcreatethreadex",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtOpenThread",
    "slug": "ntopenthread",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtTerminateThread",
    "slug": "ntterminatethread",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtQueryInformationThread",
    "slug": "ntqueryinformationthread",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtGetContextThread",
    "slug": "ntgetcontextthread",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtSetContextThread",
    "slug": "ntsetcontextthread",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtQueueApcThread",
    "slug": "ntqueueapcthread",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtResumeThread",
    "slug": "ntresumethread",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtSuspendThread",
    "slug": "ntsuspendthread",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtWaitForSingleObject",
    "slug": "ntwaitforsingleobject",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtClose",
    "slug": "ntclose",
    "dll": "ntdll.dll",
    "category": "nt-process-thread",
    "status": "undocumented"
  },
  {
    "name": "NtAllocateVirtualMemory",
    "slug": "ntallocatevirtualmemory",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtFreeVirtualMemory",
    "slug": "ntfreevirtualmemory",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtProtectVirtualMemory",
    "slug": "ntprotectvirtualmemory",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtQueryVirtualMemory",
    "slug": "ntqueryvirtualmemory",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtReadVirtualMemory",
    "slug": "ntreadvirtualmemory",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtWriteVirtualMemory",
    "slug": "ntwritevirtualmemory",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtCreateFile",
    "slug": "ntcreatefile",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtOpenFile",
    "slug": "ntopenfile",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtReadFile",
    "slug": "ntreadfile",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtWriteFile",
    "slug": "ntwritefile",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtCreateSection",
    "slug": "ntcreatesection",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtMapViewOfSection",
    "slug": "ntmapviewofsection",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtUnmapViewOfSection",
    "slug": "ntunmapviewofsection",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtQuerySystemInformation",
    "slug": "ntquerysysteminformation",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtQueryObject",
    "slug": "ntqueryobject",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
    "name": "NtDuplicateObject",
    "slug": "ntduplicateobject",
    "dll": "ntdll.dll",
    "category": "nt-memory-file-section",
    "status": "undocumented"
  },
  {
      "name": "BeginPaint",
      "slug": "beginpaint",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "CallNextHookEx",
      "slug": "callnexthookex",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "CreateWindowExW",
      "slug": "createwindowexw",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "DefWindowProcW",
      "slug": "defwindowprocw",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "DestroyWindow",
      "slug": "destroywindow",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "DispatchMessageW",
      "slug": "dispatchmessagew",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "EndPaint",
      "slug": "endpaint",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "EnumWindows",
      "slug": "enumwindows",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "FindWindowW",
      "slug": "findwindoww",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "GetAsyncKeyState",
      "slug": "getasynckeystate",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "GetClassNameW",
      "slug": "getclassnamew",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "GetDC",
      "slug": "getdc",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "GetForegroundWindow",
      "slug": "getforegroundwindow",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "GetKeyState",
      "slug": "getkeystate",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "GetMessageW",
      "slug": "getmessagew",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "GetWindowTextW",
      "slug": "getwindowtextw",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "GetWindowThreadProcessId",
      "slug": "getwindowthreadprocessid",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "IsWindow",
      "slug": "iswindow",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "KillTimer",
      "slug": "killtimer",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "LoadCursorW",
      "slug": "loadcursorw",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "LoadIconW",
      "slug": "loadiconw",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "MessageBoxW",
      "slug": "messageboxw",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "PeekMessageW",
      "slug": "peekmessagew",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "PostMessageW",
      "slug": "postmessagew",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "PostQuitMessage",
      "slug": "postquitmessage",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "RegisterClassExW",
      "slug": "registerclassexw",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "ReleaseDC",
      "slug": "releasedc",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "SendMessageW",
      "slug": "sendmessagew",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "SetForegroundWindow",
      "slug": "setforegroundwindow",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "SetTimer",
      "slug": "settimer",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "SetWindowsHookExW",
      "slug": "setwindowshookexw",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "SetWindowTextW",
      "slug": "setwindowtextw",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "ShowWindow",
      "slug": "showwindow",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "TranslateMessage",
      "slug": "translatemessage",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "UnhookWindowsHookEx",
      "slug": "unhookwindowshookex",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "UpdateWindow",
      "slug": "updatewindow",
      "dll": "user32.dll",
      "category": "ui-user32",
      "status": "documented"
  },
  {
      "name": "ChangeServiceConfigW",
      "slug": "changeserviceconfigw",
      "dll": "advapi32.dll",
      "category": "services",
      "status": "documented"
  },
  {
      "name": "CloseServiceHandle",
      "slug": "closeservicehandle",
      "dll": "advapi32.dll",
      "category": "services",
      "status": "documented"
  },
  {
      "name": "ControlService",
      "slug": "controlservice",
      "dll": "advapi32.dll",
      "category": "services",
      "status": "documented"
  },
  {
      "name": "CreateServiceW",
      "slug": "createservicew",
      "dll": "advapi32.dll",
      "category": "services",
      "status": "documented"
  },
  {
      "name": "DeleteService",
      "slug": "deleteservice",
      "dll": "advapi32.dll",
      "category": "services",
      "status": "documented"
  },
  {
      "name": "EnumServicesStatusExW",
      "slug": "enumservicesstatusexw",
      "dll": "advapi32.dll",
      "category": "services",
      "status": "documented"
  },
  {
      "name": "OpenSCManagerW",
      "slug": "openscmanagerw",
      "dll": "advapi32.dll",
      "category": "services",
      "status": "documented"
  },
  {
      "name": "OpenServiceW",
      "slug": "openservicew",
      "dll": "advapi32.dll",
      "category": "services",
      "status": "documented"
  },
  {
      "name": "QueryServiceStatusEx",
      "slug": "queryservicestatusex",
      "dll": "advapi32.dll",
      "category": "services",
      "status": "documented"
  },
  {
      "name": "RegisterServiceCtrlHandlerExW",
      "slug": "registerservicectrlhandlerexw",
      "dll": "advapi32.dll",
      "category": "services",
      "status": "documented"
  },
  {
      "name": "SetServiceStatus",
      "slug": "setservicestatus",
      "dll": "advapi32.dll",
      "category": "services",
      "status": "documented"
  },
  {
      "name": "StartServiceCtrlDispatcherW",
      "slug": "startservicectrldispatcherw",
      "dll": "advapi32.dll",
      "category": "services",
      "status": "documented"
  },
  {
      "name": "StartServiceW",
      "slug": "startservicew",
      "dll": "advapi32.dll",
      "category": "services",
      "status": "documented"
  },
  {
      "name": "BCryptCloseAlgorithmProvider",
      "slug": "bcryptclosealgorithmprovider",
      "dll": "bcrypt.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "BCryptCreateHash",
      "slug": "bcryptcreatehash",
      "dll": "bcrypt.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "BCryptDecrypt",
      "slug": "bcryptdecrypt",
      "dll": "bcrypt.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "BCryptEncrypt",
      "slug": "bcryptencrypt",
      "dll": "bcrypt.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "BCryptFinishHash",
      "slug": "bcryptfinishhash",
      "dll": "bcrypt.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "BCryptGenerateSymmetricKey",
      "slug": "bcryptgeneratesymmetrickey",
      "dll": "bcrypt.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "BCryptGenRandom",
      "slug": "bcryptgenrandom",
      "dll": "bcrypt.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "BCryptHash",
      "slug": "bcrypthash",
      "dll": "bcrypt.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "BCryptOpenAlgorithmProvider",
      "slug": "bcryptopenalgorithmprovider",
      "dll": "bcrypt.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "CryptAcquireContextW",
      "slug": "cryptacquirecontextw",
      "dll": "advapi32.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "CryptDecrypt",
      "slug": "cryptdecrypt",
      "dll": "advapi32.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "CryptEncrypt",
      "slug": "cryptencrypt",
      "dll": "advapi32.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "CryptGenRandom",
      "slug": "cryptgenrandom",
      "dll": "advapi32.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "CryptHashData",
      "slug": "crypthashdata",
      "dll": "advapi32.dll",
      "category": "crypto",
      "status": "documented"
  },
  {
      "name": "CreateToolhelp32Snapshot",
      "slug": "createtoolhelp32snapshot",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "EnumProcesses",
      "slug": "enumprocesses",
      "dll": "psapi.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "EnumProcessModules",
      "slug": "enumprocessmodules",
      "dll": "psapi.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "ExpandEnvironmentStringsW",
      "slug": "expandenvironmentstringsw",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "FormatMessageW",
      "slug": "formatmessagew",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "GetComputerNameW",
      "slug": "getcomputernamew",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "GetEnvironmentVariableW",
      "slug": "getenvironmentvariablew",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "GetLastError",
      "slug": "getlasterror",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "GetModuleBaseNameW",
      "slug": "getmodulebasenamew",
      "dll": "psapi.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "GetNativeSystemInfo",
      "slug": "getnativesysteminfo",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "GetSystemDirectoryW",
      "slug": "getsystemdirectoryw",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "GetSystemInfo",
      "slug": "getsysteminfo",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "GetTickCount64",
      "slug": "gettickcount64",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "GetUserNameW",
      "slug": "getusernamew",
      "dll": "advapi32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "GetVersionExW",
      "slug": "getversionexw",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "GetWindowsDirectoryW",
      "slug": "getwindowsdirectoryw",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "GlobalMemoryStatusEx",
      "slug": "globalmemorystatusex",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "IsWow64Process",
      "slug": "iswow64process",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "Module32FirstW",
      "slug": "module32firstw",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "Module32NextW",
      "slug": "module32nextw",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "Process32FirstW",
      "slug": "process32firstw",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "Process32NextW",
      "slug": "process32nextw",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "QueryPerformanceCounter",
      "slug": "queryperformancecounter",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "QueryPerformanceFrequency",
      "slug": "queryperformancefrequency",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "SetEnvironmentVariableW",
      "slug": "setenvironmentvariablew",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "SetLastError",
      "slug": "setlasterror",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {
      "name": "Sleep",
      "slug": "sleep",
      "dll": "kernel32.dll",
      "category": "system-info",
      "status": "documented"
  },
  {"name": "BCryptDeriveKeyPBKDF2", "slug": "bcryptderivekeypbkdf2", "dll": "bcrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "BCryptDestroyKey", "slug": "bcryptdestroykey", "dll": "bcrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "BCryptExportKey", "slug": "bcryptexportkey", "dll": "bcrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "BCryptFinalizeKeyPair", "slug": "bcryptfinalizekeypair", "dll": "bcrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "BCryptGenerateKeyPair", "slug": "bcryptgeneratekeypair", "dll": "bcrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "BCryptGetProperty", "slug": "bcryptgetproperty", "dll": "bcrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "BCryptImportKeyPair", "slug": "bcryptimportkeypair", "dll": "bcrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "BCryptKeyDerivation", "slug": "bcryptkeyderivation", "dll": "bcrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "BCryptSetProperty", "slug": "bcryptsetproperty", "dll": "bcrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "BCryptSignHash", "slug": "bcryptsignhash", "dll": "bcrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "BCryptVerifySignature", "slug": "bcryptverifysignature", "dll": "bcrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "CallNamedPipeW", "slug": "callnamedpipew", "dll": "kernel32.dll", "category": "pipe-ipc", "status": "documented"},
  {"name": "CertFindCertificateInStore", "slug": "certfindcertificateinstore", "dll": "crypt32.dll", "category": "crypto", "status": "documented"},
  {"name": "CertOpenStore", "slug": "certopenstore", "dll": "crypt32.dll", "category": "crypto", "status": "documented"},
  {"name": "CheckRemoteDebuggerPresent", "slug": "checkremotedebuggerpresent", "dll": "kernel32.dll", "category": "debug", "status": "documented"},
  {"name": "CommandLineToArgvW", "slug": "commandlinetoargvw", "dll": "shell32.dll", "category": "shell", "status": "documented"},
  {"name": "ConnectNamedPipe", "slug": "connectnamedpipe", "dll": "kernel32.dll", "category": "pipe-ipc", "status": "documented"},
  {"name": "ContinueDebugEvent", "slug": "continuedebugevent", "dll": "kernel32.dll", "category": "debug", "status": "documented"},
  {"name": "CreateNamedPipeW", "slug": "createnamedpipew", "dll": "kernel32.dll", "category": "pipe-ipc", "status": "documented"},
  {"name": "CryptBinaryToStringW", "slug": "cryptbinarytostringw", "dll": "crypt32.dll", "category": "crypto", "status": "documented"},
  {"name": "CryptStringToBinaryW", "slug": "cryptstringtobinaryw", "dll": "crypt32.dll", "category": "crypto", "status": "documented"},
  {"name": "DebugActiveProcess", "slug": "debugactiveprocess", "dll": "kernel32.dll", "category": "debug", "status": "documented"},
  {"name": "DebugActiveProcessStop", "slug": "debugactiveprocessstop", "dll": "kernel32.dll", "category": "debug", "status": "documented"},
  {"name": "DebugBreak", "slug": "debugbreak", "dll": "kernel32.dll", "category": "debug", "status": "documented"},
  {"name": "DisconnectNamedPipe", "slug": "disconnectnamedpipe", "dll": "kernel32.dll", "category": "pipe-ipc", "status": "documented"},
  {"name": "IsDebuggerPresent", "slug": "isdebuggerpresent", "dll": "kernel32.dll", "category": "debug", "status": "documented"},
  {"name": "NCryptCreatePersistedKey", "slug": "ncryptcreatepersistedkey", "dll": "ncrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "NCryptDecrypt", "slug": "ncryptdecrypt", "dll": "ncrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "NCryptEncrypt", "slug": "ncryptencrypt", "dll": "ncrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "NCryptOpenStorageProvider", "slug": "ncryptopenstorageprovider", "dll": "ncrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "NCryptSignHash", "slug": "ncryptsignhash", "dll": "ncrypt.dll", "category": "crypto", "status": "documented"},
  {"name": "OutputDebugStringW", "slug": "outputdebugstringw", "dll": "kernel32.dll", "category": "debug", "status": "documented"},
  {"name": "ShellExecuteExW", "slug": "shellexecuteexw", "dll": "shell32.dll", "category": "shell", "status": "documented"},
  {"name": "ShellExecuteW", "slug": "shellexecutew", "dll": "shell32.dll", "category": "shell", "status": "documented"},
  {"name": "SHGetFolderPathW", "slug": "shgetfolderpathw", "dll": "shell32.dll", "category": "shell", "status": "documented"},
  {"name": "SHGetKnownFolderPath", "slug": "shgetknownfolderpath", "dll": "shell32.dll", "category": "shell", "status": "documented"},
  {"name": "TransactNamedPipe", "slug": "transactnamedpipe", "dll": "kernel32.dll", "category": "pipe-ipc", "status": "documented"},
  {"name": "WaitForDebugEvent", "slug": "waitfordebugevent", "dll": "kernel32.dll", "category": "debug", "status": "documented"},
  {"name": "WaitNamedPipeW", "slug": "waitnamedpipew", "dll": "kernel32.dll", "category": "pipe-ipc", "status": "documented"},
  {"name": "CreateEnvironmentBlock", "slug": "createenvironmentblock", "dll": "userenv.dll", "category": "security-token", "status": "documented"},
  {"name": "DestroyEnvironmentBlock", "slug": "destroyenvironmentblock", "dll": "userenv.dll", "category": "security-token", "status": "documented"},
  {"name": "GetEnvironmentStringsW", "slug": "getenvironmentstringsw", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "FreeEnvironmentStringsW", "slug": "freeenvironmentstringsw", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "CreateProcessWithLogonW", "slug": "createprocesswithlogonw", "dll": "advapi32.dll", "category": "security-token", "status": "documented"},
  {"name": "CreateProcessWithTokenW", "slug": "createprocesswithtokenw", "dll": "advapi32.dll", "category": "security-token", "status": "documented"},
  {"name": "DuplicateToken", "slug": "duplicatetoken", "dll": "advapi32.dll", "category": "security-token", "status": "documented"},
  {"name": "SetTokenInformation", "slug": "settokeninformation", "dll": "advapi32.dll", "category": "security-token", "status": "documented"},
  {"name": "CheckTokenMembership", "slug": "checktokenmembership", "dll": "advapi32.dll", "category": "security-token", "status": "documented"},
  {"name": "IsTokenRestricted", "slug": "istokenrestricted", "dll": "advapi32.dll", "category": "security-token", "status": "documented"},
  {"name": "CreateRestrictedToken", "slug": "createrestrictedtoken", "dll": "advapi32.dll", "category": "security-token", "status": "documented"},
  {"name": "LookupPrivilegeNameW", "slug": "lookupprivilegenamew", "dll": "advapi32.dll", "category": "security-token", "status": "documented"},
  {"name": "PrivilegeCheck", "slug": "privilegecheck", "dll": "advapi32.dll", "category": "security-token", "status": "documented"},
  {"name": "AdjustTokenGroups", "slug": "adjusttokengroups", "dll": "advapi32.dll", "category": "security-token", "status": "documented"},
  {"name": "GetUserProfileDirectoryW", "slug": "getuserprofiledirectoryw", "dll": "userenv.dll", "category": "security-token", "status": "documented"},
  {"name": "LoadUserProfileW", "slug": "loaduserprofilew", "dll": "userenv.dll", "category": "security-token", "status": "documented"},
  {"name": "UnloadUserProfile", "slug": "unloaduserprofile", "dll": "userenv.dll", "category": "security-token", "status": "documented"},
  {"name": "CreateDesktopW", "slug": "createdesktopw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "OpenDesktopW", "slug": "opendesktopw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "SetThreadDesktop", "slug": "setthreaddesktop", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "GetThreadDesktop", "slug": "getthreaddesktop", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "CreateWindowStationW", "slug": "createwindowstationw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "OpenWindowStationW", "slug": "openwindowstationw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "GetProcessWindowStation", "slug": "getprocesswindowstation", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "SetProcessWindowStation", "slug": "setprocesswindowstation", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "GetUserObjectInformationW", "slug": "getuserobjectinformationw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "SetUserObjectInformationW", "slug": "setuserobjectinformationw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "WTSQueryUserToken", "slug": "wtsqueryusertoken", "dll": "wtsapi32.dll", "category": "security-token", "status": "documented"},
  {"name": "WTSGetActiveConsoleSessionId", "slug": "wtsgetactiveconsolesessionid", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "ProcessIdToSessionId", "slug": "processidtosessionid", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "GetCurrentProcessorNumber", "slug": "getcurrentprocessornumber", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "QueryFullProcessImageNameW", "slug": "queryfullprocessimagenamew", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "GetProcessImageFileNameW", "slug": "getprocessimagefilenamew", "dll": "psapi.dll", "category": "process-thread", "status": "documented"},
  {"name": "GetModuleInformation", "slug": "getmoduleinformation", "dll": "psapi.dll", "category": "process-thread", "status": "documented"},
  {"name": "GetProcessMemoryInfo", "slug": "getprocessmemoryinfo", "dll": "psapi.dll", "category": "process-thread", "status": "documented"},
  {"name": "GetProcessHandleCount", "slug": "getprocesshandlecount", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "GetGuiResources", "slug": "getguiresources", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "IsProcessInJob", "slug": "isprocessinjob", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "AssignProcessToJobObject", "slug": "assignprocesstojobobject", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "CreateJobObjectW", "slug": "createjobobjectw", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "SetInformationJobObject", "slug": "setinformationjobobject", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "QueryInformationJobObject", "slug": "queryinformationjobobject", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "TerminateJobObject", "slug": "terminatejobobject", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "OpenJobObjectW", "slug": "openjobobjectw", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "AddDllDirectory", "slug": "adddlldirectory", "dll": "kernel32.dll", "category": "dll-loader", "status": "documented"},
  {"name": "BitBlt", "slug": "bitblt", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "CancelIoEx", "slug": "cancelioex", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "CompareFileTime", "slug": "comparefiletime", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "CreateCompatibleBitmap", "slug": "createcompatiblebitmap", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "CreateCompatibleDC", "slug": "createcompatibledc", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "CreateDIBSection", "slug": "createdibsection", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "CreateFontW", "slug": "createfontw", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "CreateIoCompletionPort", "slug": "createiocompletionport", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "CreateMailslotW", "slug": "createmailslotw", "dll": "kernel32.dll", "category": "pipe-ipc", "status": "documented"},
  {"name": "CreatePen", "slug": "createpen", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "CreateSolidBrush", "slug": "createsolidbrush", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "DeleteDC", "slug": "deletedc", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "DeleteObject", "slug": "deleteobject", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "DosDateTimeToFileTime", "slug": "dosdatetimetofiletime", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "DrawTextW", "slug": "drawtextw", "dll": "user32.dll", "category": "gdi", "status": "documented"},
  {"name": "DuplicateHandle", "slug": "duplicatehandle", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "Ellipse", "slug": "ellipse", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "FileTimeToSystemTime", "slug": "filetimetosystemtime", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "FillRect", "slug": "fillrect", "dll": "user32.dll", "category": "gdi", "status": "documented"},
  {"name": "FrameRect", "slug": "framerect", "dll": "user32.dll", "category": "gdi", "status": "documented"},
  {"name": "GetClientRect", "slug": "getclientrect", "dll": "user32.dll", "category": "gdi", "status": "documented"},
  {"name": "GetDIBits", "slug": "getdibits", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "GetFileInformationByHandle", "slug": "getfileinformationbyhandle", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "GetFileType", "slug": "getfiletype", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "GetHandleInformation", "slug": "gethandleinformation", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "GetLocalTime", "slug": "getlocaltime", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "GetMailslotInfo", "slug": "getmailslotinfo", "dll": "kernel32.dll", "category": "pipe-ipc", "status": "documented"},
  {"name": "GetNamedPipeInfo", "slug": "getnamedpipeinfo", "dll": "kernel32.dll", "category": "pipe-ipc", "status": "documented"},
  {"name": "GetObjectW", "slug": "getobjectw", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "GetOverlappedResult", "slug": "getoverlappedresult", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "GetPixel", "slug": "getpixel", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "GetQueuedCompletionStatus", "slug": "getqueuedcompletionstatus", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "GetStockObject", "slug": "getstockobject", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "GetSystemTimeAsFileTime", "slug": "getsystemtimeasfiletime", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "GetTextMetricsW", "slug": "gettextmetricsw", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "GetTimeZoneInformation", "slug": "gettimezoneinformation", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "GetWindowRect", "slug": "getwindowrect", "dll": "user32.dll", "category": "gdi", "status": "documented"},
  {"name": "InvalidateRect", "slug": "invalidaterect", "dll": "user32.dll", "category": "gdi", "status": "documented"},
  {"name": "LineTo", "slug": "lineto", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "MoveToEx", "slug": "movetoex", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "NtAdjustPrivilegesToken", "slug": "ntadjustprivilegestoken", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtAlertThread", "slug": "ntalertthread", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtCallbackReturn", "slug": "ntcallbackreturn", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtContinue", "slug": "ntcontinue", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtCreateEvent", "slug": "ntcreateevent", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtCreateMutant", "slug": "ntcreatemutant", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtCreateSemaphore", "slug": "ntcreatesemaphore", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtDelayExecution", "slug": "ntdelayexecution", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtDeviceIoControlFile", "slug": "ntdeviceiocontrolfile", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "NtFsControlFile", "slug": "ntfscontrolfile", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "NtGetCurrentProcessorNumber", "slug": "ntgetcurrentprocessornumber", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtOpenProcessToken", "slug": "ntopenprocesstoken", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtQueryDirectoryFile", "slug": "ntquerydirectoryfile", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "NtQueryInformationFile", "slug": "ntqueryinformationfile", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "NtQueryInformationToken", "slug": "ntqueryinformationtoken", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtQueryPerformanceCounter", "slug": "ntqueryperformancecounter", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtQuerySystemTime", "slug": "ntquerysystemtime", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtQueryVolumeInformationFile", "slug": "ntqueryvolumeinformationfile", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "NtRaiseException", "slug": "ntraiseexception", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtReleaseMutant", "slug": "ntreleasemutant", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtReleaseSemaphore", "slug": "ntreleasesemaphore", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtSetEvent", "slug": "ntsetevent", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtSetInformationFile", "slug": "ntsetinformationfile", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "NtSetInformationThread", "slug": "ntsetinformationthread", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtSetSystemTime", "slug": "ntsetsystemtime", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtTestAlert", "slug": "nttestalert", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "NtYieldExecution", "slug": "ntyieldexecution", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "PatBlt", "slug": "patblt", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "PeekNamedPipe", "slug": "peeknamedpipe", "dll": "kernel32.dll", "category": "pipe-ipc", "status": "documented"},
  {"name": "PostQueuedCompletionStatus", "slug": "postqueuedcompletionstatus", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "ReadFileEx", "slug": "readfileex", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "Rectangle", "slug": "rectangle", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "RtlCompareUnicodeString", "slug": "rtlcompareunicodestring", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "RtlCreateUserThread", "slug": "rtlcreateuserthread", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "RtlExitUserThread", "slug": "rtlexituserthread", "dll": "ntdll.dll", "category": "nt-process-thread", "status": "undocumented"},
  {"name": "RtlFreeAnsiString", "slug": "rtlfreeansistring", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "RtlGetVersion", "slug": "rtlgetversion", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "RtlHashUnicodeString", "slug": "rtlhashunicodestring", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "RtlImageDirectoryEntryToData", "slug": "rtlimagedirectoryentrytodata", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "RtlImageNtHeader", "slug": "rtlimagentheader", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "RtlInitUnicodeString", "slug": "rtlinitunicodestring", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "RtlPcToFileHeader", "slug": "rtlpctofileheader", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "RtlUnicodeStringToAnsiString", "slug": "rtlunicodestringtoansistring", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "RtlUpcaseUnicodeString", "slug": "rtlupcaseunicodestring", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "RtlVerifyVersionInfo", "slug": "rtlverifyversioninfo", "dll": "ntdll.dll", "category": "nt-memory-file-section", "status": "undocumented"},
  {"name": "SelectObject", "slug": "selectobject", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "SetBkMode", "slug": "setbkmode", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "SetDIBits", "slug": "setdibits", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "SetDllDirectoryW", "slug": "setdlldirectoryw", "dll": "kernel32.dll", "category": "dll-loader", "status": "documented"},
  {"name": "SetFileInformationByHandle", "slug": "setfileinformationbyhandle", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "SetHandleInformation", "slug": "sethandleinformation", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "SetLocalTime", "slug": "setlocaltime", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "SetMailslotInfo", "slug": "setmailslotinfo", "dll": "kernel32.dll", "category": "pipe-ipc", "status": "documented"},
  {"name": "SetPixel", "slug": "setpixel", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "SetTextColor", "slug": "settextcolor", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "StretchBlt", "slug": "stretchblt", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "SystemTimeToFileTime", "slug": "systemtimetofiletime", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "TextOutW", "slug": "textoutw", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "WriteFileEx", "slug": "writefileex", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "WinHttpOpenRequest", "slug": "winhttpopenrequest", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpReceiveResponse", "slug": "winhttpreceiveresponse", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpReadData", "slug": "winhttpreaddata", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpReadDataEx", "slug": "winhttpreaddataex", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpWriteData", "slug": "winhttpwritedata", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpQueryHeaders", "slug": "winhttpqueryheaders", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpQueryDataAvailable", "slug": "winhttpquerydataavailable", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpSetOption", "slug": "winhttpsetoption", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpQueryOption", "slug": "winhttpqueryoption", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpSetCredentials", "slug": "winhttpsetcredentials", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpAddRequestHeaders", "slug": "winhttpaddrequestheaders", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpCloseHandle", "slug": "winhttpclosehandle", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpCheckPlatform", "slug": "winhttpcheckplatform", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpCrackUrl", "slug": "winhttpcrackurl", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpCreateUrl", "slug": "winhttpcreateurl", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpGetProxyForUrl", "slug": "winhttpgetproxyforurl", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpGetIEProxyConfigForCurrentUser", "slug": "winhttpgetieproxyconfigforcurrentuser", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpSetTimeouts", "slug": "winhttpsettimeouts", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpSetStatusCallback", "slug": "winhttpsetstatuscallback", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpTimeFromSystemTime", "slug": "winhttptimefromsystemtime", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpTimeToSystemTime", "slug": "winhttptimetosystemtime", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpDetectAutoProxyConfigUrl", "slug": "winhttpdetectautoproxyconfigurl", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpGetDefaultProxyConfiguration", "slug": "winhttpgetdefaultproxyconfiguration", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "WinHttpResetAutoProxy", "slug": "winhttpresetautoproxy", "dll": "winhttp.dll", "category": "network", "status": "documented"},
  {"name": "AllocConsole", "slug": "allocconsole", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "AppendMenuW", "slug": "appendmenuw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "AttachConsole", "slug": "attachconsole", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "BackupEventLogW", "slug": "backupeventlogw", "dll": "advapi32.dll", "category": "event-log", "status": "documented"},
  {"name": "ClearEventLogW", "slug": "cleareventlogw", "dll": "advapi32.dll", "category": "event-log", "status": "documented"},
  {"name": "ClientToScreen", "slug": "clienttoscreen", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "CloseClipboard", "slug": "closeclipboard", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "CreateMenu", "slug": "createmenu", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "CreatePopupMenu", "slug": "createpopupmenu", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "DeregisterEventSource", "slug": "deregistereventsource", "dll": "advapi32.dll", "category": "event-log", "status": "documented"},
  {"name": "DestroyMenu", "slug": "destroymenu", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "DialogBoxParamW", "slug": "dialogboxparamw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "EmptyClipboard", "slug": "emptyclipboard", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "EnableWindow", "slug": "enablewindow", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "EndDialog", "slug": "enddialog", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "EvtQuery", "slug": "evtquery", "dll": "wevtapi.dll", "category": "event-log", "status": "documented"},
  {"name": "EvtRender", "slug": "evtrender", "dll": "wevtapi.dll", "category": "event-log", "status": "documented"},
  {"name": "FillConsoleOutputCharacterW", "slug": "fillconsoleoutputcharacterw", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "FreeConsole", "slug": "freeconsole", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "GenerateConsoleCtrlEvent", "slug": "generateconsolectrlevent", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "GetClipboardData", "slug": "getclipboarddata", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "GetConsoleCP", "slug": "getconsolecp", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "GetConsoleMode", "slug": "getconsolemode", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "GetConsoleScreenBufferInfo", "slug": "getconsolescreenbufferinfo", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "GetConsoleTitleW", "slug": "getconsoletitlew", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "GetConsoleWindow", "slug": "getconsolewindow", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "GetDesktopWindow", "slug": "getdesktopwindow", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "GetDlgItem", "slug": "getdlgitem", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "GetDlgItemTextW", "slug": "getdlgitemtextw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "GetFocus", "slug": "getfocus", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "GetNumberOfEventLogRecords", "slug": "getnumberofeventlogrecords", "dll": "advapi32.dll", "category": "event-log", "status": "documented"},
  {"name": "GetStdHandle", "slug": "getstdhandle", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "GetWindowLongPtrW", "slug": "getwindowlongptrw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "IsClipboardFormatAvailable", "slug": "isclipboardformatavailable", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "IsWindowVisible", "slug": "iswindowvisible", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "LoadImageW", "slug": "loadimagew", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "MessageBoxIndirectW", "slug": "messageboxindirectw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "MoveWindow", "slug": "movewindow", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "OpenClipboard", "slug": "openclipboard", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "OpenEventLogW", "slug": "openeventlogw", "dll": "advapi32.dll", "category": "event-log", "status": "documented"},
  {"name": "ReadConsoleW", "slug": "readconsolew", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "ReadEventLogW", "slug": "readeventlogw", "dll": "advapi32.dll", "category": "event-log", "status": "documented"},
  {"name": "RegisterClipboardFormatW", "slug": "registerclipboardformatw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "RegisterEventSourceW", "slug": "registereventsourcew", "dll": "advapi32.dll", "category": "event-log", "status": "documented"},
  {"name": "ReportEventW", "slug": "reporteventw", "dll": "advapi32.dll", "category": "event-log", "status": "documented"},
  {"name": "ScreenToClient", "slug": "screentoclient", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "SetClipboardData", "slug": "setclipboarddata", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "SetConsoleCtrlHandler", "slug": "setconsolectrlhandler", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "SetConsoleCursorPosition", "slug": "setconsolecursorposition", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "SetConsoleMode", "slug": "setconsolemode", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "SetConsoleOutputCP", "slug": "setconsoleoutputcp", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "SetConsoleTextAttribute", "slug": "setconsoletextattribute", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "SetConsoleTitleW", "slug": "setconsoletitlew", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "SetDlgItemTextW", "slug": "setdlgitemtextw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "SetFocus", "slug": "setfocus", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "SetStdHandle", "slug": "setstdhandle", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "SetWindowLongPtrW", "slug": "setwindowlongptrw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "SetWindowPos", "slug": "setwindowpos", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "TrackPopupMenu", "slug": "trackpopupmenu", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "WriteConsoleW", "slug": "writeconsolew", "dll": "kernel32.dll", "category": "console", "status": "documented"},
  {"name": "ConvertInterfaceLuidToNameW", "slug": "convertinterfaceluidtonamew", "dll": "iphlpapi.dll", "category": "network", "status": "documented"},
  {"name": "CopyFileExW", "slug": "copyfileexw", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "CreateSymbolicLinkW", "slug": "createsymboliclinkw", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "EmptyWorkingSet", "slug": "emptyworkingset", "dll": "psapi.dll", "category": "system-info", "status": "documented"},
  {"name": "ExitProcess", "slug": "exitprocess", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "FindFirstFileExW", "slug": "findfirstfileexw", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "GetAdaptersAddresses", "slug": "getadaptersaddresses", "dll": "iphlpapi.dll", "category": "network", "status": "documented"},
  {"name": "GetAdaptersInfo", "slug": "getadaptersinfo", "dll": "iphlpapi.dll", "category": "network", "status": "documented"},
  {"name": "GetBestRoute", "slug": "getbestroute", "dll": "iphlpapi.dll", "category": "network", "status": "documented"},
  {"name": "GetCommandLineW", "slug": "getcommandlinew", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "GetCurrentDirectoryW", "slug": "getcurrentdirectoryw", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "GetDiskFreeSpaceExW", "slug": "getdiskfreespaceexw", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "GetExitCodeThread", "slug": "getexitcodethread", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "GetExtendedTcpTable", "slug": "getextendedtcptable", "dll": "iphlpapi.dll", "category": "network", "status": "documented"},
  {"name": "GetFileAttributesExW", "slug": "getfileattributesexw", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "GetFileTime", "slug": "getfiletime", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "GetFullPathNameW", "slug": "getfullpathnamew", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "GetIfTable", "slug": "getiftable", "dll": "iphlpapi.dll", "category": "network", "status": "documented"},
  {"name": "GetLogicalDriveStringsW", "slug": "getlogicaldrivestringsw", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "GetModuleFileNameExW", "slug": "getmodulefilenameexw", "dll": "psapi.dll", "category": "system-info", "status": "documented"},
  {"name": "GetNetworkParams", "slug": "getnetworkparams", "dll": "iphlpapi.dll", "category": "network", "status": "documented"},
  {"name": "GetShortPathNameW", "slug": "getshortpathnamew", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "GetStartupInfoW", "slug": "getstartupinfow", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "GetTcpTable", "slug": "gettcptable", "dll": "iphlpapi.dll", "category": "network", "status": "documented"},
  {"name": "GetUdpTable", "slug": "getudptable", "dll": "iphlpapi.dll", "category": "network", "status": "documented"},
  {"name": "GetVolumeInformationW", "slug": "getvolumeinformationw", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "IcmpCreateFile", "slug": "icmpcreatefile", "dll": "iphlpapi.dll", "category": "network", "status": "documented"},
  {"name": "IcmpSendEcho", "slug": "icmpsendecho", "dll": "iphlpapi.dll", "category": "network", "status": "documented"},
  {"name": "MoveFileW", "slug": "movefilew", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "MsgWaitForMultipleObjects", "slug": "msgwaitformultipleobjects", "dll": "user32.dll", "category": "process-thread", "status": "documented"},
  {"name": "NotifyAddrChange", "slug": "notifyaddrchange", "dll": "iphlpapi.dll", "category": "network", "status": "documented"},
  {"name": "QueryWorkingSet", "slug": "queryworkingset", "dll": "psapi.dll", "category": "system-info", "status": "documented"},
  {"name": "ReplaceFileW", "slug": "replacefilew", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "SearchPathW", "slug": "searchpathw", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "SetCurrentDirectoryW", "slug": "setcurrentdirectoryw", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "SetFileTime", "slug": "setfiletime", "dll": "kernel32.dll", "category": "file-io", "status": "documented"},
  {"name": "SignalObjectAndWait", "slug": "signalobjectandwait", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "WaitForMultipleObjectsEx", "slug": "waitformultipleobjectsex", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "WaitForSingleObjectEx", "slug": "waitforsingleobjectex", "dll": "kernel32.dll", "category": "process-thread", "status": "documented"},
  {"name": "WTSEnumerateSessionsW", "slug": "wtsenumeratesessionsw", "dll": "wtsapi32.dll", "category": "system-info", "status": "documented"},
  {"name": "WTSQuerySessionInformationW", "slug": "wtsquerysessioninformationw", "dll": "wtsapi32.dll", "category": "system-info", "status": "documented"},
  {"name": "WTSSendMessageW", "slug": "wtssendmessagew", "dll": "wtsapi32.dll", "category": "system-info", "status": "documented"},
  {"name": "EnumDesktopsW", "slug": "enumdesktopsw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "EnumDesktopWindows", "slug": "enumdesktopwindows", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "EnumThreadWindows", "slug": "enumthreadwindows", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "EnumChildWindows", "slug": "enumchildwindows", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "EnumWindowStationsW", "slug": "enumwindowstationsw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "EnumFontsW", "slug": "enumfontsw", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "EnumFontFamiliesExW", "slug": "enumfontfamiliesexw", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "EnumDisplayMonitors", "slug": "enumdisplaymonitors", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "EnumObjects", "slug": "enumobjects", "dll": "gdi32.dll", "category": "gdi", "status": "documented"},
  {"name": "EnumPropsExW", "slug": "enumpropsexw", "dll": "user32.dll", "category": "ui-user32", "status": "documented"},
  {"name": "EnumResourceTypesExW", "slug": "enumresourcetypesexw", "dll": "kernel32.dll", "category": "dll-loader", "status": "documented"},
  {"name": "EnumResourceNamesExW", "slug": "enumresourcenamesexw", "dll": "kernel32.dll", "category": "dll-loader", "status": "documented"},
  {"name": "EnumSystemCodePagesW", "slug": "enumsystemcodepagesw", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "EnumUILanguagesW", "slug": "enumuilanguagesw", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "EnumSystemLocalesEx", "slug": "enumsystemlocalesex", "dll": "kernel32.dll", "category": "system-info", "status": "documented"},
  {"name": "EnumCalendarInfoExW", "slug": "enumcalendarinfoexw", "dll": "kernel32.dll", "category": "system-info", "status": "documented"}
];

export const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));
export const catalogBySlug = new Map(catalog.map((e) => [e.slug, e]));
