#!/usr/bin/env node
// add-sal.mjs — add a SAL-style "Direction" column to the Parameter table of
// every API page (src/content/api/*.md + src/content/api-en/*.md).
//
// Why: for a beginner the #1 confusion in a WinAPI prototype is not the type,
// it is the direction — "do I fill this in before the call, or does Windows
// fill it in for me?"  [in] = you give a filled box, [out] = you give an
// empty box and Windows fills it, [in, out] = both, [optional] = NULL is OK,
// [reserved] = pass NULL/0 and don't touch it.
//
// How direction is decided (conservative, evidence-based):
//   1. OVERRIDES below — hand-checked WinAPI conventions for tricky params.
//   2. Explicit markers already in the Meaning text: (OUT), [in/out],
//      "on input ... on output", Myanmar "ဝင် ... ထွက်", etc.
//   3. Type: const pointers (LPCWSTR, PCWSTR, const T*) are [in]; scalars,
//      handles and flags are [in]; callback pointers are [in].
//   4. Pointer params need evidence: parameter-name conventions
//      (phToken, lpNumberOfBytesRead, ReturnLength, pbOutput, lpcbData...),
//      Meaning cues in English AND Myanmar (receives / written into /
//      ပြန်ပြော / လက်ခံမယ့် buffer ...), and the API verb (Get*/Query* buffer
//      is [out], Set*/Write* buffer is [in]).
//   5. [optional] only with evidence: "NULL if not needed", "normally NULL",
//      "NULL ဆိုရင် ...", security-attributes / overlapped conventions, etc.
//      Negations ("you cannot pass NULL") cancel it.
//
// Myanmar and English pages for the same API share one decision (evidence is
// merged from both languages) so the two sites never disagree.
//
// Idempotent: an existing Direction column is dropped and recomputed, so
// re-running never duplicates it and rule fixes propagate. Only the FIRST
// table under "## Parameters" is touched (value/field sub-tables below it
// are left alone). Pages with no parameter table are skipped.
//
// Usage:  node scripts/add-sal.mjs [--check] [--verbose]
//   --check    dry run: print counts + decisions, write nothing
//   --verbose  also print every pointer decision + low-evidence list

import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIRS = ['src/content/api', 'src/content/api-en'];
const CHECK = process.argv.includes('--check');
const VERBOSE = process.argv.includes('--verbose');

// ---------------------------------------------------------------- overrides
// 'api:param' (lowercase) -> direction, suffix '?' = also [optional].
// Hand-checked against real SAL annotations / documented behaviour.
const OVERRIDES = {
  // file I/O core (the guide's examples)
  'readfile:lpbuffer': 'out', 'readfile:lpnumberofbytesread': 'out?',
  'readfile:lpoverlapped': 'inout?',
  'writefile:lpnumberofbyteswritten': 'out?', 'writefile:lpoverlapped': 'inout?',
  'readfileex:lpbuffer': 'out', 'readfileex:lpoverlapped': 'inout',
  'writefileex:lpoverlapped': 'inout',
  'readprocessmemory:lpbuffer': 'out', 'readprocessmemory:lpnumberofbytesread': 'out?',
  'writeprocessmemory:lpnumberofbyteswritten': 'out?',
  'deviceiocontrol:lpinbuffer / ninbuffersize': 'in?',
  'deviceiocontrol:lpoutbuffer / noutbuffersize': 'inout?', // out buffer + in size
  'deviceiocontrol:lpbytesreturned': 'out', 'deviceiocontrol:lpoverlapped': 'inout?',
  'ntdeviceiocontrolfile:outputbuffer / outputbufferlength': 'inout',
  'ntfscontrolfile:outputbuffer / outputbufferlength': 'inout',
  'ntfscontrolfile:inputbuffer / inputbufferlength': 'in?',
  'cancelioex:lpoverlapped': 'in?', 'getoverlappedresult:lpoverlapped': 'in',
  'getoverlappedresult:lpnumberofbytestransferred': 'out',
  'lockfileex:lpoverlapped': 'in', 'unlockfileex:lpoverlapped': 'in',
  'postqueuedcompletionstatus:lpoverlapped': 'in?',
  'getqueuedcompletionstatus:lpoverlapped': 'out',
  'getqueuedcompletionstatus:lpcompletionkey': 'out',
  'getqueuedcompletionstatus:lpnumberofbytestransferred': 'out',
  'connectnamedpipe:lpoverlapped': 'inout?',
  'transactnamedpipe:lpinbuffer': 'in', 'transactnamedpipe:lpoutbuffer': 'out',
  'transactnamedpipe:lpbytesread': 'out', 'transactnamedpipe:lpoverlapped': 'inout?',
  'callnamedpipew:lpinbuffer': 'in', 'callnamedpipew:lpoutbuffer': 'out',
  'callnamedpipew:lpbytesread': 'out',
  'peeknamedpipe:lpbuffer': 'out?', 'peeknamedpipe:lpbytesread': 'out?',
  'peeknamedpipe:lptotalbytesavail': 'out?', 'peeknamedpipe:lpbytesleftthismessage': 'out?',
  // registry
  'regqueryvalueexw:lpvaluename': 'in?', 'regqueryvalueexw:lptype': 'out?',
  'regqueryvalueexw:lpdata': 'out?', 'regqueryvalueexw:lpcbdata': 'inout?',
  'regenumvaluew:lpvaluename': 'out', 'regenumvaluew:lpcchvaluename': 'inout',
  'regenumvaluew:lptype': 'out?', 'regenumvaluew:lpdata': 'out?',
  'regenumvaluew:lpcbdata': 'inout?',
  'regenumkeyexw:lpname': 'out', 'regenumkeyexw:lpcchname': 'inout',
  'regenumkeyexw:lpclass': 'out?', 'regenumkeyexw:lpcchclass': 'inout?',
  'regenumkeyexw:lpftlastwritetime': 'out?',
  'regcreatekeyexw:lpclass': 'in?', 'regcreatekeyexw:phkresult': 'out',
  'regcreatekeyexw:lpdwdisposition': 'out?', 'regopenkeyexw:phkresult': 'out',
  // process creation: command line may be modified by Windows
  'createprocessw:lpcommandline': 'inout?', 'createprocessasuserw:lpcommandline': 'inout?',
  'createprocesswithlogonw:lpcommandline': 'inout?',
  'createprocesswithtokenw:lpcommandline': 'inout?',
  'createprocessw:lpprocessinformation': 'out', 'createprocessasuserw:lpprocessinformation': 'out',
  'createprocesswithlogonw:lpprocessinformation': 'out',
  'createprocesswithtokenw:lpprocessinformation': 'out',
  'createenvironmentblock:lpenvironment': 'out',
  'logonuserw:lpszusername': 'in', 'createprocesswithlogonw:lpusername': 'in',
  // struct preset-then-filled => [in, out]
  'getthreadcontext:lpcontext': 'inout', 'ntgetcontextthread:context': 'inout',
  'getversionexw:lpversioninfo': 'inout', 'rtlgetversion:versioninformation': 'inout',
  'globalmemorystatusex:lpbuffer': 'inout',
  'module32firstw:lpme': 'inout', 'module32nextw:lpme': 'inout',
  'process32firstw:lppe': 'inout', 'process32nextw:lppe': 'inout',
  'getdibits:lpbmi': 'inout', 'getdibits:lpvbits': 'out?',
  'loaduserprofilew:lpprofileinfo': 'inout', 'shellexecuteexw:pexecinfo': 'inout',
  'drawtextw:lprc': 'inout', 'privilegecheck:requiredprivileges': 'inout',
  'ntcreateuserprocess:createinfo': 'inout',
  'rtlupcaseunicodestring:destinationstring': 'inout',
  'rtlunicodestringtoansistring:destinationstring': 'inout',
  'rtlfreeansistring:ansistring': 'inout',
  // locks: the object itself is mutated
  'initializecriticalsection:lpcriticalsection': 'out',
  'entercriticalsection:lpcriticalsection': 'inout',
  'leavecriticalsection:lpcriticalsection': 'inout',
  'deletecriticalsection:lpcriticalsection': 'inout',
  'initializesrwlock:srwlock': 'out', 'acquiresrwlockexclusive:srwlock': 'inout',
  'releasesrwlockexclusive:srwlock': 'inout',
  // crypto in-place / IV mutation / object buffers
  'cryptencrypt:pbdata': 'inout?', 'cryptdecrypt:pbdata': 'inout',
  'cryptencrypt:pdwdatalen': 'inout', 'cryptdecrypt:pdwdatalen': 'inout',
  'bcryptencrypt:pbiv': 'inout', 'bcryptdecrypt:pbiv': 'inout',
  'bcryptcreatehash:pbhashobject': 'out?', 'bcryptgeneratesymmetrickey:pbkeyobject': 'out?',
  'bcryptcreatehash:pbsecret': 'in?', 'bcrypthash:pbsecret': 'in?',
  // sockets
  'accept:addr': 'out?', 'accept:addrlen': 'inout?',
  'bind:name': 'in', 'connect:name': 'in',
  'getpeername:name': 'out', 'getpeername:namelen': 'inout',
  'getsockname:name': 'out', 'getsockname:namelen': 'inout',
  'getsockopt:optval': 'out', 'getsockopt:optlen': 'inout',
  'gethostname:name': 'out', 'recv:buf': 'out',
  'select:readfds': 'inout?', 'select:writefds': 'inout?', 'select:exceptfds': 'inout?',
  'getaddrinfo:hints': 'in', 'getaddrinfo:res': 'out',
  'getaddrinfo:nodename': 'in?', 'getaddrinfo:servname': 'in',
  'wsarecv:lpbuffers': 'inout', 'wsarecv:lpflags': 'inout',
  'wsarecv:lpnumberofbytesrecvd': 'out?', 'wsasend:lpbuffers': 'in',
  'wsasend:lpnumberofbytessent': 'out?',
  'wsarecv:lpoverlapped': 'inout?', 'wsasend:lpoverlapped': 'inout?',
  'wsaioctl:lpvinbuffer': 'in?', 'wsaioctl:lpvoutbuffer': 'out?',
  'wsaioctl:lpcbbytesreturned': 'out', 'wsaioctl:lpoverlapped': 'inout?',
  'wsaconnect:lpcallerdata': 'in?', 'wsaconnect:lpcalleedata': 'out?',
  'wsaconnect:lpsqos': 'in?', 'wsaconnect:lpgqos': 'in?',
  'wsapoll:fdarray': 'inout', 'wsawaitformultipleevents:lphevents': 'in',
  // NT virtual memory: address/size rounded and written back
  'ntallocatevirtualmemory:baseaddress': 'inout?',
  'ntallocatevirtualmemory:regionsize': 'inout',
  'ntmapviewofsection:baseaddress': 'inout?', 'ntmapviewofsection:viewsize': 'inout',
  'ntmapviewofsection:sectionoffset': 'in?',
  'ntfreevirtualmemory:baseaddress': 'inout', 'ntfreevirtualmemory:regionsize': 'inout',
  'ntprotectvirtualmemory:baseaddress': 'inout',
  'ntprotectvirtualmemory:regionsize': 'inout',
  'ntprotectvirtualmemory:oldprotect': 'out',
  'virtualprotect:lpfloldprotect': 'out', 'virtualprotectex:lpfloldprotect': 'out',
  // lookup family: same name, opposite direction depending on API
  'lookupaccountnamew:sid': 'out?', 'lookupaccountnamew:cbsid': 'inout',
  'lookupaccountnamew:referenceddomainname': 'out?',
  'lookupaccountnamew:cchreferenceddomainname': 'inout',
  'lookupaccountnamew:peuse': 'out',
  'lookupaccountsidw:sid': 'in', 'lookupaccountsidw:name': 'out?',
  'lookupaccountsidw:cchname': 'inout',
  'lookupaccountsidw:referenceddomainname': 'out?',
  'lookupaccountsidw:cchreferenceddomainname': 'inout',
  'lookupaccountsidw:peuse': 'out',
  'lookupprivilegenamew:lpluid': 'in', 'lookupprivilegenamew:lpname': 'out?',
  'lookupprivilegenamew:cchname': 'inout',
  'lookupprivilegevaluew:lpluid': 'out',
  // size-in / size-out pairs
  'getcomputernamew:nsize': 'inout', 'getusernamew:pcbbuffer': 'inout',
  'getuserprofiledirectoryw:lpcchsize': 'inout',
  'queryfullprocessimagenamew:lpdwsize': 'inout',
  'cryptbinarytostringw:pcchstring': 'inout',
  'cryptstringtobinaryw:pcbbinary': 'inout',
  'cryptstringtobinaryw:pdwskip': 'out?', 'cryptstringtobinaryw:pdwflags': 'out?',
  // misc hand-checked
  'enumservicesstatusexw:lpresumehandle': 'inout?',
  'enumservicesstatusexw:lpservicesreturned': 'out?',
  'changeserviceconfigw:lpdwtagid': 'out?', 'createservicew:lpdwtagid': 'out?',
  'controlservice:lpservicestatus': 'out', 'setservicestatus:lpservicestatus': 'in',
  'gettokeninformation:tokeninformation': 'out?',
  'gettokeninformation:returnlength': 'out',
  'ntqueryobject:returnlength': 'out?', 'ntquerysysteminformation:returnlength': 'out?',
  'ntqueryinformationtoken:returnlength': 'out?',
  'ntqueryperformancecounter:performancefrequency': 'out?',
  'rtlcreateuserthread:threadhandle': 'out?', 'rtlcreateuserthread:clientid': 'out?',
  'ntsetsystemtime:systemtime': 'in?', 'ntsetsystemtime:previoustime': 'out?',
  'certfindcertificateinstore:pprevcertcontext': 'in?',
  'messageboxw:lptext': 'in?', 'messageboxw:lpcaption': 'in?',
  'getenvironmentvariablew:lpbuffer': 'out?',
  'expandenvironmentstringsw:lpdst': 'out?',
  'getuserobjectinformationw:pvinfo': 'out?', 'getobjectw:pv': 'out?',
  'createdibsection:ppvbits': 'out', 'createdibsection:pbmi': 'in',
  'setdibits:lpbmi': 'in',
  'commandlinetoargvw:pnumargs': 'out',
  'shgetknownfolderpath:ppszpath': 'out',
  'getmodulehandleexw:phmodule': 'out',
  'formatmessagew:lpbuffer': 'out',
  'enumprocesses:lpidprocess': 'out', 'enumprocessmodules:lphmodule': 'out',
  'getmailslotinfo:lpmaxmessagesize': 'out?', 'getmailslotinfo:lpnextsize': 'out?',
  'getmailslotinfo:lpmessagecount': 'out?', 'getmailslotinfo:lpreadtimeout': 'out?',
  'getnamedpipeinfo:lpflags': 'out?', 'getnamedpipeinfo:lpoutbuffersize': 'out?',
  'getnamedpipeinfo:lpinbuffersize': 'out?', 'getnamedpipeinfo:lpmaxinstances': 'out?',
  'movetoex:lppt': 'out?', 'setfilepointerex:lpnewfilepointer': 'out?',
  'getwindowthreadprocessid:lpdwprocessid': 'out?',
  'createthread:lpthreadid': 'out?', 'createremotethread:lpthreadid': 'out?',
  'regenumkeyexw:lpclass / lpcchclass': 'inout?',
  'regenumvaluew:lpvaluename / lpcchvaluename': 'inout',
  'regenumvaluew:lpdata / lpcbdata': 'inout?',
  'formatmessagew:arguments': 'in?',
  'ntquerydirectoryfile:filename': 'in?',
  'ntcreatefile:objectattributes': 'in', 'ntopenfile:objectattributes': 'in',
  'ntopenprocess:objectattributes': 'in', 'ntopenthread:objectattributes': 'in',
  'adjusttokengroups:returnlength': 'out?',
  'getusernamew:lpbuffer': 'out?', 'getuserprofiledirectoryw:lpprofiledir': 'out?',
  'ncryptsignhash:pbsignature': 'out?',
  'winhttpqueryheaders:lpdwindex': 'inout?',
  'enumprocesses:lpcbneeded': 'out', 'enumprocessmodules:lpcbneeded': 'out',
};
// ------------------------------------------------------------- cue patterns
const INOUT_CUES = [
  /\(IN\/OUT\)|\[in\/out\]|IN:\s.*OUT:/i,
  /on (the way )?in\b.*on (the way )?out/i,
  /on input\b.*on output/i,
  /buffer size in\b.*\bout\b/i, /size \(in characters\) in\b/i,
  /desired format \(in\) \+ .* \(out\)/i,
  /ဝင်[^။]*ထွက်/, /အဝင်[^။]*အထွက်/,
];
const OUT_MARKER = /\(OUT\)|\[out\]/;
const IN_MARKER = /\(IN\)|\[in\]/;

const OUT_CUES = [
  /\breceives?\b/i, /\bwritten (in|into|to|back)\b/i, /\bput (in|into|back|here)\b/i,
  /\bplaced (here|into)\b/i, /\bfilled in\b/i, /\breturns? the (number|type|size|count)\b/i,
  /\bbuffer (for|to put|that receives|the .* (is|are) written)\b/i,
  /\bwhere .* is (written|put|returned)\b/i, /\banswer .* written\b/i,
  /\breports?\b/i, /\btells you\b/i, /\bresulting .* (placed|written)\b/i,
  /\bgoes into\b/i, /\bto receive\b/i, /\bis returned in\b/i,
  /\bwrites back\b/i, /\bwritten back\b/i, /\bput back here\b/i,
  // Myanmar: tells back / gives back / buffer to put into / buffer that receives
  /ပြန်ပြော/, /အဖြေ[^။]*(ပြန်ပေး|ထည့်|ရေး)/, /ထည့်ပေးမယ့်/, /ထည့်မယ့် buffer/,
  /လက်ခံမယ့်/, /ရေးထည့်/, /ရေးပေးမယ့်/, /ဖြည့်ပေးမယ့်/, /ပြန်ထွက်/,
  /ထည့်ဖို့ buffer/, /သိမ်းပေးမယ့်/, /ရလဒ်[^။]*ထည့်/,
];
const IN_CUES = [
  /\bdata to (send|write|hash|encrypt|sign)\b/i, /\bto (check|set|delete|free|convert)\b/i,
  /\bholding the (value|data)\b/i, /\bstruct (listing|holding)\b/i, /\blist of\b/i,
  /\byou want to send\b/i, /\bargument to (give|pass)\b/i, /\bfunction to call\b/i,
  /\bwhere the thread starts\b/i, /\bbuffer holding\b/i, /\bto give the\b/i,
  /ပေးရမယ့်/, /ပို့မယ့်/, /သတ်မှတ်ထားတဲ့/, /ထည့်ထားတဲ့/, /ဖြည့်ရမယ်/,
];

const OPTIONAL_CUES = [
  /\boptional\b/i, /\bmay be NULL\b/i, /\bcan be (left )?NULL\b/i,
  /\bNULL if (not needed|none|you|it|no)\b/i, /\bnormally (just )?NULL\b/i,
  /\bNULL means\b/i, /\bNULL for (a normal|GET|LocalSystem|your own|the current)\b/i,
  /\bNULL to (leave|ask|clear)\b/i, /\bNULL (gives|inherits|deletes|clears)\b/i,
  /\bNULL when using\b/i, /\bNULL on the first call\b/i, /\bcan pass NULL\b/i,
  /\bpass NULL\b/i, /\bNULL is allowed\b/i, /\bif not needed\b/i,
  /\bNULL \/ 0\b/i, /\bwith NULL\b/i, /\bNULL = /i, /\bNULL,? or\b/i,
  /\bonly if .* needed\b/i, /\bNULL if not\b/i, /\bNULL means your own\b/i,
  /\botherwise NULL\b/i, /\bNULL waits\b/i, /\bNULL if none\b/i,
  /\bNULL\/\"\"\b/, /\bleft NULL\b/i, /\bNULL to use\b/i, /\bNULL for default\b/i,
  // Myanmar: "if NULL ...", "normally NULL", "NULL if not needed", "may give NULL"
  /NULL ဆိုရင်/, /NULL ဆို/, /NULL ပေးရင်/, /NULL ပေးလို့/, /ပုံမှန်(ဆို)? ?NULL/,
  /မလိုရင် NULL/, /NULL ထားလို့/, /NULL ပေးထား/, /မပေးချင်ရင်/, /NULL နဲ့ဆို/,
  /NULL ဖြစ်ရင်/, /NULL ပေးမှ/, /NULL ပဲထား(လို့|ရင်)/,
];
const NOT_OPTIONAL = [
  /cannot pass NULL/i, /must not be NULL/i, /NULL is not allowed/i,
  /you cannot pass NULL/i, /must be given/i, /NULL ပေးလို့မရ/, /NULL မဖြစ်ရ/,
  /မဖြစ်မနေ ပေးရတယ်/,
];

// --------------------------------------------------------------- type logic
const CONST_TYPES = new Set([
  'LPCVOID', 'LPCWSTR', 'LPCSTR', 'LPCCH', 'LPCWCH', 'PCWSTR', 'PCSTR',
  'PCVOID', 'PCUNICODE_STRING', 'PCANSI_STRING', 'PCH', 'PCCH',
]);
const CALLBACK = /ROUTINE|FUNC|HANDLER|APC|COMPLETION|ENUMPROC|WNDPROC|HOOKPROC/i;

function typeInfo(type, name) {
  const t = (type || '').trim();
  const first = t.split('/')[0].trim(); // combined rows: "LPVOID / DWORD"
  const isConst = CONST_TYPES.has(first) || /^const\b/i.test(first);
  let pointer = false;
  if (first.includes('*')) pointer = true;
  else if (/^LP[A-Z]/.test(first) && first !== 'LPARAM') pointer = true;
  else if (/^P[A-Z][A-Z0-9_]*$/.test(first) && !/INFOCLASS$|_CLASS$/.test(first)) pointer = true; // PHANDLE, PSID, PVOID... (not PROCESSINFOCLASS)
  else if (/^(PWSTR|PSTR|PBYTE|PCHAR|LPWCH|LPCH)$/.test(first)) pointer = true;
  else if (!t || t === '?') {
    // no type column and prototype parse failed: guess from the name
    pointer = /^(lp|pb|ph|pp|psz|p[A-Z])/.test(name) && !/^lp(Param|aram)/.test(name);
  }
  const callback = CALLBACK.test(first);
  const handleish = /^(H[A-Z]+|HANDLE|SOCKET|.*_HANDLE)$/.test(first);
  return { pointer, isConst, callback, handleish, type: first };
}

// --------------------------------------------------------------- name logic
const OUT_NAMES = [
  /^ph[A-Z]/, /^pph/, /^lp(NumberOfBytes|Bytes|ThreadId|ExitCode|ResumeHandle)/,
  /^ReturnLength$/i, /^(lp)?Previous(State|Count|SuspendCount|Time)$/, /^Destination$/,
  /^pb(Output|DerivedKey)$/, /^lpOutBuffer$/, /^OutputBuffer$/,
  /^lpProcessInformation$/, /^lpFindFileData$/, /^DestinationString$/,
  /^IoStatusBlock$/, /^lpTargetHandle$/, /^phkResult$/, /^ppvBits$/,
  /^ppszPath$/, /^pNumArgs$/, /^pSessionId$/, /^pdwHandleCount$/,
  /^peUse$/, /^pfResult$/, /^IsMember$/, /^Wow64Process$/,
  /^lpcbNeeded$/, /^pcbBytesNeeded$/, /^pcbResult$/, /^lpBytesReturned$/,
  /^lpServicesReturned$/, /^lpTotalBytesAvail$/, /^lpBytesLeftThisMessage$/,
  /^NumberOfBytes(Read|Written)$/, /^lpflOldProtect$/, /^OldProtect$/,
  /^lpNewFilePointer$/, /^lppt$/, /^lpdwDisposition$/, /^lpThreadId$/,
  /^ProcedureAddress$/, /^BaseOfImage$/, /^HashValue$/, /^NewTokenHandle$/,
  /^DuplicateTokenHandle$/, /^TargetHandle$/,
];
const INOUT_NAMES = [
  /^(lpcbData|lpcchName|lpcchSize|cch[A-Z]\w*|cbSid|pcbBuffer|lpdwSize)$/,
  /^(namelen|optlen|addrlen|pdwDataLen|pcbBinary|pcchString)$/,
  /^lpOverlapped$/, /^lpResumeHandle$/,
];
const IN_NAMES = [
  /Attributes$/, /^ObjectAttributes$/, /^lpStartupInfo$/, /^lpParameter$/,
  /^lpParam$/, /^Argument$/, /^ApcContext$/, /^lpStartAddress$/,
  /^StartRoutine$/, /^lpInBuffer$/, /^InputBuffer$/, /^pbInput$/,
  /^pPaddingInfo$/, /^NewState$/, /^SidToCheck$/, /^lpBaseAddress$/,
  /^lpAddress$/, /^ClientId$/, /^lpEnvironment$/, /^lpCommandLine$/,
  /^hints$/, /^lpHandlerProc$/, /^pfnAPC$/, /^ApcRoutine$/,
  /^BaseAddress$/, /^Base$/, /^pb(Password|Salt|Secret|Hash|HashValue)$/,
  /^(SearchPath|DllName|DllCharacteristics|AttributeList|ProcessParameters)$/,
  /^(DelayInterval|ExceptionRecord|ByteOffset|Timeout|AllocationSize)$/,
  /^(MaximumSize|EaBuffer|VersionInfo|Parameter|Context)$/,
  /^(SidsToDisable|SidsToRestrict|PrivilegesToDelete)$/,
  /^(lpProtocolInfo|lpServiceArgVectors|lplpszAcceptTypes)$/,
  /^(lpszEnvironmentBlock|ThreadSecurityDescriptor|pParameterList)$/,
  /^ApcArgument/, /^Key$/, /^Name$/, /^Result$/,
];

function apiVerb(api) {
  if (/^(get|query|ntquery|rtlget|find|enum|read|recv|peek|waitfordebug|check|is|lookup|shget|expandenvironment|formatmessage|dosdatetime|filetimeto|systemtimeto|inet_|commandlinetoargv|createdibsection|beginpaint|module32|process32)/.test(api)) return 'get';
  if (/^(set|ntset|write|send|post|dispatch|translate|endpaint|fill|frame|invalidate|draw)/.test(api)) return 'set';
  return '';
}

// ---------------------------------------------------------------- inference
function infer(api, name, type, meanings) {
  const text = meanings.join(' \n ').replace(/`/g, ''); // `NULL` -> NULL for cue regexes
  const key = `${api}:${name.toLowerCase()}`;
  const ti = typeInfo(type, name);
  let dir = null, optional = false, evidence = '';

  if (OVERRIDES[key]) {
    const v = OVERRIDES[key];
    dir = v.replace('?', ''); optional = v.endsWith('?');
    return { dir, optional, evidence: 'override', pointer: ti.pointer };
  }
  if (/\(none\)/i.test(name)) return { dir: 'none', optional: false, evidence: 'no params', pointer: false };

  // reserved: name says so, or "just pass NULL"
  // NB: "normally just NULL" / "ပုံမှန်ဆို NULL ပဲပေး" is [in, optional], not reserved
  if (/reserved/i.test(name) ||
      ((/just pass NULL|must be NULL|always NULL|အမြဲ NULL/i.test(text) ||
        /^\s*NULL ပဲပေး/.test(text)) && !/normally|ပုံမှန်/i.test(text))) {
    return { dir: 'reserved', optional: false, evidence: 'reserved', pointer: ti.pointer };
  }

  // explicit markers in the Meaning text
  if (INOUT_CUES.some((r) => r.test(text))) { dir = 'inout'; evidence = 'meaning inout cue'; }
  else if (OUT_MARKER.test(text)) { dir = 'out'; evidence = 'meaning (OUT) marker'; }
  else if (IN_MARKER.test(text) && !OUT_CUES.some((r) => r.test(text))) { dir = 'in'; evidence = 'meaning (IN) marker'; }

  if (!dir) {
    if (ti.callback) { dir = 'in'; evidence = 'callback pointer'; }
    else if (ti.isConst) { dir = 'in'; evidence = 'const pointer'; }
    else if (!ti.pointer) { dir = 'in'; evidence = 'scalar/handle/flag'; }
    else {
      // pointer: needs evidence
      const outName = OUT_NAMES.some((r) => r.test(name));
      const inoutName = INOUT_NAMES.some((r) => r.test(name));
      const inName = IN_NAMES.some((r) => r.test(name));
      const outCue = OUT_CUES.some((r) => r.test(text));
      const inCue = IN_CUES.some((r) => r.test(text));
      const verb = apiVerb(api);
      if (ti.type === 'PHANDLE' || ti.type === 'PHKEY' || /_HANDLE\*$/.test(ti.type)) {
        dir = 'out'; evidence = 'pointer-to-handle type';
      } else if (inoutName) { dir = 'inout'; evidence = 'size/overlapped name convention'; }
      else if (outName && !inCue) { dir = 'out'; evidence = 'out name convention'; }
      else if (inName) { dir = 'in'; evidence = 'in name convention'; }
      else if (outCue && inCue) { dir = 'inout'; evidence = 'meaning cues both ways'; }
      else if (outCue) { dir = 'out'; evidence = 'meaning out cue'; }
      else if (inCue) { dir = 'in'; evidence = 'meaning in cue'; }
      else if (/^LPWSTR$|^LPSTR$|^PSTR$|^PWSTR$/.test(ti.type) && verb === 'get') {
        dir = 'out'; evidence = 'writable string buffer in Get* API';
      } else if (verb === 'get') { dir = 'out'; evidence = 'Get*/Query* API buffer'; }
      else if (verb === 'set') { dir = 'in'; evidence = 'Set*/Write* API buffer'; }
      else if (/Attributes$/.test(name) || ti.type === 'LPSECURITY_ATTRIBUTES') {
        dir = 'in'; evidence = 'security attributes';
      } else { dir = 'in'; evidence = 'LOW-EVIDENCE pointer default [in]'; }
    }
  }

  // optional: evidence in meaning, or well-known conventions; pointers and
  // handles only (a flag you may pass as 0 is not "[optional]").
  const optCue = OPTIONAL_CUES.some((r) => r.test(text));
  const notOpt = NOT_OPTIONAL.some((r) => r.test(text));
  const optConvention =
    ti.type === 'LPSECURITY_ATTRIBUTES' || /Attributes$/.test(name) ||
    name === 'lpOverlapped' || name === 'pPaddingInfo' || name === 'lpOptional';
  if (!notOpt && (ti.pointer || ti.handleish) && (optCue || optConvention)) {
    optional = true;
  }
  return { dir, optional, evidence, pointer: ti.pointer };
}

// ------------------------------------------------------------------ parsing
function splitCells(line) {
  // split on unescaped pipes; keep \| inside the cell text
  const cells = [];
  let cur = '';
  for (let i = 0; i < line.length; i++) {
    if (line[i] === '\\' && line[i + 1] === '|') { cur += '\\|'; i++; }
    else if (line[i] === '|') { cells.push(cur); cur = ''; }
    else cur += line[i];
  }
  cells.push(cur);
  return cells.slice(1, -1).map((c) => c.trim());
}

function prototypeTypes(text) {
  const m = text.match(/## Prototype[\s\S]*?```c\n([\s\S]*?)```/);
  const map = {};
  if (!m) return map;
  const body = m[1];
  const inner = body.slice(body.indexOf('(') + 1, body.lastIndexOf(')'));
  for (const part of inner.split(',')) {
    const p = part.replace(/\s+/g, ' ').trim();
    const mm = p.match(/^(.+?)\s*([A-Za-z_]\w*)$/);
    if (mm) map[mm[2].toLowerCase()] = mm[1].trim();
  }
  return map;
}

// Locate the first table under "## Parameters". Returns null if none.
function findParamTable(lines) {
  const h = lines.findIndex((l) => l.trim() === '## Parameters');
  if (h < 0) return null;
  let i = h + 1;
  while (i < lines.length && lines[i].trim() === '') i++;
  if (i >= lines.length || !lines[i].startsWith('|')) return null;
  const header = splitCells(lines[i]);
  if (!/parameter/i.test(header[0])) return null;
  let j = i + 2; // header + separator
  const rows = [];
  while (j < lines.length && lines[j].startsWith('|')) { rows.push(j); j++; }
  return { headerIdx: i, sepIdx: i + 1, rowIdxs: rows, header };
}

function parseRow(line, header, proto) {
  let cells = splitCells(line);
  const hasDirection = header.some((c) => /^direction$/i.test(c));
  const hasType = header.some((c) => /^type$/i.test(c));
  if (hasDirection) {
    const di = header.findIndex((c) => /^direction$/i.test(c));
    cells.splice(di, 1);
  }
  const name = (cells[0] || '').replace(/`/g, '').trim();
  let type = '', meaning = '';
  if (hasType) { type = cells[1] || ''; meaning = cells.slice(2).join(' | '); }
  else { meaning = cells.slice(1).join(' | '); }
  if (!type) type = proto[name.split(' / ')[0].toLowerCase()] || '';
  return { name, type, meaning, hasType, cells };
}

function chips({ dir, optional }) {
  if (dir === 'none') return '—';
  const label = { in: '[in]', out: '[out]', inout: '[in, out]', reserved: '[reserved]' }[dir];
  let s = `<span class="sal sal-${dir}">${label}</span>`;
  if (optional) s += ' <span class="sal sal-optional">[optional]</span>';
  return s;
}

// --------------------------------------------------------------------- main
const files = [];
for (const dir of DIRS) {
  for (const f of readdirSync(join(ROOT, dir)).filter((x) => x.endsWith('.md')).sort()) {
    const path = join(ROOT, dir, f);
    const text = readFileSync(path, 'utf8');
    const lines = text.split('\n');
    const table = findParamTable(lines);
    files.push({ path, rel: `${dir}/${f}`, api: f.replace(/\.md$/, ''), text, lines, table, proto: prototypeTypes(text) });
  }
}

// merge evidence across languages: one decision per api+param
const evidence = new Map();
for (const file of files) {
  if (!file.table) continue;
  file.rows = file.table.rowIdxs.map((idx) => parseRow(file.lines[idx], file.table.header, file.proto));
  for (const row of file.rows) {
    const key = `${file.api}:${row.name.toLowerCase()}`;
    if (!evidence.has(key)) evidence.set(key, { api: file.api, name: row.name, type: '', meanings: [] });
    const e = evidence.get(key);
    if (!e.type && row.type) e.type = row.type;
    e.meanings.push(row.meaning);
  }
}
const decisions = new Map();
for (const [key, e] of evidence) decisions.set(key, infer(e.api, e.name, e.type, e.meanings));

const counts = { in: 0, out: 0, inout: 0, reserved: 0, none: 0, optional: 0 };
let pagesWithColumn = 0, pagesSkipped = 0, rowsTotal = 0, filesChanged = 0;
const lowEvidence = [];

for (const file of files) {
  if (!file.table) { pagesSkipped++; continue; }
  pagesWithColumn++;
  const { headerIdx, sepIdx, rowIdxs } = file.table;
  const hasType = file.rows[0]?.hasType;
  const newHeader = hasType
    ? '| Parameter | Direction | Type | Meaning |'
    : '| Parameter | Direction | Meaning |';
  const newSep = hasType ? '|---|---|---|---|' : '|---|---|---|';
  const out = [...file.lines];
  out[headerIdx] = newHeader;
  out[sepIdx] = newSep;
  file.rows.forEach((row, n) => {
    const key = `${file.api}:${row.name.toLowerCase()}`;
    const d = decisions.get(key);
    rowsTotal++;
    counts[d.dir]++; if (d.optional) counts.optional++;
    if (d.evidence.startsWith('LOW-EVIDENCE') && file.rel.includes('api-en')) {
      lowEvidence.push(`${file.api} ${row.name} (${row.type || '?'}) -> [${d.dir}]`);
    }
    const rest = hasType ? `${row.type} | ${row.meaning}` : row.meaning;
    out[rowIdxs[n]] = `| ${row.cells[0]} | ${chips(d)} | ${rest} |`;
  });
  const newText = out.join('\n');
  if (newText !== file.text) {
    filesChanged++;
    if (!CHECK) writeFileSync(file.path, newText);
  }
}

console.log(`pages scanned:        ${files.length}`);
console.log(`pages with Direction: ${pagesWithColumn}`);
console.log(`pages skipped (no parameter table): ${pagesSkipped}`);
console.log(`parameter rows:       ${rowsTotal}`);
console.log(`files ${CHECK ? 'that would change' : 'changed'}: ${filesChanged}`);
console.log('annotations:', JSON.stringify(counts));
const uniq = {};
for (const d of decisions.values()) { uniq[d.dir] = (uniq[d.dir] || 0) + 1; if (d.optional) uniq.optional = (uniq.optional || 0) + 1; }
console.log('unique api+param decisions:', JSON.stringify(uniq), 'total', decisions.size);
if (VERBOSE) {
  console.log('\n-- low-evidence pointer defaults (review me) --');
  console.log(lowEvidence.join('\n') || '(none)');
  console.log('\n-- all pointer decisions (EN evidence) --');
  for (const [key, e] of [...evidence.entries()].sort()) {
    const d = decisions.get(key);
    if (d.pointer) console.log(`${e.api} ${e.name} (${e.type || '?'}) -> ${d.dir}${d.optional ? '?' : ''}  [${d.evidence}]`);
  }
}
