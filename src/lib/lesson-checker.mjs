// gwapi Playground lessons: a DYNAMIC, semantic checker.
//
// It never compares the learner's code with one "correct" string. It
// tokenizes the C/C++-ish code, finds declarations, assignments, calls,
// argument expressions and if-checks, evaluates constant expressions
// (named constants, hex, OR-ing, casts, sizeof, variables), and then
// checks meaning: Was OpenProcess called with the needed rights? Was the
// handle stored — under ANY variable name? Was it checked against
// NULL / 0 / !handle? Was it closed? Different names, spacing, order of
// declarations, DWORD vs int, NULL vs 0, hex vs named constants and
// different if styles all pass, as long as the semantics are right.

export const CONSTANTS = {
  NULL: 0, nullptr: 0, FALSE: 0, TRUE: 1, INVALID_HANDLE_VALUE: -1,
  // MessageBox
  MB_OK: 0x00000000, MB_OKCANCEL: 0x00000001, MB_YESNO: 0x00000004,
  MB_ICONERROR: 0x00000010, MB_ICONQUESTION: 0x00000020,
  MB_ICONWARNING: 0x00000030, MB_ICONINFORMATION: 0x00000040,
  MB_TOPMOST: 0x00040000, IDOK: 1, IDCANCEL: 2, IDYES: 6, IDNO: 7,
  // CreateFile
  GENERIC_READ: 0x80000000, GENERIC_WRITE: 0x40000000, GENERIC_ALL: 0x10000000,
  FILE_SHARE_READ: 0x00000001, FILE_SHARE_WRITE: 0x00000002, FILE_SHARE_DELETE: 0x00000004,
  CREATE_NEW: 1, CREATE_ALWAYS: 2, OPEN_EXISTING: 3, OPEN_ALWAYS: 4, TRUNCATE_EXISTING: 5,
  FILE_ATTRIBUTE_NORMAL: 0x80, FILE_ATTRIBUTE_READONLY: 0x01, FILE_FLAG_OVERLAPPED: 0x40000000,
  // Process access
  PROCESS_TERMINATE: 0x0001, PROCESS_CREATE_THREAD: 0x0002, PROCESS_VM_OPERATION: 0x0008,
  PROCESS_VM_READ: 0x0010, PROCESS_VM_WRITE: 0x0020, PROCESS_DUP_HANDLE: 0x0040,
  PROCESS_QUERY_INFORMATION: 0x0400, PROCESS_QUERY_LIMITED_INFORMATION: 0x1000,
  PROCESS_SYNCHRONIZE: 0x00100000, PROCESS_ALL_ACCESS: 0x001fffff,
  // Memory
  MEM_COMMIT: 0x1000, MEM_RESERVE: 0x2000, MEM_RELEASE: 0x8000, MEM_DECOMMIT: 0x4000,
  PAGE_NOACCESS: 0x01, PAGE_READONLY: 0x02, PAGE_READWRITE: 0x04,
  PAGE_EXECUTE: 0x10, PAGE_EXECUTE_READ: 0x20, PAGE_EXECUTE_READWRITE: 0x40,
  // CreateProcess
  CREATE_SUSPENDED: 0x00000004, CREATE_NEW_CONSOLE: 0x00000010, CREATE_NO_WINDOW: 0x08000000,
  INFINITE: 0xffffffff, WAIT_OBJECT_0: 0, WAIT_TIMEOUT: 258,
  // Token
  TOKEN_ASSIGN_PRIMARY: 0x0001, TOKEN_DUPLICATE: 0x0002, TOKEN_IMPERSONATE: 0x0004,
  TOKEN_QUERY: 0x0008, TOKEN_QUERY_SOURCE: 0x0010, TOKEN_ADJUST_PRIVILEGES: 0x0020,
  TOKEN_ADJUST_GROUPS: 0x0040, TOKEN_ADJUST_DEFAULT: 0x0080, TOKEN_ADJUST_SESSIONID: 0x0100,
  TOKEN_ALL_ACCESS: 0x000f01ff, MAXIMUM_ALLOWED: 0x02000000,
  SecurityAnonymous: 0, SecurityIdentification: 1, SecurityImpersonation: 2, SecurityDelegation: 3,
  TokenPrimary: 1, TokenImpersonation: 2,
  // Errors learners may name
  ERROR_SUCCESS: 0, ERROR_FILE_NOT_FOUND: 2, ERROR_ACCESS_DENIED: 5,
  ERROR_INVALID_HANDLE: 6, ERROR_INVALID_PARAMETER: 87, ERROR_MORE_DATA: 234,
};

const TYPE_WORDS = new Set([
  'HANDLE', 'DWORD', 'BOOL', 'BYTE', 'WORD', 'UINT', 'INT', 'LONG', 'ULONG',
  'SIZE_T', 'SSIZE_T', 'LPVOID', 'PVOID', 'LPCVOID', 'LPBYTE', 'LPSTR', 'LPCSTR',
  'LPWSTR', 'LPCWSTR', 'WCHAR', 'CHAR', 'TCHAR', 'HWND', 'HMODULE', 'HINSTANCE',
  'SOCKET', 'HKEY', 'SC_HANDLE', 'UINT_PTR', 'DWORD_PTR', 'ULONG_PTR', 'LONG_PTR',
  'int', 'void', 'char', 'wchar_t', 'bool', 'auto', 'size_t', 'uint8_t', 'uint16_t',
  'uint32_t', 'uint64_t', 'int32_t', 'int64_t', 'uintptr_t', 'ptrdiff_t',
  'STARTUPINFOW', 'STARTUPINFOA', 'STARTUPINFO', 'PROCESS_INFORMATION',
  'SECURITY_ATTRIBUTES', 'OVERLAPPED', 'WSADATA', 'SYSTEM_INFO', 'FILETIME',
  'LARGE_INTEGER', 'ULARGE_INTEGER', 'CONTEXT', 'TOKEN_PRIVILEGES', 'LUID',
]);
const QUALIFIERS = new Set(['const', 'static', 'volatile', 'unsigned', 'signed', 'long', 'short', 'struct', 'enum', 'mutable', 'register', 'extern']);
const KEYWORDS = new Set(['if', 'else', 'while', 'for', 'do', 'switch', 'case', 'return', 'sizeof', 'goto', 'break', 'continue', 'typedef', 'struct', 'enum', 'union', 'namespace', 'class', 'template', 'new', 'delete', 'throw', 'try', 'catch']);

// ---------------------------------------------------------------- tokenizer
export function tokenize(code) {
  const src = String(code ?? '');
  const tokens = [];
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === '/' && src[i + 1] === '/') { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (c === '/' && src[i + 1] === '*') { i += 2; while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i++; i += 2; continue; }
    if (c === '#' && (i === 0 || src[i - 1] === '\n')) { while (i < src.length && src[i] !== '\n') i++; continue; }
    if (/\s/.test(c)) { i++; continue; }
    // string / char literals, with optional L / u8 / U prefix
    const strMatch = src.slice(i).match(/^(?:u8|L|U|u)?("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/);
    if (strMatch && (c === '"' || c === "'" || /^(?:u8|L|U|u)["']/.test(src.slice(i, i + 4)))) {
      const raw = strMatch[1];
      let value = raw.slice(1, -1)
        .replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\r/g, '\r')
        .replace(/\\0/g, '\0').replace(/\\\\/g, '\\').replace(/\\"/g, '"').replace(/\\'/g, "'");
      tokens.push({ type: raw[0] === '"' ? 'string' : 'char', value, raw: strMatch[0], pos: i });
      i += strMatch[0].length; continue;
    }
    const num = src.slice(i).match(/^(?:0[xX][0-9a-fA-F']+|0[bB][01']+|\d[\d']*)(?:[uUlL]+)?/);
    if (num && /\d/.test(c)) {
      const clean = num[0].replace(/'/g, '').replace(/[uUlL]+$/, '');
      const value = /^0[xX]/.test(clean) ? parseInt(clean, 16)
        : /^0[bB]/.test(clean) ? parseInt(clean.slice(2), 2)
        : /^0\d+$/.test(clean) ? parseInt(clean, 8) : parseInt(clean, 10);
      tokens.push({ type: 'number', value, raw: num[0], pos: i });
      i += num[0].length; continue;
    }
    const id = src.slice(i).match(/^[A-Za-z_][A-Za-z0-9_]*/);
    if (id) { tokens.push({ type: 'id', value: id[0], pos: i }); i += id[0].length; continue; }
    const op = src.slice(i).match(/^(?:<<=|>>=|==|!=|<=|>=|&&|\|\||<<|>>|\+\+|--|\+=|-=|\*=|\/=|&=|\|=|\^=|->|::)/);
    if (op) { tokens.push({ type: 'op', value: op[0], pos: i }); i += op[0].length; continue; }
    tokens.push({ type: 'op', value: c, pos: i });
    i++;
  }
  return tokens;
}

const isOp = (t, v) => !!t && t.type === 'op' && (v === undefined || t.value === v);
const isId = (t, v) => !!t && t.type === 'id' && (v === undefined || t.value === v);

// ------------------------------------------------------------- expression eval
// Returns {kind:'number',value} | {kind:'string',value} |
//         {kind:'address',name} | {kind:'unknown',name?} | null
function evalExpr(tokens, ctx, depth = 0) {
  if (!tokens.length || depth > 8) return null;
  let toks = tokens.slice();
  // strip one layer of wrapping parens
  if (isOp(toks[0], '(') && matchParen(toks, 0) === toks.length - 1) {
    return evalExpr(toks.slice(1, -1), ctx, depth + 1);
  }
  // strip cast: (TYPE [*]) expr   or   TYPE(expr) functional cast
  if (isOp(toks[0], '(')) {
    const close = matchParen(toks, 0);
    if (close > 0 && close < toks.length - 1 && looksLikeType(toks.slice(1, close))) {
      return evalExpr(toks.slice(close + 1), ctx, depth + 1);
    }
  }
  if (toks.length > 2 && isId(toks[0]) && TYPE_WORDS.has(toks[0].value) && isOp(toks[1], '(')
      && matchParen(toks, 1) === toks.length - 1) {
    return evalExpr(toks.slice(2, -1), ctx, depth + 1);
  }
  // address-of
  if (isOp(toks[0], '&') && toks.length >= 2 && isId(toks[1])) {
    return { kind: 'address', name: toks[1].value, member: isOp(toks[2], '.') && isId(toks[3]) ? toks[3].value : null };
  }
  // string literal (possibly concatenated)
  if (toks.every((t) => t.type === 'string')) {
    return { kind: 'string', value: toks.map((t) => t.value).join('') };
  }
  // sizeof / strlen family
  if (isId(toks[0]) && ['sizeof', 'strlen', 'wcslen', 'lstrlenA', 'lstrlenW', 'lstrlen', '_countof', 'ARRAYSIZE'].includes(toks[0].value)) {
    const inner = isOp(toks[1], '(') ? toks.slice(2, matchParen(toks, 1)) : toks.slice(1);
    if (inner.length === 1 && inner[0].type === 'string') {
      const n = inner[0].value.length + 1;
      return { kind: 'number', value: toks[0].value === 'sizeof' ? n : n - 1 };
    }
    if (inner.length === 1 && isId(inner[0])) {
      const v = ctx.vars.get(inner[0].value);
      if (v) {
        if (toks[0].value === 'sizeof') {
          if (v.arraySize != null) return { kind: 'number', value: v.arraySize * (v.elemSize || 1) };
          if (v.stringValue != null) return { kind: 'number', value: v.stringValue.length + 1 };
          return { kind: 'number', value: typeSize(v.type) };
        }
        if (v.stringValue != null) return { kind: 'number', value: v.stringValue.length };
        if (v.arraySize != null) return { kind: 'number', value: v.arraySize };
      }
      if (TYPE_WORDS.has(inner[0].value)) return { kind: 'number', value: typeSize(inner[0].value) };
    }
    return { kind: 'unknown', name: toks[0].value };
  }
  // binary operators, lowest precedence first
  const levels = [['||'], ['&&'], ['|'], ['^'], ['&'], ['==', '!='], ['<', '>', '<=', '>='], ['<<', '>>'], ['+', '-'], ['*', '/', '%']];
  for (const ops of levels) {
    let d = 0;
    for (let k = toks.length - 1; k > 0; k--) {
      const t = toks[k];
      if (isOp(t, ')') || isOp(t, ']')) d++;
      else if (isOp(t, '(') || isOp(t, '[')) d--;
      else if (d === 0 && t.type === 'op' && ops.includes(t.value)) {
        const L = evalExpr(toks.slice(0, k), ctx, depth + 1);
        const R = evalExpr(toks.slice(k + 1), ctx, depth + 1);
        if (L?.kind === 'number' && R?.kind === 'number') {
          const a = L.value, b = R.value;
          const v = { '||': a || b ? 1 : 0, '&&': a && b ? 1 : 0, '|': a | b, '^': a ^ b, '&': a & b,
            '==': a === b ? 1 : 0, '!=': a !== b ? 1 : 0, '<': a < b ? 1 : 0, '>': a > b ? 1 : 0,
            '<=': a <= b ? 1 : 0, '>=': a >= b ? 1 : 0, '<<': a << b, '>>': a >> b,
            '+': a + b, '-': a - b, '*': a * b, '/': b ? Math.trunc(a / b) : 0, '%': b ? a % b : 0 }[t.value];
          // bitwise results are unsigned 32-bit (GENERIC_READ = 0x80000000)
          return { kind: 'number', value: ['|', '^', '&', '<<', '>>', '~'].includes(t.value) ? v >>> 0 : v };
        }
        return { kind: 'unknown' };
      }
    }
  }
  // unary
  if (toks.length > 1 && isOp(toks[0]) && ['!', '~', '-', '+', '*'].includes(toks[0].value)) {
    const inner = evalExpr(toks.slice(1), ctx, depth + 1);
    if (inner?.kind === 'number') {
      const v = { '!': inner.value ? 0 : 1, '~': ~inner.value, '-': -inner.value, '+': inner.value, '*': inner.value }[toks[0].value];
      return { kind: 'number', value: v };
    }
    return { kind: 'unknown' };
  }
  if (toks.length === 1) {
    const t = toks[0];
    if (t.type === 'number') return { kind: 'number', value: t.value };
    if (t.type === 'char') return { kind: 'number', value: t.value.charCodeAt(0) || 0 };
    if (t.type === 'string') return { kind: 'string', value: t.value };
    if (isId(t)) {
      if (t.value in CONSTANTS) return { kind: 'number', value: CONSTANTS[t.value] };
      const v = ctx.vars.get(t.value);
      if (v) {
        if (v.numericValue != null) return { kind: 'number', value: v.numericValue };
        if (v.stringValue != null) return { kind: 'string', value: v.stringValue };
        if (v.aliasOf) return evalExpr([{ type: 'id', value: v.aliasOf }], ctx, depth + 1);
      }
      return { kind: 'unknown', name: t.value };
    }
  }
  // member access / indexing / call: unknown value, but remember the base name
  const firstId = toks.find((t) => isId(t));
  return { kind: 'unknown', name: firstId?.value };
}

function matchParen(toks, openIdx) {
  let d = 0;
  for (let k = openIdx; k < toks.length; k++) {
    if (isOp(toks[k], '(')) d++;
    else if (isOp(toks[k], ')')) { d--; if (d === 0) return k; }
  }
  return -1;
}
function looksLikeType(toks) {
  return toks.length > 0 && toks.every((t) =>
    (isId(t) && (TYPE_WORDS.has(t.value) || QUALIFIERS.has(t.value))) || isOp(t, '*') || isOp(t, '&'));
}
function typeSize(type) {
  if (!type) return 4;
  if (/^(BYTE|CHAR|char|uint8_t|bool|BOOL)$/.test(type)) return type === 'BOOL' ? 4 : 1;
  if (/^(WORD|WCHAR|wchar_t|uint16_t)$/.test(type)) return 2;
  if (/^(SIZE_T|size_t|LPVOID|PVOID|LPCVOID|HANDLE|HWND|HMODULE|uintptr_t|uint64_t|int64_t)$/.test(type)) return 8;
  return 4;
}

// ------------------------------------------------------------------- analysis
export function analyzeCode(code) {
  const tokens = tokenize(code);
  const ctx = { tokens, vars: new Map(), declarations: [], calls: [], conditions: [], memberAssigns: [], warnings: [] };

  // balanced delimiters (syntax sanity, warning only)
  for (const [open, close] of [['(', ')'], ['{', '}'], ['[', ']']]) {
    let d = 0, bad = false;
    for (const t of tokens) { if (isOp(t, open)) d++; else if (isOp(t, close)) { d--; if (d < 0) bad = true; } }
    if (bad || d !== 0) ctx.warnings.push({ id: 'unbalanced', detail: open + close });
  }

  // ---- declarations: TYPE [*] name [ [size] ] [ = init ] [, ...] ;
  for (let i = 0; i < tokens.length; i++) {
    let j = i, quals = [];
    while (isId(tokens[j]) && QUALIFIERS.has(tokens[j].value)) { quals.push(tokens[j].value); j++; }
    if (!isId(tokens[j]) || !TYPE_WORDS.has(tokens[j].value)) continue;
    // avoid re-scanning the same declaration from a qualifier start
    if (i > 0 && isId(tokens[i - 1]) && QUALIFIERS.has(tokens[i - 1].value)) continue;
    const type = tokens[j].value;
    let k = j + 1, ok = true, declarators = [];
    // a type followed directly by '(' is a cast / functional cast, not a decl
    if (isOp(tokens[k], '(')) continue;
    while (ok) {
      let stars = 0;
      while (isOp(tokens[k], '*') || isOp(tokens[k], '&')) { if (isOp(tokens[k], '*')) stars++; k++; }
      if (!isId(tokens[k]) || KEYWORDS.has(tokens[k].value) || TYPE_WORDS.has(tokens[k].value)) { ok = false; break; }
      const name = tokens[k].value; k++;
      let arraySize = null;
      if (isOp(tokens[k], '[')) {
        const close = (() => { let d = 0; for (let m = k; m < tokens.length; m++) { if (isOp(tokens[m], '[')) d++; else if (isOp(tokens[m], ']')) { d--; if (!d) return m; } } return -1; })();
        if (close < 0) { ok = false; break; }
        const sz = evalExpr(tokens.slice(k + 1, close), ctx);
        arraySize = sz?.kind === 'number' ? sz.value : null;
        k = close + 1;
      }
      let init = null;
      if (isOp(tokens[k], '=')) {
        k++;
        const start = k; let d = 0;
        while (k < tokens.length) {
          const t = tokens[k];
          if (isOp(t, '(') || isOp(t, '[') || isOp(t, '{')) d++;
          else if (isOp(t, ')') || isOp(t, ']') || isOp(t, '}')) { if (d === 0) break; d--; }
          else if (d === 0 && (isOp(t, ',') || isOp(t, ';'))) break;
          k++;
        }
        init = tokens.slice(start, k);
      } else if (isOp(tokens[k], '(')) {
        // constructor-style init: DWORD pid(4242);  — but not a function decl
        const close = matchParen(tokens, k);
        if (close > 0 && (isOp(tokens[close + 1], ';') || isOp(tokens[close + 1], ','))) {
          init = tokens.slice(k + 1, close); k = close + 1;
        } else { ok = false; break; }
      }
      declarators.push({ name, stars, arraySize, init, index: i });
      if (isOp(tokens[k], ',')) { k++; continue; }
      break;
    }
    if (!ok || !declarators.length) continue;
    if (!(isOp(tokens[k], ';') || isOp(tokens[k], ')') || k >= tokens.length)) continue;
    for (const d of declarators) {
      const decl = { ...d, type, quals, pointer: d.stars > 0 || /^LP|^PVOID$/.test(type), elemSize: typeSize(type) };
      if (d.arraySize == null && d.init?.length === 1 && d.init[0].type === 'string') {
        decl.arraySize = d.init[0].value.length + 1; decl.stringValue = d.init[0].value;
      } else if (d.init) {
        const v = evalExpr(d.init, ctx);
        if (v?.kind === 'number') decl.numericValue = v.value;
        else if (v?.kind === 'string') decl.stringValue = v.value;
        else if (d.init.length === 1 && isId(d.init[0])) decl.aliasOf = d.init[0].value;
      }
      ctx.declarations.push(decl);
      ctx.vars.set(d.name, decl);
    }
    i = Math.max(i, k - 1);
  }

  // ---- member assignments: si.cb = sizeof(si);  pi.hProcess = ...
  for (let i = 0; i + 4 < tokens.length; i++) {
    if (isId(tokens[i]) && isOp(tokens[i + 1], '.') && isId(tokens[i + 2]) && isOp(tokens[i + 3], '=')) {
      let k = i + 4, d = 0; const start = k;
      while (k < tokens.length) {
        const t = tokens[k];
        if (isOp(t, '(') || isOp(t, '{')) d++;
        else if (isOp(t, ')') || isOp(t, '}')) { if (!d) break; d--; }
        else if (!d && (isOp(t, ';') || isOp(t, ','))) break;
        k++;
      }
      ctx.memberAssigns.push({ base: tokens[i].value, member: tokens[i + 2].value, rhs: tokens.slice(start, k), index: i });
    }
  }

  // ---- calls
  for (let i = 0; i < tokens.length; i++) {
    if (!isId(tokens[i]) || KEYWORDS.has(tokens[i].value) || TYPE_WORDS.has(tokens[i].value)) continue;
    if (!isOp(tokens[i + 1], '(')) continue;
    if (isOp(tokens[i - 1], '.') || isOp(tokens[i - 1], '->')) continue; // method call
    const close = matchParen(tokens, i + 1);
    if (close < 0) continue;
    const inner = tokens.slice(i + 2, close);
    const args = [];
    if (inner.length) {
      let d = 0, start = 0;
      for (let k = 0; k < inner.length; k++) {
        const t = inner[k];
        if (isOp(t, '(') || isOp(t, '[') || isOp(t, '{')) d++;
        else if (isOp(t, ')') || isOp(t, ']') || isOp(t, '}')) d--;
        else if (!d && isOp(t, ',')) { args.push(inner.slice(start, k)); start = k + 1; }
      }
      args.push(inner.slice(start));
    }
    // assigned variable?  [TYPE [*]] name = [cast] Call(...)
    let assignedVar = null, assignedType = null, p = i - 1;
    // skip cast between = and call:  = (HANDLE)OpenProcess(...)
    if (isOp(tokens[p], ')')) {
      let d = 0, q = p;
      while (q >= 0) { if (isOp(tokens[q], ')')) d++; else if (isOp(tokens[q], '(')) { d--; if (!d) break; } q--; }
      if (q >= 0 && looksLikeType(tokens.slice(q + 1, p))) p = q - 1;
    }
    if (isOp(tokens[p], '=') && isId(tokens[p - 1])) {
      assignedVar = tokens[p - 1].value;
      // declaration type just before the name (skipping * / qualifiers)
      let q = p - 2;
      while (isOp(tokens[q], '*') || isOp(tokens[q], '&')) q--;
      if (isId(tokens[q]) && TYPE_WORDS.has(tokens[q].value)) assignedType = tokens[q].value;
      else if (ctx.vars.has(assignedVar)) assignedType = ctx.vars.get(assignedVar).type;
    }
    ctx.calls.push({ name: tokens[i].value, args, index: i, endIndex: close, assignedVar, assignedType });
  }
  ctx.calls.sort((a, b) => a.index - b.index);

  // plain assignments update numeric/string variable values (pid = 4242;)
  for (let i = 0; i + 2 < tokens.length; i++) {
    if (!isId(tokens[i]) || !isOp(tokens[i + 1], '=') || isOp(tokens[i - 1], '.')) continue;
    if (!ctx.vars.has(tokens[i].value)) continue;
    let k = i + 2, d = 0; const start = k;
    while (k < tokens.length) {
      const t = tokens[k];
      if (isOp(t, '(') || isOp(t, '{')) d++;
      else if (isOp(t, ')') || isOp(t, '}')) { if (!d) break; d--; }
      else if (!d && (isOp(t, ';') || isOp(t, ','))) break;
      k++;
    }
    const rhs = tokens.slice(start, k);
    if (rhs.some((t, m) => isId(t) && isOp(rhs[m + 1], '(') && !KEYWORDS.has(t.value))) continue; // call result
    const v = evalExpr(rhs, ctx);
    const decl = ctx.vars.get(tokens[i].value);
    if (v?.kind === 'number') decl.numericValue = v.value;
    else if (v?.kind === 'string') decl.stringValue = v.value;
  }

  // ---- conditions: if / while / assert(...)
  for (let i = 0; i < tokens.length; i++) {
    if (!isId(tokens[i]) || !['if', 'while', 'assert'].includes(tokens[i].value)) continue;
    if (!isOp(tokens[i + 1], '(')) continue;
    const close = matchParen(tokens, i + 1);
    if (close < 0) continue;
    const cond = tokens.slice(i + 2, close);
    const idents = cond.filter((t) => isId(t)).map((t) => t.value);
    ctx.conditions.push({ kind: tokens[i].value, tokens: cond, idents, index: i });
  }

  ctx.eval = (toks) => evalExpr(toks, ctx);
  return ctx;
}

// ------------------------------------------------------- requirement checking
function callsNamed(ctx, names) {
  const set = new Set(Array.isArray(names) ? names : [names]);
  return ctx.calls.filter((c) => set.has(c.name));
}
// variables that receive the result of a call (return value or [out] &var)
function derivedVars(ctx, names, outArg = null) {
  const out = new Map(); // varName -> call
  for (const c of callsNamed(ctx, names)) {
    if (c.assignedVar) out.set(c.assignedVar, c);
    if (outArg != null && c.args[outArg]) {
      const v = ctx.eval(c.args[outArg]);
      if (v?.kind === 'address') out.set(v.name, c);
    }
  }
  // aliases: HANDLE h2 = h;
  for (const d of ctx.declarations) {
    if (d.aliasOf && out.has(d.aliasOf)) out.set(d.name, out.get(d.aliasOf));
  }
  return out;
}
function argIdents(ctx, argToks) {
  return (argToks || []).filter((t) => isId(t)).map((t) => t.value);
}
function isChecked(ctx, varNames, callNames) {
  for (const cond of ctx.conditions) {
    // direct call in condition, or assignment inside condition then compared
    if (callNames && cond.tokens.some((t, m) => isId(t) && callNames.includes(t.value) && isOp(cond.tokens[m + 1], '('))) return true;
    for (const v of varNames) if (cond.idents.includes(v)) return true;
  }
  return false;
}
function bitNames(mask) {
  const m = mask >>> 0;
  return Object.entries(CONSTANTS)
    .filter(([n, v]) => v && ((v >>> 0) & ((v - 1) >>> 0)) === 0 && ((m & (v >>> 0)) >>> 0) === (v >>> 0) && /^[A-Z_]+$/.test(n))
    .map(([n]) => n);
}

const CHECKERS = {
  declared(ctx, r) {
    const types = r.types || [];
    const d = ctx.declarations.find((x) => types.includes(x.type) && (!r.init || x.init));
    return d ? { ok: true, detail: d.type + ' ' + d.name } : { ok: false };
  },
  buffer(ctx, r) {
    const d = ctx.declarations.find((x) =>
      ['BYTE', 'char', 'uint8_t', 'WCHAR', 'wchar_t', 'unsigned'].includes(x.type) &&
      x.arraySize != null && x.arraySize >= (r.minSize || 1) && !x.stringValue);
    return d ? { ok: true, detail: d.type + ' ' + d.name + '[' + d.arraySize + ']' } : { ok: false };
  },
  call(ctx, r) {
    const c = callsNamed(ctx, r.names)[0];
    return c ? { ok: true, detail: c.name + '()' } : { ok: false };
  },
  stored(ctx, r) {
    for (const c of callsNamed(ctx, r.names)) {
      if (r.outArg != null && c.args[r.outArg]) {
        const v = ctx.eval(c.args[r.outArg]);
        if (v?.kind === 'address') return { ok: true, detail: '&' + v.name };
      }
      if (c.assignedVar) {
        if (!r.types || !c.assignedType || r.types.includes(c.assignedType) || c.assignedType === 'auto') {
          return { ok: true, detail: (c.assignedType ? c.assignedType + ' ' : '') + c.assignedVar };
        }
      }
    }
    return { ok: false };
  },
  argBits(ctx, r) {
    let best = 0;
    for (const c of callsNamed(ctx, r.names)) {
      const v = c.args[r.arg] ? ctx.eval(c.args[r.arg]) : null;
      if (v?.kind === 'number') {
        const val = v.value >>> 0, bits = r.bits >>> 0;
        best = (best | (val & bits)) >>> 0;
        if (((val & bits) >>> 0) === bits) {
          return { ok: true, detail: '0x' + (v.value >>> 0).toString(16).toUpperCase() +
            ((v.value & 0x001fffff) === 0x001fffff && r.bits !== 0x001fffff ? ' (ALL_ACCESS — works, but ask only for what you need)' : '') };
        }
      }
    }
    const missing = bitNames(r.bits & ~best);
    return { ok: false, detail: missing.length ? 'missing: ' + missing.join(' | ') : '' };
  },
  argValue(ctx, r) {
    for (const c of callsNamed(ctx, r.names)) {
      const v = c.args[r.arg] ? ctx.eval(c.args[r.arg]) : null;
      if (v?.kind === 'number') {
        if (r.values && r.values.includes(v.value)) return { ok: true, detail: String(v.value) };
        if (r.min != null && v.value >= r.min && (r.max == null || v.value <= r.max)) return { ok: true, detail: String(v.value) };
        if (r.nonZero && v.value !== 0) return { ok: true, detail: String(v.value) };
      }
      // a variable whose value we cannot know still counts if r.allowVar
      if (r.allowVar && v?.kind === 'unknown' && v.name && ctx.vars.has(v.name)) {
        return { ok: true, detail: v.name };
      }
    }
    return { ok: false };
  },
  argNull(ctx, r) {
    for (const c of callsNamed(ctx, r.names)) {
      const v = c.args[r.arg] ? ctx.eval(c.args[r.arg]) : null;
      if (v?.kind === 'number' && v.value === 0) return { ok: true, detail: 'NULL / 0' };
      if (r.allowVar && v?.kind === 'unknown' && v.name && ctx.vars.has(v.name)) return { ok: true, detail: v.name };
    }
    return { ok: false };
  },
  argString(ctx, r) {
    for (const c of callsNamed(ctx, r.names)) {
      const v = c.args[r.arg] ? ctx.eval(c.args[r.arg]) : null;
      if (v?.kind === 'string' && v.value.length >= (r.minLength || 1)) {
        return { ok: true, detail: '"' + v.value.slice(0, 28) + (v.value.length > 28 ? '…' : '') + '"' };
      }
    }
    return { ok: false };
  },
  argFromCall(ctx, r) {
    const derived = derivedVars(ctx, r.fromNames, r.fromOutArg ?? null);
    for (const c of callsNamed(ctx, r.names)) {
      const ids = argIdents(ctx, c.args[r.arg]);
      const hit = ids.find((id) => derived.has(id));
      if (hit) return { ok: true, detail: hit };
      // member of a struct filled by the earlier call: pi.hThread
      if (r.memberOf && ids.some((id) => derived.has(id))) return { ok: true, detail: ids[0] };
    }
    return { ok: false };
  },
  argAddress(ctx, r) {
    for (const c of callsNamed(ctx, r.names)) {
      const v = c.args[r.arg] ? ctx.eval(c.args[r.arg]) : null;
      if (v?.kind === 'address') {
        if (r.declaredTypes) {
          const d = ctx.vars.get(v.name);
          if (!d || !r.declaredTypes.includes(d.type)) continue;
        }
        return { ok: true, detail: '&' + v.name };
      }
    }
    return { ok: false };
  },
  argSize(ctx, r) {
    // sizeof(buf) / sizeof msg / a number >= min / strlen(msg)+1 style
    for (const c of callsNamed(ctx, r.names)) {
      const toks = c.args[r.arg] || [];
      const v = ctx.eval(toks);
      if (v?.kind === 'number' && v.value >= (r.min || 1)) return { ok: true, detail: String(v.value) };
      if (toks.some((t) => isId(t) && ['sizeof', 'strlen', 'wcslen', 'lstrlenW', 'lstrlenA'].includes(t.value))) {
        return { ok: true, detail: 'sizeof/strlen' };
      }
    }
    return { ok: false };
  },
  checked(ctx, r) {
    const derived = derivedVars(ctx, r.names, r.outArg ?? null);
    if (isChecked(ctx, [...derived.keys()], r.names)) {
      return { ok: true, detail: [...derived.keys()][0] || r.names[0] + '()' };
    }
    // also: BOOL ok = Read...( ); if (!ok) — ok IS the derived var (handled above).
    // GetLastError-based check right after also counts as checking.
    return { ok: false };
  },
  closed(ctx, r) {
    const derived = derivedVars(ctx, r.names, r.outArg ?? null);
    const closers = r.closer || ['CloseHandle'];
    for (const c of callsNamed(ctx, closers)) {
      const ids = argIdents(ctx, c.args[0]);
      const hit = ids.find((id) => derived.has(id));
      if (hit && c.index > derived.get(hit).index) return { ok: true, detail: closers[0] + '(' + hit + ')' };
      if (r.member && ids.length && derived.has(ids[0])) return { ok: true, detail: closers[0] + '(' + ids.join('.') + ')' };
    }
    return { ok: false };
  },
  order(ctx, r) {
    let last = -1; const seen = [];
    for (const names of r.sequence) {
      const c = callsNamed(ctx, names).find((x) => x.index > last);
      if (!c) return { ok: false, detail: seen.length ? seen.join(' → ') + ' → ?' : '' };
      seen.push(c.name); last = c.index;
    }
    return { ok: true, detail: seen.join(' → ') };
  },
  errorAfter(ctx, r) {
    const first = callsNamed(ctx, r.names)[0];
    if (!first) return { ok: false };
    const e = callsNamed(ctx, ['GetLastError']).find((c) => c.index > first.index);
    return e ? { ok: true, detail: e.assignedVar ? 'GetLastError() → ' + e.assignedVar : 'GetLastError()' } : { ok: false };
  },
  structReady(ctx, r) {
    const decl = ctx.declarations.find((d) => d.type === r.type);
    if (!decl) return { ok: false };
    const name = decl.name;
    const cbSet = ctx.memberAssigns.some((m) => m.base === name && m.member === 'cb' &&
      m.rhs.some((t) => isId(t, 'sizeof')));
    const braceInit = decl.init && decl.init.some((t) => isId(t, 'sizeof'));
    const zeroed = callsNamed(ctx, ['ZeroMemory', 'memset', 'SecureZeroMemory'])
      .some((c) => argIdents(ctx, c.args[0]).includes(name)) ||
      (decl.init && decl.init.some((t) => isOp(t, '{')));
    if (r.needCb && !(cbSet || braceInit)) return { ok: false, detail: name + '.cb' };
    if (r.needZero && !zeroed) return { ok: false, detail: name };
    return { ok: true, detail: r.type + ' ' + name };
  },
  anyOf(ctx, r) {
    for (const sub of r.options) {
      const res = CHECKERS[sub.kind](ctx, sub);
      if (res.ok) return res;
    }
    return { ok: false };
  },
  allOf(ctx, r) {
    const parts = r.options.map((sub) => CHECKERS[sub.kind](ctx, sub));
    return parts.every((p) => p.ok)
      ? { ok: true, detail: parts.map((p) => p.detail).filter(Boolean).join(', ') }
      : { ok: false };
  },
};

export function checkRequirements(ctx, requirements) {
  const results = requirements.map((r) => {
    let res;
    try { res = CHECKERS[r.kind](ctx, r); } catch { res = { ok: false }; }
    return { id: r.id, ok: !!res.ok, detail: res.detail || '', points: r.points,
      earned: res.ok ? r.points : 0, critical: !!r.critical,
      label: r.label, hint: r.hint };
  });
  const max = results.reduce((s, r) => s + r.points, 0);
  const score = max ? Math.round(100 * results.reduce((s, r) => s + r.earned, 0) / max) : 0;
  const criticalOk = results.every((r) => !r.critical || r.ok);
  return { results, score, max, passed: score >= 80 && criticalOk, criticalOk };
}

export function checkLesson(lessonOrId, code) {
  const lesson = typeof lessonOrId === 'string'
    ? LESSONS.find((l) => l.id === lessonOrId) : lessonOrId;
  if (!lesson) throw new Error('unknown lesson: ' + lessonOrId);
  const ctx = analyzeCode(code);
  const { results, score, passed, criticalOk } = checkRequirements(ctx, lesson.requirements);
  const warnings = [...ctx.warnings];
  // over-privileged but working: warn, do not fail
  for (const c of callsNamed(ctx, ['OpenProcess'])) {
    const v = c.args[0] ? ctx.eval(c.args[0]) : null;
    if (v?.kind === 'number' && (v.value & 0x001fffff) === 0x001fffff) {
      warnings.push({ id: 'all-access' });
    }
  }
  return { lesson, ctx, results, score, passed, criticalOk, warnings,
    missing: results.filter((r) => !r.ok) };
}

// ------------------------------------------------------------------- lessons
const R = (id, points, kind, opts, label, hint, critical = false) =>
  ({ id, points, kind, ...opts, label, hint, critical });

export const LEVELS = [
  { id: 'easy', label: ['Easy — အခြေခံ', 'Easy — foundations'],
    blurb: ['Variable ကြေညာတာ၊ return value သိမ်းတာ၊ စစ်တာ၊ ပိတ်တာ။', 'Declare a variable, store the return value, check it, close it.'] },
  { id: 'intermediate', label: ['Intermediate — buffer နဲ့ memory', 'Intermediate — buffers & memory'],
    blurb: ['Buffer ကြေညာတာ၊ [out] parameter၊ struct ပြင်ဆင်တာ။', 'Buffers, [out] parameters, preparing structs.'] },
  { id: 'advanced', label: ['Advanced — chain အပြည့်', 'Advanced — full chains'],
    blurb: ['API အများကြီး ဆက်တာ၊ error handling၊ token။ Defender မျက်စိနဲ့ပါ ကြည့်မယ်။', 'Chaining APIs, error handling, tokens — with a defender\u2019s eye too.'] },
];

export const LESSONS = [
  // ------------------------------------------------------------- EASY
  {
    id: 'easy-messagebox', level: 'easy', run: 'sim',
    title: ['MessageBox ပြပြီး အဖြေကို သိမ်းပါ', 'Show a MessageBox and store the answer'],
    goal: ['MessageBoxW ကို ခေါ်ပြီး user နှိပ်လိုက်တဲ့ ခလုတ်ကို int variable တစ်ခုထဲ သိမ်းပါ။ ပြီးရင် အဲ့ဒီ variable ကို if နဲ့ စစ်ပါ။',
      'Call MessageBoxW, store which button the user clicked in an int variable, then check that variable with an if.'],
    teach: [
      ['ကြေညာပုံ: `int result = MessageBoxW(...);` — ဘယ်ဘက်က type + နာမည်၊ ညာဘက်က API က ပြန်ပေးတဲ့ တန်ဖိုး။ နာမည်က ကိုယ်ကြိုက်တာ ပေးလို့ရတယ် (result, answer, r …)။',
        'Declaring: `int result = MessageBoxW(...);` — type + name on the left, the API\u2019s return value on the right. The name is yours to choose (result, answer, r …).'],
      ['Parameter ၄ ခု: owner window (NULL = မရှိ), စာသား, ခေါင်းစဉ်, ခလုတ်အမျိုးအစား။ MB_OK | MB_ICONINFORMATION လို `|` နဲ့ ပေါင်းလို့ရတယ်။',
        'Four parameters: owner window (NULL = none), text, caption, button type. Combine flags with `|`, e.g. MB_OK | MB_ICONINFORMATION.'],
      ['Return value က နှိပ်လိုက်တဲ့ ခလုတ်: IDOK = 1, IDCANCEL = 2။ သိမ်းထားမှ စစ်လို့ရမယ်။',
        'The return value is the clicked button: IDOK = 1, IDCANCEL = 2. Store it or you cannot check it.'],
    ],
    starter: `// TODO: MessageBoxW ကို ခေါ်ပြီး အဖြေကို int variable ထဲ သိမ်းပါ
// TODO: Call MessageBoxW and store the answer in an int variable

int main() {
    // ဒီမှာ ရေးပါ / write here

    return 0;
}
`,
    solution: `int main() {
    int result = MessageBoxW(NULL, L"Hello from gwapi!", L"gwapi",
                             MB_OKCANCEL | MB_ICONINFORMATION);
    if (result == IDOK) {
        // user pressed OK
    }
    return 0;
}
`,
    requirements: [
      R('call', 25, 'call', { names: ['MessageBoxW', 'MessageBoxA', 'MessageBox'] },
        ['MessageBox ကို ခေါ်ထားတယ်', 'MessageBox is called'],
        ['MessageBoxW(NULL, L"...", L"...", MB_OK) လို ခေါ်ပါ။', 'Call it like MessageBoxW(NULL, L"...", L"...", MB_OK).'], true),
      R('stored', 25, 'stored', { names: ['MessageBoxW', 'MessageBoxA', 'MessageBox'], types: ['int', 'INT', 'DWORD', 'UINT', 'LONG', 'auto'] },
        ['အဖြေကို variable ထဲ သိမ်းထားတယ်', 'The answer is stored in a variable'],
        ['int result = MessageBoxW(...); — နာမည်က ကြိုက်တာပေးလို့ရတယ်။', 'int result = MessageBoxW(...); — any variable name works.'], true),
      R('text', 15, 'argString', { names: ['MessageBoxW', 'MessageBoxA', 'MessageBox'], arg: 1, minLength: 1 },
        ['ပြမယ့် စာသား ပါတယ်', 'There is message text'],
        ['ဒုတိယ parameter က ပြမယ့် စာသား L"..." ဖြစ်ရမယ်။', 'The second parameter is the text, L"...".']),
      R('buttons', 15, 'argBits', { names: ['MessageBoxW', 'MessageBoxA', 'MessageBox'], arg: 3, bits: 0x00000001 },
        ['ခလုတ် အမျိုးအစား ရွေးထားတယ် (MB_OKCANCEL စသည်)', 'A button type is chosen (MB_OKCANCEL etc.)'],
        ['နောက်ဆုံး parameter မှာ MB_OKCANCEL လို ခလုတ်မျိုး ထည့်ပါ။ Hex 0x1 လည်း ရတယ်။', 'Put a button flag like MB_OKCANCEL in the last parameter. Hex 0x1 works too.']),
      R('checked', 20, 'checked', { names: ['MessageBoxW', 'MessageBoxA', 'MessageBox'] },
        ['အဖြေကို if နဲ့ စစ်ထားတယ်', 'The answer is checked with an if'],
        ['if (result == IDOK) { ... } လို စစ်ပါ။', 'Check it like if (result == IDOK) { ... }.']),
    ],
  },
  {
    id: 'easy-createfile', level: 'easy', run: 'sim',
    title: ['ဖိုင်ဖွင့်၊ စစ်၊ ပိတ် — CreateFileW', 'Open a file, check, close — CreateFileW'],
    goal: ['CreateFileW နဲ့ ဖိုင်ဖွင့်ပြီး HANDLE variable ထဲ သိမ်းပါ။ INVALID_HANDLE_VALUE ဟုတ်/မဟုတ် စစ်ပြီး CloseHandle နဲ့ ပိတ်ပါ။',
      'Open a file with CreateFileW into a HANDLE variable, check for INVALID_HANDLE_VALUE, then CloseHandle it.'],
    teach: [
      ['`HANDLE file = CreateFileW(...);` — HANDLE ဆိုတာ Windows က ပေးတဲ့ လက်မှတ်နံပါတ် type။ Variable နာမည်က ကြိုက်တာ (file, h, hFile …)။',
        '`HANDLE file = CreateFileW(...);` — HANDLE is the type of the ticket Windows hands you. Name it anything (file, h, hFile …).'],
      ['CreateFileW ကျရှုံးရင် NULL မဟုတ်ဘူး — INVALID_HANDLE_VALUE (-1) ပြန်တယ်။ ဒါက လူတိုင်း မှားတဲ့နေရာ။',
        'CreateFileW fails with INVALID_HANDLE_VALUE (-1), not NULL. Everyone gets this wrong once.'],
      ['ဖွင့်ထားတဲ့ handle တိုင်း ပိတ်ရတယ်: CloseHandle(file);',
        'Every handle you open must be closed: CloseHandle(file);'],
    ],
    starter: `int main() {
    // TODO: CreateFileW နဲ့ C:\\\\gwapi\\\\hello.txt ကို ဖတ်ဖို့ ဖွင့်ပါ
    // TODO: Open C:\\\\gwapi\\\\hello.txt for reading with CreateFileW
    // GENERIC_READ, FILE_SHARE_READ, NULL, OPEN_EXISTING,
    // FILE_ATTRIBUTE_NORMAL, NULL

    // TODO: INVALID_HANDLE_VALUE ဟုတ်/မဟုတ် စစ်ပါ
    // TODO: check for INVALID_HANDLE_VALUE

    // TODO: ပိတ်ပါ / close it
    return 0;
}
`,
    solution: `int main() {
    HANDLE file = CreateFileW(L"C:\\\\gwapi\\\\hello.txt",
        GENERIC_READ, FILE_SHARE_READ, NULL,
        OPEN_EXISTING, FILE_ATTRIBUTE_NORMAL, NULL);
    if (file == INVALID_HANDLE_VALUE) {
        return 1;
    }
    CloseHandle(file);
    return 0;
}
`,
    requirements: [
      R('call', 20, 'call', { names: ['CreateFileW', 'CreateFileA', 'CreateFile'] },
        ['CreateFileW ကို ခေါ်ထားတယ်', 'CreateFileW is called'],
        ['CreateFileW(L"path", GENERIC_READ, ...) လို ခေါ်ပါ။', 'Call CreateFileW(L"path", GENERIC_READ, ...).'], true),
      R('stored', 20, 'stored', { names: ['CreateFileW', 'CreateFileA', 'CreateFile'], types: ['HANDLE', 'auto'] },
        ['HANDLE variable ထဲ သိမ်းထားတယ်', 'Stored in a HANDLE variable'],
        ['HANDLE file = CreateFileW(...); — နာမည်ကြိုက်တာ။', 'HANDLE file = CreateFileW(...); — any name.'], true),
      R('access', 15, 'argBits', { names: ['CreateFileW', 'CreateFileA', 'CreateFile'], arg: 1, bits: 0x80000000 },
        ['GENERIC_READ တောင်းထားတယ်', 'GENERIC_READ is requested'],
        ['ဒုတိယ parameter: GENERIC_READ (ဒါမှမဟုတ် hex 0x80000000)။', 'Second parameter: GENERIC_READ (or hex 0x80000000).']),
      R('disposition', 15, 'argValue', { names: ['CreateFileW', 'CreateFileA', 'CreateFile'], arg: 4, values: [3, 4, 2, 1] },
        ['OPEN_EXISTING လို disposition ပါတယ်', 'A disposition like OPEN_EXISTING is given'],
        ['၅ ခုမြောက် parameter: OPEN_EXISTING။', 'Fifth parameter: OPEN_EXISTING.']),
      R('checked', 15, 'checked', { names: ['CreateFileW', 'CreateFileA', 'CreateFile'] },
        ['ကျရှုံး/မကျရှုံး စစ်ထားတယ်', 'Failure is checked'],
        ['if (file == INVALID_HANDLE_VALUE) { ... }', 'if (file == INVALID_HANDLE_VALUE) { ... }']),
      R('closed', 15, 'closed', { names: ['CreateFileW', 'CreateFileA', 'CreateFile'] },
        ['CloseHandle နဲ့ ပိတ်ထားတယ်', 'Closed with CloseHandle'],
        ['CloseHandle(file); — ကိုယ့် variable နာမည်နဲ့။', 'CloseHandle(file); — with your variable name.']),
    ],
  },
  {
    id: 'easy-openprocess', level: 'easy', run: 'wasm',
    title: ['HANDLE op = OpenProcess(...) ကြေညာနည်း', 'Declaring HANDLE op = OpenProcess(...)'],
    goal: ['PID 4242 ကို PROCESS_VM_READ | PROCESS_QUERY_INFORMATION နဲ့ ဖွင့်ပါ။ HANDLE variable ထဲ သိမ်း၊ NULL ဟုတ်/မဟုတ် စစ်၊ မဟုတ်ရင် GetLastError ကြည့်၊ ပြီးရင် ပိတ်ပါ။',
      'Open PID 4242 with PROCESS_VM_READ | PROCESS_QUERY_INFORMATION. Store the HANDLE, check for NULL, look at GetLastError on failure, then close it.'],
    teach: [
      ['အပိုင်းသုံးပိုင်း: `HANDLE` = type, `op` = ကိုယ်ပေးတဲ့ နာမည်, `= OpenProcess(...)` = တန်ဖိုး ထည့်တာ။ ဒါကို declare + initialize လို့ ခေါ်တယ်။',
        'Three parts: `HANDLE` = type, `op` = your name, `= OpenProcess(...)` = the value. That is declare + initialize.'],
      ['PID ကိုလည်း variable နဲ့ ပေးလို့ရတယ်: `DWORD pid = 4242;` ပြီးမှ OpenProcess(..., FALSE, pid)။ DWORD အစား int လည်း ရတယ်။',
        'The PID can be a variable too: `DWORD pid = 4242;` then OpenProcess(..., FALSE, pid). int works instead of DWORD.'],
      ['Access rights ကို `|` နဲ့ ပေါင်းတယ်။ Hex တန်ဖိုး (0x0410) ရေးလည်း အတူတူပဲ — checker က တန်ဖိုးကို တွက်ပြီး စစ်တယ်။',
        'Access rights combine with `|`. Writing the hex value (0x0410) is the same thing — the checker evaluates the value.'],
      ['OpenProcess ကျရှုံးရင် NULL ပြန်တယ်။ `if (!op)`, `if (op == NULL)`, `if (op == 0)` — သုံးမျိုးလုံး မှန်တယ်။',
        'OpenProcess fails with NULL. `if (!op)`, `if (op == NULL)` and `if (op == 0)` are all correct.'],
    ],
    starter: `int main() {
    DWORD pid = 4242;
    // TODO: HANDLE variable ကြေညာပြီး OpenProcess ခေါ်ပါ
    // TODO: declare a HANDLE variable and call OpenProcess
    // rights: PROCESS_VM_READ | PROCESS_QUERY_INFORMATION
    // inherit: FALSE, pid: pid

    // TODO: NULL ဟုတ်/မဟုတ် စစ်ပြီး GetLastError ကြည့်ပါ
    // TODO: check for NULL and look at GetLastError

    // TODO: ပိတ်ပါ / close it
    return 0;
}
`,
    solution: `int main() {
    DWORD pid = 4242;
    HANDLE op = OpenProcess(PROCESS_VM_READ | PROCESS_QUERY_INFORMATION,
                            FALSE, pid);
    if (!op) {
        DWORD err = GetLastError();
        return 1;
    }
    CloseHandle(op);
    return 0;
}
`,
    requirements: [
      R('call', 20, 'call', { names: ['OpenProcess'] },
        ['OpenProcess ကို ခေါ်ထားတယ်', 'OpenProcess is called'],
        ['OpenProcess(rights, FALSE, pid) လို ခေါ်ပါ။', 'Call OpenProcess(rights, FALSE, pid).'], true),
      R('stored', 20, 'stored', { names: ['OpenProcess'], types: ['HANDLE', 'auto'] },
        ['HANDLE variable ထဲ သိမ်းထားတယ်', 'Stored in a HANDLE variable'],
        ['HANDLE op = OpenProcess(...); — op အစား ကြိုက်တဲ့နာမည် ရတယ်။', 'HANDLE op = OpenProcess(...); — any name instead of op.'], true),
      R('rights', 20, 'argBits', { names: ['OpenProcess'], arg: 0, bits: 0x0010 | 0x0400 },
        ['PROCESS_VM_READ | PROCESS_QUERY_INFORMATION ပါတယ်', 'PROCESS_VM_READ | PROCESS_QUERY_INFORMATION requested'],
        ['ပထမ parameter မှာ နှစ်ခုလုံး ပါရမယ်။ Hex 0x0410 လည်း ရတယ်။', 'Both rights in the first parameter. Hex 0x0410 also works.'], true),
      R('pid', 10, 'argValue', { names: ['OpenProcess'], arg: 2, min: 1, max: 100000, allowVar: true },
        ['PID ပေးထားတယ်', 'A PID is given'],
        ['တတိယ parameter က PID — 4242 ဒါမှမဟုတ် pid variable။', 'Third parameter is the PID — 4242 or a pid variable.']),
      R('checked', 15, 'checked', { names: ['OpenProcess'] },
        ['NULL ဟုတ်/မဟုတ် စစ်ထားတယ်', 'Checked for NULL'],
        ['if (!op) { ... } ဒါမှမဟုတ် if (op == NULL)။', 'if (!op) { ... } or if (op == NULL).']),
      R('error', 5, 'errorAfter', { names: ['OpenProcess'] },
        ['GetLastError ကြည့်ထားတယ်', 'GetLastError is consulted'],
        ['ကျရှုံးရင် DWORD err = GetLastError();', 'On failure: DWORD err = GetLastError();']),
      R('closed', 10, 'closed', { names: ['OpenProcess'] },
        ['CloseHandle နဲ့ ပိတ်ထားတယ်', 'Closed with CloseHandle'],
        ['CloseHandle(op);', 'CloseHandle(op);']),
    ],
  },

  // ------------------------------------------------------- INTERMEDIATE
  {
    id: 'mid-readmemory', level: 'intermediate', run: 'wasm',
    title: ['Buffer ကြေညာပြီး ReadProcessMemory ဖတ်ပါ', 'Declare a buffer and ReadProcessMemory'],
    goal: ['Process ကိုဖွင့်၊ BYTE buffer[16] ကြေညာ၊ SIZE_T got ကြေညာ၊ ReadProcessMemory နဲ့ 16 bytes ဖတ်၊ အောင်မြင်/မအောင်မြင် စစ်၊ ပိတ်ပါ။',
      'Open the process, declare BYTE buffer[16] and SIZE_T got, read 16 bytes with ReadProcessMemory, check success, close.'],
    teach: [
      ['Buffer ဆိုတာ ကိုယ်ပိုင် memory အကွက်: `BYTE buffer[16];` — char buffer[16] / uint8_t buffer[16] လည်း ရတယ်။',
        'A buffer is your own patch of memory: `BYTE buffer[16];` — char buffer[16] / uint8_t buffer[16] work too.'],
      ['`&got` က [out] parameter — Windows က တကယ်ဖတ်လိုက်တဲ့ byte အရေအတွက်ကို အဲ့ဒီ variable ထဲ ရေးထည့်ပေးတယ်။ & က "လိပ်စာ" လို့ ဆိုလိုတယ်။',
        '`&got` is an [out] parameter — Windows writes how many bytes it really read into that variable. & means "address of".'],
      ['Size နေရာမှာ sizeof(buffer) ရေးတာ အကောင်းဆုံး — buffer အရွယ်ပြောင်းလည်း code မပျက်ဘူး။ 16 လို့ တိုက်ရိုက်ရေးလည်း ရတယ်။',
        'sizeof(buffer) is best for the size — it survives buffer resizes. A literal 16 also works.'],
      ['Address နေရာမှာ cast လိုတတ်တယ်: (LPCVOID)0x140000000 — cast မပါလည်း checker က လက်ခံတယ်။',
        'The address often needs a cast: (LPCVOID)0x140000000 — the checker accepts it with or without.'],
    ],
    starter: `int main() {
    DWORD pid = 4242;
    HANDLE op = OpenProcess(PROCESS_VM_READ | PROCESS_QUERY_INFORMATION,
                            FALSE, pid);
    if (!op) return 1;

    // TODO: BYTE buffer ကြေညာပါ (16 bytes)
    // TODO: declare a BYTE buffer (16 bytes)
    // TODO: SIZE_T got ကြေညာပါ / declare SIZE_T got
    // TODO: ReadProcessMemory ခေါ်ပြီး BOOL variable ထဲ သိမ်းပါ
    // TODO: call ReadProcessMemory into a BOOL variable
    // TODO: အောင်မြင်/မအောင်မြင် စစ်ပါ / check success

    CloseHandle(op);
    return 0;
}
`,
    solution: `int main() {
    DWORD pid = 4242;
    HANDLE op = OpenProcess(PROCESS_VM_READ | PROCESS_QUERY_INFORMATION,
                            FALSE, pid);
    if (!op) return 1;

    BYTE buffer[16];
    SIZE_T got = 0;
    BOOL ok = ReadProcessMemory(op, (LPCVOID)0x140000000,
                                buffer, sizeof(buffer), &got);
    if (!ok) {
        DWORD err = GetLastError();
        CloseHandle(op);
        return 1;
    }
    CloseHandle(op);
    return 0;
}
`,
    requirements: [
      R('open', 10, 'allOf', { options: [
          { kind: 'stored', names: ['OpenProcess'], types: ['HANDLE', 'auto'] },
          { kind: 'argBits', names: ['OpenProcess'], arg: 0, bits: 0x0010 } ] },
        ['PROCESS_VM_READ နဲ့ process ဖွင့်ထားတယ်', 'Process opened with PROCESS_VM_READ'],
        ['HANDLE op = OpenProcess(PROCESS_VM_READ | ..., FALSE, pid);', 'HANDLE op = OpenProcess(PROCESS_VM_READ | ..., FALSE, pid);'], true),
      R('buffer', 15, 'buffer', { minSize: 16 },
        ['16 bytes buffer ကြေညာထားတယ်', 'A 16-byte buffer is declared'],
        ['BYTE buffer[16]; — နာမည်နဲ့ type ကြိုက်တာ။', 'BYTE buffer[16]; — any name/type.'], true),
      R('call', 20, 'call', { names: ['ReadProcessMemory'] },
        ['ReadProcessMemory ကို ခေါ်ထားတယ်', 'ReadProcessMemory is called'],
        ['ReadProcessMemory(op, address, buffer, size, &got)', 'ReadProcessMemory(op, address, buffer, size, &got)'], true),
      R('handle-arg', 10, 'argFromCall', { names: ['ReadProcessMemory'], arg: 0, fromNames: ['OpenProcess'] },
        ['ဖွင့်ထားတဲ့ handle ကိုပဲ သုံးထားတယ်', 'The opened handle is the one used'],
        ['ပထမ parameter က OpenProcess က ရတဲ့ variable ဖြစ်ရမယ်။', 'First parameter must be the variable from OpenProcess.']),
      R('size', 10, 'argSize', { names: ['ReadProcessMemory'], arg: 3, min: 16 },
        ['ဖတ်မယ့် size ပေးထားတယ် (sizeof(buffer) / 16)', 'Read size given (sizeof(buffer) / 16)'],
        ['၄ ခုမြောက် parameter: sizeof(buffer) အကောင်းဆုံး။', 'Fourth parameter: sizeof(buffer) is best.']),
      R('out-got', 15, 'argAddress', { names: ['ReadProcessMemory'], arg: 4, declaredTypes: ['SIZE_T', 'size_t', 'DWORD', 'int', 'UINT'] },
        ['&got [out] parameter ပါတယ်', '&got [out] parameter is passed'],
        ['SIZE_T got = 0; ကြေညာပြီး &got ပေးပါ။', 'Declare SIZE_T got = 0; and pass &got.']),
      R('checked', 10, 'checked', { names: ['ReadProcessMemory'] },
        ['အောင်မြင်/မအောင်မြင် စစ်ထားတယ်', 'Success is checked'],
        ['BOOL ok = ReadProcessMemory(...); if (!ok) { ... }', 'BOOL ok = ReadProcessMemory(...); if (!ok) { ... }']),
      R('closed', 10, 'closed', { names: ['OpenProcess'] },
        ['Handle ပိတ်ထားတယ်', 'Handle is closed'],
        ['CloseHandle(op);', 'CloseHandle(op);']),
    ],
  },
  {
    id: 'mid-alloc-write', level: 'intermediate', run: 'wasm',
    title: ['VirtualAllocEx + WriteProcessMemory', 'VirtualAllocEx + WriteProcessMemory'],
    goal: ['PROCESS_VM_OPERATION | PROCESS_VM_WRITE နဲ့ ဖွင့်၊ VirtualAllocEx နဲ့ remote memory တောင်း၊ စာသားတစ်ခုကို WriteProcessMemory နဲ့ ရေးထည့်၊ အဆင့်တိုင်း စစ်၊ ပိတ်ပါ။',
      'Open with PROCESS_VM_OPERATION | PROCESS_VM_WRITE, allocate remote memory with VirtualAllocEx, write a string with WriteProcessMemory, check each step, close.'],
    teach: [
      ['VirtualAllocEx က LPVOID ပြန်ပေးတယ်: `LPVOID remote = VirtualAllocEx(...);` — void* remote လည်း ရတယ်။',
        'VirtualAllocEx returns LPVOID: `LPVOID remote = VirtualAllocEx(...);` — void* remote works too.'],
      ['MEM_COMMIT | MEM_RESERVE က "နေရာယူ + တကယ်ပေး" လို့ ဆိုလိုတယ်။ PAGE_READWRITE က ဖတ်/ရေး ရတယ်လို့ ဆိုလိုတယ်။',
        'MEM_COMMIT | MEM_RESERVE means "reserve + actually back it". PAGE_READWRITE means readable/writable.'],
      ['ရေးမယ့် စာသားကို variable နဲ့ ကြေညာလို့ရတယ်: `char msg[] = "hello";` ပြီးမှ sizeof(msg) / strlen(msg)+1 နဲ့ size ပေး။',
        'Declare the payload as a variable: `char msg[] = "hello";` then size it with sizeof(msg) / strlen(msg)+1.'],
      ['Defender မျက်စိ: ဒီ chain က Sysmon Event 8/10 မှာ ထင်ရှားတယ်။ ကိုယ့် process မဟုတ်ရင် မလုပ်သင့်တဲ့ အလုပ်မျိုး။',
        'Defender\u2019s eye: this chain lights up Sysmon Events 8/10. Not something to do to processes you do not own.'],
    ],
    starter: `int main() {
    DWORD pid = 4242;
    // TODO: PROCESS_VM_OPERATION | PROCESS_VM_WRITE နဲ့ ဖွင့်ပါ
    // TODO: open with PROCESS_VM_OPERATION | PROCESS_VM_WRITE

    // TODO: LPVOID variable ထဲ VirtualAllocEx (4096 bytes,
    //       MEM_COMMIT | MEM_RESERVE, PAGE_READWRITE)
    // TODO: VirtualAllocEx into an LPVOID variable

    char msg[] = "hello gwapi";
    // TODO: WriteProcessMemory နဲ့ msg ကို ရေးပါ၊ &written ပါစေ
    // TODO: WriteProcessMemory the msg, with &written

    // TODO: အဆင့်တိုင်း စစ်၊ handle ပိတ် / check each step, close
    return 0;
}
`,
    solution: `int main() {
    DWORD pid = 4242;
    HANDLE op = OpenProcess(PROCESS_VM_OPERATION | PROCESS_VM_WRITE,
                            FALSE, pid);
    if (!op) return 1;

    LPVOID remote = VirtualAllocEx(op, NULL, 4096,
        MEM_COMMIT | MEM_RESERVE, PAGE_READWRITE);
    if (!remote) { CloseHandle(op); return 1; }

    char msg[] = "hello gwapi";
    SIZE_T written = 0;
    BOOL ok = WriteProcessMemory(op, remote, msg, sizeof(msg), &written);
    if (!ok) { CloseHandle(op); return 1; }

    CloseHandle(op);
    return 0;
}
`,
    requirements: [
      R('open', 15, 'allOf', { options: [
          { kind: 'stored', names: ['OpenProcess'], types: ['HANDLE', 'auto'] },
          { kind: 'argBits', names: ['OpenProcess'], arg: 0, bits: 0x0008 | 0x0020 } ] },
        ['VM_OPERATION | VM_WRITE နဲ့ ဖွင့်ထားတယ်', 'Opened with VM_OPERATION | VM_WRITE'],
        ['နှစ်ခုလုံး လိုတယ် — တစ်ခုတည်းနဲ့ မရဘူး။', 'Both rights are needed — one alone fails.'], true),
      R('alloc', 20, 'allOf', { options: [
          { kind: 'stored', names: ['VirtualAllocEx'], types: ['LPVOID', 'PVOID', 'void', 'auto'] },
          { kind: 'argBits', names: ['VirtualAllocEx'], arg: 3, bits: 0x1000 | 0x2000 },
          { kind: 'argBits', names: ['VirtualAllocEx'], arg: 4, bits: 0x04 } ] },
        ['VirtualAllocEx: MEM_COMMIT|MEM_RESERVE, PAGE_READWRITE', 'VirtualAllocEx: MEM_COMMIT|MEM_RESERVE, PAGE_READWRITE'],
        ['LPVOID remote = VirtualAllocEx(op, NULL, 4096, MEM_COMMIT | MEM_RESERVE, PAGE_READWRITE);',
         'LPVOID remote = VirtualAllocEx(op, NULL, 4096, MEM_COMMIT | MEM_RESERVE, PAGE_READWRITE);'], true),
      R('alloc-checked', 10, 'checked', { names: ['VirtualAllocEx'] },
        ['Alloc အောင်မြင်/မအောင်မြင် စစ်ထားတယ်', 'Allocation result is checked'],
        ['if (!remote) { ... }', 'if (!remote) { ... }']),
      R('write', 20, 'call', { names: ['WriteProcessMemory'] },
        ['WriteProcessMemory ကို ခေါ်ထားတယ်', 'WriteProcessMemory is called'],
        ['WriteProcessMemory(op, remote, msg, sizeof(msg), &written)', 'WriteProcessMemory(op, remote, msg, sizeof(msg), &written)'], true),
      R('write-addr', 10, 'argFromCall', { names: ['WriteProcessMemory'], arg: 1, fromNames: ['VirtualAllocEx'] },
        ['Alloc လုပ်ထားတဲ့ လိပ်စာကိုပဲ ရေးထားတယ်', 'Writing to the allocated address'],
        ['ဒုတိယ parameter က VirtualAllocEx က ရတဲ့ variable။', 'Second parameter is the VirtualAllocEx variable.']),
      R('write-size', 10, 'argSize', { names: ['WriteProcessMemory'], arg: 3, min: 1 },
        ['ရေးမယ့် size ပေးထားတယ်', 'Write size is given'],
        ['sizeof(msg) ဒါမှမဟုတ် strlen(msg) + 1။', 'sizeof(msg) or strlen(msg) + 1.']),
      R('order', 5, 'order', { sequence: [['OpenProcess'], ['VirtualAllocEx'], ['WriteProcessMemory']] },
        ['အစီအစဉ် မှန်တယ်: ဖွင့် → alloc → ရေး', 'Order is right: open → alloc → write'],
        ['Alloc မလုပ်ဘဲ ရေးလို့ မရဘူး။', 'You cannot write before allocating.'], true),
      R('closed', 10, 'closed', { names: ['OpenProcess'] },
        ['Handle ပိတ်ထားတယ်', 'Handle is closed'],
        ['CloseHandle(op);', 'CloseHandle(op);']),
    ],
  },
  {
    id: 'mid-createprocess', level: 'intermediate', run: 'sim',
    title: ['Struct ပြင်ပြီး CreateProcessW', 'Prepare the structs, then CreateProcessW'],
    goal: ['STARTUPINFOW နဲ့ PROCESS_INFORMATION ကြေညာ၊ zero လုပ်၊ si.cb = sizeof(si) ထည့်၊ CreateProcessW ခေါ်၊ handle နှစ်ခုလုံး ပိတ်ပါ။',
      'Declare STARTUPINFOW and PROCESS_INFORMATION, zero them, set si.cb = sizeof(si), call CreateProcessW, close both handles.'],
    teach: [
      ['Struct ကြေညာပုံ: `STARTUPINFOW si = {0};` — {0} က အကုန် zero လုပ်ပေးတယ်။ ZeroMemory(&si, sizeof(si)) လည်း ရတယ်။',
        'Declaring a struct: `STARTUPINFOW si = {0};` — {0} zeroes everything. ZeroMemory(&si, sizeof(si)) works too.'],
      ['`si.cb = sizeof(si);` က မဖြစ်မနေ — Windows က struct version ကို ဒီကနေ သိတယ်။ မေ့ရင် error 87။',
        '`si.cb = sizeof(si);` is mandatory — Windows learns the struct version from it. Forget it: error 87.'],
      ['PROCESS_INFORMATION က [out] — pi.hProcess, pi.hThread, pi.dwProcessId တွေ ပြန်ရတယ်။ Handle နှစ်ခုလုံး ကိုယ့်တာဝန် ပိတ်ရတယ်။',
        'PROCESS_INFORMATION is [out] — you get pi.hProcess, pi.hThread, pi.dwProcessId back. Both handles are yours to close.'],
    ],
    starter: `int main() {
    // TODO: STARTUPINFOW si ကြေညာပြီး zero လုပ်ပါ
    // TODO: declare STARTUPINFOW si and zero it
    // TODO: si.cb = sizeof(si);
    // TODO: PROCESS_INFORMATION pi ကြေညာပါ
    // TODO: declare PROCESS_INFORMATION pi

    // TODO: CreateProcessW(L"C:\\\\Windows\\\\System32\\\\notepad.exe",
    //         NULL, NULL, NULL, FALSE, 0, NULL, NULL, &si, &pi)
    // TODO: အောင်မြင်/မအောင်မြင် စစ်၊ handle နှစ်ခု ပိတ်
    // TODO: check success, close both handles
    return 0;
}
`,
    solution: `int main() {
    STARTUPINFOW si = {0};
    si.cb = sizeof(si);
    PROCESS_INFORMATION pi = {0};

    BOOL ok = CreateProcessW(L"C:\\\\Windows\\\\System32\\\\notepad.exe",
        NULL, NULL, NULL, FALSE, 0, NULL, NULL, &si, &pi);
    if (!ok) {
        DWORD err = GetLastError();
        return 1;
    }
    CloseHandle(pi.hThread);
    CloseHandle(pi.hProcess);
    return 0;
}
`,
    requirements: [
      R('si', 20, 'structReady', { type: 'STARTUPINFOW', needCb: true, needZero: true },
        ['STARTUPINFOW ကို zero လုပ်ပြီး cb ထည့်ထားတယ်', 'STARTUPINFOW zeroed with cb set'],
        ['STARTUPINFOW si = {0}; si.cb = sizeof(si);', 'STARTUPINFOW si = {0}; si.cb = sizeof(si);'], true),
      R('pi', 10, 'declared', { types: ['PROCESS_INFORMATION'] },
        ['PROCESS_INFORMATION ကြေညာထားတယ်', 'PROCESS_INFORMATION is declared'],
        ['PROCESS_INFORMATION pi = {0};', 'PROCESS_INFORMATION pi = {0};']),
      R('call', 20, 'call', { names: ['CreateProcessW', 'CreateProcessA', 'CreateProcess'] },
        ['CreateProcessW ကို ခေါ်ထားတယ်', 'CreateProcessW is called'],
        ['CreateProcessW(path, NULL, ..., &si, &pi)', 'CreateProcessW(path, NULL, ..., &si, &pi)'], true),
      R('si-arg', 10, 'argAddress', { names: ['CreateProcessW', 'CreateProcessA', 'CreateProcess'], arg: 8 },
        ['&si ပေးထားတယ်', '&si is passed'],
        ['၉ ခုမြောက် parameter က &si။', 'Ninth parameter is &si.']),
      R('pi-arg', 10, 'argAddress', { names: ['CreateProcessW', 'CreateProcessA', 'CreateProcess'], arg: 9 },
        ['&pi ပေးထားတယ်', '&pi is passed'],
        ['နောက်ဆုံး parameter က &pi။', 'Last parameter is &pi.']),
      R('checked', 15, 'checked', { names: ['CreateProcessW', 'CreateProcessA', 'CreateProcess'] },
        ['အောင်မြင်/မအောင်မြင် စစ်ထားတယ်', 'Success is checked'],
        ['BOOL ok = CreateProcessW(...); if (!ok) { ... }', 'BOOL ok = CreateProcessW(...); if (!ok) { ... }']),
      R('closed', 15, 'allOf', { options: [
          { kind: 'closed', names: ['CreateProcessW', 'CreateProcessA', 'CreateProcess'], outArg: 9, member: true },
          { kind: 'call', names: ['CloseHandle'] } ] },
        ['pi handle တွေ ပိတ်ထားတယ်', 'The pi handles are closed'],
        ['CloseHandle(pi.hThread); CloseHandle(pi.hProcess);', 'CloseHandle(pi.hThread); CloseHandle(pi.hProcess);']),
    ],
  },

  // ----------------------------------------------------------- ADVANCED
  {
    id: 'adv-chain', level: 'advanced', run: 'wasm',
    title: ['Chain အပြည့် — ဖွင့်၊ alloc၊ ရေး၊ thread', 'The full chain — open, alloc, write, thread'],
    goal: ['OpenProcess (VM_OPERATION|VM_WRITE|CREATE_THREAD) → VirtualAllocEx → WriteProcessMemory → CreateRemoteThread → handle အားလုံး ပိတ်။ အဆင့်တိုင်း စစ်ပါ။ ဒါက defender တွေ စောင့်ကြည့်တဲ့ chain — ကိုယ့် lab မှာပဲ စမ်းသင့်တယ်။',
      'OpenProcess (VM_OPERATION|VM_WRITE|CREATE_THREAD) → VirtualAllocEx → WriteProcessMemory → CreateRemoteThread → close every handle. Check each step. This is the chain defenders watch — lab only.'],
    teach: [
      ['Rights သုံးခု လိုတယ်: VM_OPERATION (alloc), VM_WRITE (ရေး), CREATE_THREAD (thread)။ တစ်ခုလျော့ရင် အဲ့ဒီအဆင့်မှာ ကျမယ်။',
        'Three rights: VM_OPERATION (alloc), VM_WRITE (write), CREATE_THREAD (thread). Miss one and that step fails.'],
      ['CreateRemoteThread ရဲ့ start address က alloc လုပ်ထားတဲ့ လိပ်စာပဲ ဖြစ်ရမယ် — variable ကို ဆက်သုံးတာ chain ရဲ့ အသက်။',
        'CreateRemoteThread\u2019s start address must be the allocated address — threading the variable through is the whole chain.'],
      ['Thread handle ကိုလည်း ပိတ်ရတယ်။ WaitForSingleObject နဲ့ စောင့်တာက bonus။',
        'The thread handle must be closed too. Waiting with WaitForSingleObject is a bonus.'],
      ['Defender: Sysmon 10 (ProcessAccess) → 8 (CreateRemoteThread) က ဒီ chain ရဲ့ လက်မှတ်ပဲ။',
        'Defender: Sysmon 10 (ProcessAccess) → 8 (CreateRemoteThread) is this chain\u2019s signature.'],
    ],
    starter: `int main() {
    DWORD pid = 4242;
    // TODO: rights သုံးခုနဲ့ ဖွင့် / open with all three rights
    // TODO: VirtualAllocEx 4096, MEM_COMMIT|MEM_RESERVE,
    //       PAGE_EXECUTE_READWRITE
    char payload[] = "gwapi-lab-payload";
    // TODO: WriteProcessMemory payload
    // TODO: CreateRemoteThread — start = alloc လုပ်ထားတဲ့ လိပ်စာ
    // TODO: CreateRemoteThread — start = the allocated address
    // TODO: handle အားလုံး ပိတ် / close every handle
    return 0;
}
`,
    solution: `int main() {
    DWORD pid = 4242;
    HANDLE op = OpenProcess(
        PROCESS_VM_OPERATION | PROCESS_VM_WRITE | PROCESS_CREATE_THREAD,
        FALSE, pid);
    if (!op) return 1;

    LPVOID remote = VirtualAllocEx(op, NULL, 4096,
        MEM_COMMIT | MEM_RESERVE, PAGE_EXECUTE_READWRITE);
    if (!remote) { CloseHandle(op); return 1; }

    char payload[] = "gwapi-lab-payload";
    SIZE_T written = 0;
    if (!WriteProcessMemory(op, remote, payload, sizeof(payload), &written)) {
        CloseHandle(op);
        return 1;
    }

    HANDLE thread = CreateRemoteThread(op, NULL, 0,
        (LPTHREAD_START_ROUTINE)remote, NULL, 0, NULL);
    if (!thread) { CloseHandle(op); return 1; }

    WaitForSingleObject(thread, INFINITE);
    CloseHandle(thread);
    CloseHandle(op);
    return 0;
}
`,
    requirements: [
      R('open', 15, 'allOf', { options: [
          { kind: 'stored', names: ['OpenProcess'], types: ['HANDLE', 'auto'] },
          { kind: 'argBits', names: ['OpenProcess'], arg: 0, bits: 0x0008 | 0x0020 | 0x0002 } ] },
        ['Rights သုံးခုလုံးနဲ့ ဖွင့်ထားတယ်', 'Opened with all three rights'],
        ['PROCESS_VM_OPERATION | PROCESS_VM_WRITE | PROCESS_CREATE_THREAD', 'PROCESS_VM_OPERATION | PROCESS_VM_WRITE | PROCESS_CREATE_THREAD'], true),
      R('alloc', 15, 'allOf', { options: [
          { kind: 'stored', names: ['VirtualAllocEx'], types: ['LPVOID', 'PVOID', 'void', 'auto'] },
          { kind: 'argBits', names: ['VirtualAllocEx'], arg: 3, bits: 0x1000 | 0x2000 } ] },
        ['VirtualAllocEx လုပ်ထားတယ်', 'VirtualAllocEx done'],
        ['LPVOID remote = VirtualAllocEx(op, NULL, 4096, MEM_COMMIT | MEM_RESERVE, PAGE_EXECUTE_READWRITE);',
         'LPVOID remote = VirtualAllocEx(op, NULL, 4096, MEM_COMMIT | MEM_RESERVE, PAGE_EXECUTE_READWRITE);'], true),
      R('write', 15, 'allOf', { options: [
          { kind: 'call', names: ['WriteProcessMemory'] },
          { kind: 'argFromCall', names: ['WriteProcessMemory'], arg: 1, fromNames: ['VirtualAllocEx'] } ] },
        ['Alloc လိပ်စာထဲ ရေးထားတယ်', 'Written into the allocated address'],
        ['WriteProcessMemory(op, remote, payload, sizeof(payload), &written)', 'WriteProcessMemory(op, remote, payload, sizeof(payload), &written)'], true),
      R('thread', 20, 'allOf', { options: [
          { kind: 'stored', names: ['CreateRemoteThread'], types: ['HANDLE', 'auto'] },
          { kind: 'argFromCall', names: ['CreateRemoteThread'], arg: 3, fromNames: ['VirtualAllocEx'] } ] },
        ['CreateRemoteThread: start = alloc လိပ်စာ', 'CreateRemoteThread: start = allocated address'],
        ['HANDLE thread = CreateRemoteThread(op, NULL, 0, (LPTHREAD_START_ROUTINE)remote, NULL, 0, NULL);',
         'HANDLE thread = CreateRemoteThread(op, NULL, 0, (LPTHREAD_START_ROUTINE)remote, NULL, 0, NULL);'], true),
      R('order', 10, 'order', { sequence: [['OpenProcess'], ['VirtualAllocEx'], ['WriteProcessMemory'], ['CreateRemoteThread']] },
        ['Chain အစီအစဉ် မှန်တယ်', 'Chain order is correct'],
        ['ဖွင့် → alloc → ရေး → thread', 'open → alloc → write → thread'], true),
      R('checks', 10, 'allOf', { options: [
          { kind: 'checked', names: ['OpenProcess'] },
          { kind: 'checked', names: ['VirtualAllocEx'] } ] },
        ['အဆင့်တွေ စစ်ထားတယ်', 'Steps are checked'],
        ['if (!op) ... if (!remote) ...', 'if (!op) ... if (!remote) ...']),
      R('closed', 15, 'allOf', { options: [
          { kind: 'closed', names: ['OpenProcess'] },
          { kind: 'closed', names: ['CreateRemoteThread'] } ] },
        ['Handle နှစ်ခုလုံး ပိတ်ထားတယ်', 'Both handles are closed'],
        ['CloseHandle(thread); CloseHandle(op);', 'CloseHandle(thread); CloseHandle(op);']),
    ],
  },
  {
    id: 'adv-errors', level: 'advanced', run: 'sim',
    title: ['Error handling + cleanup လမ်းကြောင်း', 'Error handling + a cleanup path'],
    goal: ['ဖိုင်ဖွင့်၊ ReadFile နဲ့ ဖတ်၊ အဆင့်တိုင်းမှာ GetLastError ကြည့်၊ ဘယ်လမ်းကထွက်ထွက် handle ပိတ်မိအောင် လုပ်ပါ။ goto cleanup ပုံစံ သုံးလို့ရတယ်။',
      'Open a file, ReadFile it, consult GetLastError at each step, and make sure the handle is closed on every exit path. A goto cleanup pattern is welcome.'],
    teach: [
      ['Cleanup pattern: ကျရှုံးရင် `goto cleanup;` — ပိတ်တဲ့ code က တစ်နေရာတည်းမှာ ရှိတော့ မေ့စရာ မရှိဘူး။',
        'Cleanup pattern: on failure `goto cleanup;` — the closing code lives in one place, so it cannot be forgotten.'],
      ['GetLastError ကို ကျရှုံးပြီးပြီးချင်း ဖတ်ရတယ် — နောက် API တစ်ခုခု ခေါ်လိုက်ရင် တန်ဖိုး ပြောင်းသွားနိုင်တယ်။',
        'Read GetLastError immediately after the failure — the next API call can overwrite it.'],
      ['ReadFile ရဲ့ &bytesRead က [out] — တကယ်ဖတ်လိုက်တဲ့ ပမာဏ။ Buffer size ထက် ကျော်မဖတ်ဘူး။',
        'ReadFile\u2019s &bytesRead is [out] — how much was really read, never more than the buffer.'],
    ],
    starter: `int main() {
    HANDLE file = CreateFileW(L"C:\\\\gwapi\\\\hello.txt",
        GENERIC_READ, FILE_SHARE_READ, NULL,
        OPEN_EXISTING, FILE_ATTRIBUTE_NORMAL, NULL);
    // TODO: INVALID_HANDLE_VALUE စစ်၊ GetLastError ကြည့်
    // TODO: check INVALID_HANDLE_VALUE, look at GetLastError

    char buffer[64];
    DWORD bytesRead = 0;
    // TODO: ReadFile(file, buffer, sizeof(buffer), &bytesRead, NULL)
    // TODO: အောင်မြင်/မအောင်မြင် စစ်၊ GetLastError ကြည့်
    // TODO: check success, look at GetLastError

    // TODO: cleanup — ဘယ်လမ်းကပဲ ထွက်ထွက် ပိတ်မိစေ
    // TODO: cleanup — close on every path
    return 0;
}
`,
    solution: `int main() {
    int rc = 1;
    HANDLE file = CreateFileW(L"C:\\\\gwapi\\\\hello.txt",
        GENERIC_READ, FILE_SHARE_READ, NULL,
        OPEN_EXISTING, FILE_ATTRIBUTE_NORMAL, NULL);
    if (file == INVALID_HANDLE_VALUE) {
        DWORD err = GetLastError();
        return 1;
    }

    char buffer[64];
    DWORD bytesRead = 0;
    BOOL ok = ReadFile(file, buffer, sizeof(buffer), &bytesRead, NULL);
    if (!ok) {
        DWORD err = GetLastError();
        goto cleanup;
    }
    rc = 0;

cleanup:
    CloseHandle(file);
    return rc;
}
`,
    requirements: [
      R('open-check', 20, 'allOf', { options: [
          { kind: 'stored', names: ['CreateFileW', 'CreateFileA', 'CreateFile'], types: ['HANDLE', 'auto'] },
          { kind: 'checked', names: ['CreateFileW', 'CreateFileA', 'CreateFile'] } ] },
        ['ဖိုင်ဖွင့်ပြီး စစ်ထားတယ်', 'File opened and checked'],
        ['if (file == INVALID_HANDLE_VALUE) { ... }', 'if (file == INVALID_HANDLE_VALUE) { ... }'], true),
      R('read', 20, 'allOf', { options: [
          { kind: 'call', names: ['ReadFile'] },
          { kind: 'argFromCall', names: ['ReadFile'], arg: 0, fromNames: ['CreateFileW', 'CreateFileA', 'CreateFile'] },
          { kind: 'argAddress', names: ['ReadFile'], arg: 3, declaredTypes: ['DWORD', 'int', 'UINT'] } ] },
        ['ReadFile: handle + &bytesRead မှန်တယ်', 'ReadFile: handle + &bytesRead correct'],
        ['ReadFile(file, buffer, sizeof(buffer), &bytesRead, NULL)', 'ReadFile(file, buffer, sizeof(buffer), &bytesRead, NULL)'], true),
      R('read-check', 15, 'checked', { names: ['ReadFile'] },
        ['ReadFile အောင်မြင်/မအောင်မြင် စစ်ထားတယ်', 'ReadFile success is checked'],
        ['BOOL ok = ReadFile(...); if (!ok) { ... }', 'BOOL ok = ReadFile(...); if (!ok) { ... }']),
      R('errors', 20, 'allOf', { options: [
          { kind: 'errorAfter', names: ['CreateFileW', 'CreateFileA', 'CreateFile'] },
          { kind: 'errorAfter', names: ['ReadFile'] } ] },
        ['ကျရှုံးတိုင်း GetLastError ကြည့်ထားတယ်', 'GetLastError consulted on failure'],
        ['DWORD err = GetLastError(); ကို ကျရှုံးတဲ့ branch ထဲမှာ ထည့်ပါ။', 'Put DWORD err = GetLastError(); in the failure branch.']),
      R('cleanup', 25, 'closed', { names: ['CreateFileW', 'CreateFileA', 'CreateFile'] },
        ['Cleanup: handle ပိတ်ထားတယ်', 'Cleanup: handle is closed'],
        ['cleanup: CloseHandle(file); — goto cleanup နဲ့ ချိတ်ပါ။', 'cleanup: CloseHandle(file); — reach it with goto cleanup.'], true),
    ],
  },
  {
    id: 'adv-token', level: 'advanced', run: 'sim',
    title: ['Token ဖွင့်၊ duplicate လုပ်၊ ပိတ်', 'Open a token, duplicate it, close it'],
    goal: ['OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY | TOKEN_DUPLICATE, &token) နဲ့ ကိုယ့် token ကိုဖွင့်၊ DuplicateTokenEx နဲ့ primary token အဖြစ် ပွားပြီး handle အားလုံး ပိတ်ပါ။',
      'Open your own token with OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY | TOKEN_DUPLICATE, &token), duplicate it as a primary token with DuplicateTokenEx, close every handle.'],
    teach: [
      ['Token handle က return value မဟုတ်ဘူး — [out] parameter &token ကနေ ရတယ်။ ဒါကြောင့် HANDLE token; အရင် ကြေညာရတယ်။',
        'The token handle is not a return value — it comes out through &token. So declare HANDLE token; first.'],
      ['TOKEN_DUPLICATE မတောင်းထားရင် DuplicateTokenEx က error 5 နဲ့ ကျမယ်။ Handle ရတိုင်း အကုန်လုပ်ခွင့် မပါဘူး။',
        'Without TOKEN_DUPLICATE, DuplicateTokenEx fails with error 5. A handle does not carry every right.'],
      ['DuplicateTokenEx ရဲ့ နောက်ဆုံး parameter ကလည်း [out] &dup။ TokenPrimary = 1 က CreateProcessAsUser အတွက်။',
        'DuplicateTokenEx\u2019s last parameter is also [out] &dup. TokenPrimary = 1 is for CreateProcessAsUser.'],
      ['Defender: token duplication + impersonation က privilege escalation ရဲ့ အဓိက လက္ခဏာ (MITRE T1134)။',
        'Defender: token duplication + impersonation is a core privilege-escalation signal (MITRE T1134).'],
    ],
    starter: `int main() {
    // TODO: HANDLE token ကြေညာပါ / declare HANDLE token
    // TODO: OpenProcessToken(GetCurrentProcess(),
    //         TOKEN_QUERY | TOKEN_DUPLICATE, &token)
    // TODO: အောင်မြင်/မအောင်မြင် စစ် / check success

    // TODO: HANDLE dup ကြေညာပြီး DuplicateTokenEx(token,
    //         TOKEN_ALL_ACCESS, NULL, SecurityImpersonation,
    //         TokenPrimary, &dup)
    // TODO: စစ်၊ handle နှစ်ခုလုံး ပိတ် / check, close both
    return 0;
}
`,
    solution: `int main() {
    HANDLE token = NULL;
    BOOL ok = OpenProcessToken(GetCurrentProcess(),
        TOKEN_QUERY | TOKEN_DUPLICATE, &token);
    if (!ok) {
        DWORD err = GetLastError();
        return 1;
    }

    HANDLE dup = NULL;
    ok = DuplicateTokenEx(token, TOKEN_ALL_ACCESS, NULL,
        SecurityImpersonation, TokenPrimary, &dup);
    if (!ok) {
        DWORD err = GetLastError();
        CloseHandle(token);
        return 1;
    }

    CloseHandle(dup);
    CloseHandle(token);
    return 0;
}
`,
    requirements: [
      R('open', 20, 'allOf', { options: [
          { kind: 'call', names: ['OpenProcessToken'] },
          { kind: 'argBits', names: ['OpenProcessToken'], arg: 1, bits: 0x0008 | 0x0002 },
          { kind: 'argAddress', names: ['OpenProcessToken'], arg: 2, declaredTypes: ['HANDLE', 'auto'] } ] },
        ['OpenProcessToken: QUERY|DUPLICATE, &token', 'OpenProcessToken: QUERY|DUPLICATE, &token'],
        ['HANDLE token; OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY | TOKEN_DUPLICATE, &token);',
         'HANDLE token; OpenProcessToken(GetCurrentProcess(), TOKEN_QUERY | TOKEN_DUPLICATE, &token);'], true),
      R('open-check', 15, 'checked', { names: ['OpenProcessToken'] },
        ['Token ဖွင့် အောင်မြင်/မအောင်မြင် စစ်ထားတယ်', 'Token open is checked'],
        ['BOOL ok = OpenProcessToken(...); if (!ok) { ... }', 'BOOL ok = OpenProcessToken(...); if (!ok) { ... }']),
      R('dup', 25, 'anyOf', { options: [
          { kind: 'allOf', options: [
            { kind: 'call', names: ['DuplicateTokenEx'] },
            { kind: 'argFromCall', names: ['DuplicateTokenEx'], arg: 0, fromNames: ['OpenProcessToken'], fromOutArg: 2 },
            { kind: 'argAddress', names: ['DuplicateTokenEx'], arg: 5, declaredTypes: ['HANDLE', 'auto'] } ] },
          { kind: 'call', names: ['ImpersonateLoggedOnUser'] } ] },
        ['Token ကို duplicate လုပ်ထားတယ် (&dup)', 'Token duplicated (&dup)'],
        ['DuplicateTokenEx(token, TOKEN_ALL_ACCESS, NULL, SecurityImpersonation, TokenPrimary, &dup);',
         'DuplicateTokenEx(token, TOKEN_ALL_ACCESS, NULL, SecurityImpersonation, TokenPrimary, &dup);'], true),
      R('dup-check', 15, 'anyOf', { options: [
          { kind: 'checked', names: ['DuplicateTokenEx'] },
          { kind: 'checked', names: ['ImpersonateLoggedOnUser'] } ] },
        ['Duplicate အောင်မြင်/မအောင်မြင် စစ်ထားတယ်', 'Duplication is checked'],
        ['if (!ok) { ... }', 'if (!ok) { ... }']),
      R('closed', 25, 'allOf', { options: [
          { kind: 'closed', names: ['OpenProcessToken'], outArg: 2 },
          { kind: 'anyOf', options: [
            { kind: 'closed', names: ['DuplicateTokenEx'], outArg: 5 },
            { kind: 'call', names: ['RevertToSelf'] } ] } ] },
        ['Token handle တွေ ပိတ်ထားတယ်', 'Token handles are closed'],
        ['CloseHandle(dup); CloseHandle(token);', 'CloseHandle(dup); CloseHandle(token);']),
    ],
  },
];
