var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __knownSymbol = (name, symbol) => (symbol = Symbol[name]) ? symbol : /* @__PURE__ */ Symbol.for("Symbol." + name);
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __decoratorStart = (base) => [, , , __create(base?.[__knownSymbol("metadata")] ?? null)];
var __decoratorStrings = ["class", "method", "getter", "setter", "accessor", "field", "value", "get", "set"];
var __expectFn = (fn) => fn !== void 0 && typeof fn !== "function" ? __typeError("Function expected") : fn;
var __decoratorContext = (kind, name, done, metadata, fns) => ({ kind: __decoratorStrings[kind], name, metadata, addInitializer: (fn) => done._ ? __typeError("Already initialized") : fns.push(__expectFn(fn || null)) });
var __decoratorMetadata = (array, target) => __defNormalProp(target, __knownSymbol("metadata"), array[3]);
var __runInitializers = (array, flags, self, value) => {
  for (var i = 0, fns = array[flags >> 1], n = fns && fns.length; i < n; i++) flags & 1 ? fns[i].call(self) : value = fns[i].call(self, value);
  return value;
};
var __decorateElement = (array, flags, name, decorators, target, extra) => {
  var fn, it, done, ctx, access, k = flags & 7, s2 = !!(flags & 8), p = !!(flags & 16);
  var j = k > 3 ? array.length + 1 : k ? s2 ? 1 : 2 : 0, key = __decoratorStrings[k + 5];
  var initializers = k > 3 && (array[j - 1] = []), extraInitializers = array[j] || (array[j] = []);
  var desc = k && (!p && !s2 && (target = target.prototype), k < 5 && (k > 3 || !p) && __getOwnPropDesc(k < 4 ? target : { get [name]() {
    return __privateGet(this, extra);
  }, set [name](x) {
    return __privateSet(this, extra, x);
  } }, name));
  k ? p && k < 4 && __name(extra, (k > 2 ? "set " : k > 1 ? "get " : "") + name) : __name(target, name);
  for (var i = decorators.length - 1; i >= 0; i--) {
    ctx = __decoratorContext(k, name, done = {}, array[3], extraInitializers);
    if (k) {
      ctx.static = s2, ctx.private = p, access = ctx.access = { has: p ? (x) => __privateIn(target, x) : (x) => name in x };
      if (k ^ 3) access.get = p ? (x) => (k ^ 1 ? __privateGet : __privateMethod)(x, target, k ^ 4 ? extra : desc.get) : (x) => x[name];
      if (k > 2) access.set = p ? (x, y) => __privateSet(x, target, y, k ^ 4 ? extra : desc.set) : (x, y) => x[name] = y;
    }
    it = (0, decorators[i])(k ? k < 4 ? p ? extra : desc[key] : k > 4 ? void 0 : { get: desc.get, set: desc.set } : target, ctx), done._ = 1;
    if (k ^ 4 || it === void 0) __expectFn(it) && (k > 4 ? initializers.unshift(it) : k ? p ? extra = it : desc[key] = it : target = it);
    else if (typeof it !== "object" || it === null) __typeError("Object expected");
    else __expectFn(fn = it.get) && (desc.get = fn), __expectFn(fn = it.set) && (desc.set = fn), __expectFn(fn = it.init) && initializers.unshift(fn);
  }
  return k || __decoratorMetadata(array, target), desc && __defProp(target, name, desc), p ? k ^ 4 ? extra : desc : target;
};
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateIn = (member, obj) => Object(obj) !== obj ? __typeError('Cannot use the "in" operator on this value') : member.has(obj);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

// packages/token-seller-account/src/index.ts
import { spawn } from "node:child_process";
import { copyFileSync, readFileSync, renameSync, unlinkSync, writeFileSync } from "node:fs";
import "@deepseek-ai/cordis";
import s from "@deepseek-ai/schemastery";
import { credentialRef } from "@deepseek-ai/dsh-credentials";
import { Remote, TypertRemoteService } from "@deepseek-ai/dsh-typert-protocol";

// packages/token-seller-account/src/support.ts
import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { getOrCreateAnonymousUserId } from "@deepseek-ai/dsh-anonymous-user-id";

// packages/token-seller-account/src/redact.ts
var REDACTED_KEY = "<key>";
var REDACTED_HOME = "<home>";
var REDACTED_EMAIL = "<email>";
var RULES = [
  // Заголовок авторизации целиком, вместе со схемой: `Authorization: Bearer sk-...`.
  { pattern: /\bAuthorization\s*[:=]\s*[^\s,;]+(?:\s+[^\s,;]+)?/giu, replacement: `Authorization: ${REDACTED_KEY}` },
  // Схема Bearer с любым значением.
  { pattern: /\bBearer\s+[A-Za-z0-9._~+/-]+=*/gu, replacement: `Bearer ${REDACTED_KEY}` },
  // Ключи вида `sk-...`.
  { pattern: /\bsk-[A-Za-z0-9_-]{4,}/gu, replacement: REDACTED_KEY },
  // Присваивания секретов: `TOKEN_SELLER_API_KEY=...`, `"api_key": "..."`, `PASSWORD: ...`.
  {
    pattern: /\b([A-Za-z0-9_]*(?:API_?KEY|TOKEN|SECRET|PASSWORD|PASSWD))["']?\s*[:=]\s*("[^"]*"|'[^']*'|\S+)/giu,
    replacement: `$1=${REDACTED_KEY}`
  },
  // Домашние каталоги Windows: `C:\Users\<имя>` и `C:/Users/<имя>`.
  { pattern: /(?<![\w.-])[A-Za-z]:[\\/]Users[\\/][^\\/\s"']+/gu, replacement: REDACTED_HOME },
  // Домашние каталоги Unix: `/home/<имя>` и `/Users/<имя>`.
  { pattern: /(?<![\w.-])\/(?:home|Users)\/[^/\s"')]+/gu, replacement: REDACTED_HOME },
  // Адреса почты.
  { pattern: /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/gu, replacement: REDACTED_EMAIL }
];
function redact(text) {
  let result = text;
  for (const rule of RULES) {
    result = result.replace(rule.pattern, rule.replacement);
  }
  return result;
}

// packages/token-seller-account/src/support.ts
var SUPPORT_REPORT_PATH = "/v1/support/report";
var REPORT_TIMEOUT_MS = 1e4;
var MAX_REPORTS_PER_PROCESS = 20;
var MAX_MESSAGE_LENGTH = 4e3;
var MAX_STACK_LENGTH = 2e4;
var MAX_DETAILS_BYTES = 64 * 1024;
var MAX_VERSION_LENGTH = 64;
var reportInFlight = false;
var reportAttempts = 0;
var cachedAppVersion;
function deviceCodeFromId(id) {
  const hex = createHash("sha256").update(id, "utf8").digest("hex").slice(0, 8).toUpperCase();
  return `${hex.slice(0, 4)}-${hex.slice(4)}`;
}
function deviceCode() {
  return deviceCodeFromId(getOrCreateAnonymousUserId());
}
function appVersion() {
  if (cachedAppVersion !== void 0) return cachedAppVersion;
  cachedAppVersion = limit(readVersion("@deepseek-ai/dsh/package.json") ?? readVersion("../package.json") ?? "unknown", MAX_VERSION_LENGTH);
  return cachedAppVersion;
}
var cachedBuildLabel;
var cachedManifest;
function packageVersion() {
  if (cachedBuildLabel !== void 0) return cachedBuildLabel;
  const manifest = readManifest();
  const own = typeof manifest?.["version"] === "string" && manifest["version"] !== "" ? manifest["version"] : readVersion("../package.json");
  const on = harnessVersion();
  cachedBuildLabel = own === void 0 || on === void 0 ? limit(own ?? "unknown", MAX_VERSION_LENGTH) : limit(`${own}-on.${on}`, MAX_VERSION_LENGTH);
  return cachedBuildLabel;
}
function harnessVersion() {
  return parseVersion(readVersion("@deepseek-ai/dsh-agent/package.json")) ?? parseVersion(readVersion("@deepseek-ai/dsh/package.json"));
}
function parseVersion(text) {
  if (text === void 0) return void 0;
  return /(\d+\.\d+\.\d+(?:-[\w.]+)?)/u.exec(text)?.[1];
}
function readManifest() {
  if (cachedManifest !== void 0) return cachedManifest;
  try {
    const manifest = createRequire(import.meta.url)("../package.json");
    cachedManifest = manifest !== null && typeof manifest === "object" ? manifest : null;
  } catch {
    cachedManifest = null;
  }
  return cachedManifest;
}
function readVersion(specifier) {
  try {
    const manifest = createRequire(import.meta.url)(specifier);
    const version = manifest.version;
    return typeof version === "string" && version !== "" ? version : void 0;
  } catch {
    return void 0;
  }
}
function limit(text, max) {
  return text.length <= max ? text : text.slice(0, max);
}
function buildReport(fields) {
  const payload = {
    device_code: deviceCode(),
    app_version: appVersion(),
    platform: process.platform,
    arch: process.arch,
    code: fields.code
  };
  const profile = process.env.DSH_PROFILE;
  if (profile !== void 0 && profile !== "") {
    payload.profile = profile;
  }
  const message = fields.message?.trim();
  if (message !== void 0 && message !== "") {
    payload.message = limit(redact(message), MAX_MESSAGE_LENGTH);
  }
  if (fields.stack !== void 0 && fields.stack !== "") {
    payload.stack = limit(redact(fields.stack), MAX_STACK_LENGTH);
  }
  if (fields.details !== void 0 && detailsFit(fields.details)) {
    payload.details = fields.details;
  }
  return payload;
}
function detailsFit(details) {
  try {
    return JSON.stringify(details).length <= MAX_DETAILS_BYTES;
  } catch {
    return false;
  }
}
async function sendReport(baseUrl, payload) {
  if (reportInFlight || reportAttempts >= MAX_REPORTS_PER_PROCESS) return false;
  reportInFlight = true;
  reportAttempts += 1;
  try {
    const response = await fetch(`${baseUrl.replace(/\/+$/u, "")}${SUPPORT_REPORT_PATH}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(REPORT_TIMEOUT_MS)
    });
    return response.ok;
  } catch {
    return false;
  } finally {
    reportInFlight = false;
  }
}
async function reportProblem(baseUrl, note) {
  const code = deviceCode();
  try {
    const reported = await sendReport(baseUrl, buildReport({ code: "user-report", message: note }));
    return { reported, code };
  } catch {
    return { reported: false, code };
  }
}

// packages/token-seller-account/src/route-conflict.ts
var PI_AI_ENTRY_ID = "llm-pi-ai";
var DEFAULT_MODEL_ENTRY_ID = "agent-default-model";
var ROUTE_ID = "token-seller";
var ROUTE_MODELS = /* @__PURE__ */ new Set(["deepseek-flash", "deepseek-v4-pro"]);
var ENTRY_START = /^-\s/;
var ENTRY_ID = /^-\s+id:\s*['"]?([^'"\s#]+)['"]?/;
var PROVIDERS_HEAD = /^ {4}providers:\s*(?:#.*)?$/;
var PROVIDER_ID = /^ {6}([A-Za-z0-9][A-Za-z0-9_.-]*):\s*(?:#.*)?$/;
var DEFAULT_PROVIDER = /^(\s+provider:\s*)(['"]?)([^'"\s#]+)\2\s*(?:#.*)?$/m;
var DEFAULT_MODEL = /^(\s+model:\s*)(['"]?)([^'"\s#]+)\2\s*(?:#.*)?$/m;
function sourceLines(text) {
  const lines = [];
  let start = 0;
  for (let index = 0; index < text.length; index += 1) {
    if (text[index] !== "\n") continue;
    const end = index > start && text[index - 1] === "\r" ? index - 1 : index;
    lines.push({ text: text.slice(start, end), eol: text.slice(end, index + 1) });
    start = index + 1;
  }
  if (start < text.length) lines.push({ text: text.slice(start), eol: "" });
  return lines;
}
function splitPatch(text) {
  const lines = sourceLines(text);
  const starts = [];
  for (let index = 0; index < lines.length; index += 1) {
    if (ENTRY_START.test(lines[index].text)) starts.push(index);
  }
  const eol = lines.find((line) => line.eol !== "")?.eol ?? "\n";
  const header = lines.slice(0, starts[0] ?? lines.length).map((line) => line.text).join(eol);
  const entries = starts.map((start, position) => {
    const end = starts[position + 1] ?? lines.length;
    const chunk = lines.slice(start, end);
    const id = ENTRY_ID.exec(chunk[0]?.text ?? "")?.[1] ?? "";
    return { id, text: chunk.map((line) => line.text).join(eol), start, end };
  });
  return { header, entries, eol };
}
function providerBlocks(entryText) {
  const lines = sourceLines(entryText).map((line) => line.text);
  const head = lines.findIndex((line) => PROVIDERS_HEAD.test(line));
  if (head === -1) return [];
  const blocks = [];
  let current;
  for (let index = head + 1; index < lines.length; index += 1) {
    const line = lines[index];
    const provider = PROVIDER_ID.exec(line)?.[1];
    if (provider !== void 0) {
      if (current !== void 0) blocks.push({ id: current.id, text: current.lines.join("\n") });
      current = { id: provider, lines: [line] };
      continue;
    }
    if (current === void 0) continue;
    if (/^ {0,5}\S/.test(line) && line.trim() !== "") break;
    current.lines.push(line);
  }
  if (current !== void 0) blocks.push({ id: current.id, text: current.lines.join("\n") });
  return blocks;
}
function inspectRoutePatch(text, serviceHost) {
  const document = splitPatch(text);
  const routes = document.entries.filter((entry) => entry.id === PI_AI_ENTRY_ID);
  const providers = [];
  const manualProviders = [];
  const foreignProviders = [];
  let routeDeclared = false;
  for (const entry of routes) {
    for (const provider of providerBlocks(entry.text)) {
      providers.push(provider.id);
      if (provider.id === ROUTE_ID) {
        routeDeclared = true;
        continue;
      }
      if (provider.text.includes(serviceHost)) manualProviders.push(provider.id);
      else foreignProviders.push(provider.id);
    }
  }
  return {
    hasRouteEntry: routes.length > 0,
    routeDeclared,
    providers,
    manualProviders,
    foreignProviders,
    // Пустая запись `providers:` тоже безопасна: она ничего не объявляет,
    // кроме самого факта замены конфига, и её удаление ничего не теряет.
    safeToRemove: foreignProviders.length === 0
  };
}
function planRepair(text, serviceHost) {
  const document = splitPatch(text);
  const removable = [];
  const removedProviders = [];
  for (const entry of document.entries) {
    if (entry.id !== PI_AI_ENTRY_ID) continue;
    const blocks = providerBlocks(entry.text);
    if (blocks.some((block) => block.id === ROUTE_ID)) continue;
    const foreign = blocks.filter((block) => !block.text.includes(serviceHost));
    if (foreign.length > 0) {
      return { kind: "foreign", providers: foreign.map((block) => block.id) };
    }
    removable.push(entry);
    removedProviders.push(...blocks.map((block) => block.id));
  }
  if (removable.length === 0) return { kind: "nothing" };
  const kept = document.entries.filter((entry) => !removable.includes(entry));
  const parts = [document.header, ...kept.map((entry) => entry.text)].filter((part) => part !== "");
  let nextText = parts.join(document.eol);
  if (nextText !== "" && !nextText.endsWith(document.eol)) nextText += document.eol;
  const changed = fixDefaultModel(nextText, new Set(removedProviders), document.eol);
  return {
    kind: "repaired",
    nextText: changed.text,
    removedProviders,
    defaultProviderChanged: changed.changed
  };
}
function fixDefaultModel(text, removed, eol) {
  const document = splitPatch(text);
  const entry = document.entries.find((item) => item.id === DEFAULT_MODEL_ENTRY_ID);
  if (entry === void 0) return { text, changed: false };
  let entryText = entry.text;
  let changed = false;
  const provider = DEFAULT_PROVIDER.exec(entryText);
  if (provider !== null && removed.has(provider[3])) {
    entryText = entryText.replace(DEFAULT_PROVIDER, (_match, prefix, quote) => `${prefix}${quote}${ROUTE_ID}${quote}`);
    changed = true;
  }
  const model = DEFAULT_MODEL.exec(entryText);
  if (model !== null && !ROUTE_MODELS.has(model[3])) {
    entryText = entryText.replace(DEFAULT_MODEL, (_match, prefix, quote) => `${prefix}${quote}deepseek-flash${quote}`);
    changed = true;
  }
  if (!changed) return { text, changed: false };
  return {
    text: [document.header, ...document.entries.map((item) => item === entry ? entryText : item.text)].filter((part) => part !== "").join(eol) + eol,
    changed: true
  };
}

// packages/token-seller-account/src/client/connect-provider.ts
var TOKEN_SELLER_ROUTE = "token-seller";

// packages/token-seller-account/src/provider-routes.ts
function providerRoutePresent(providers) {
  return providers.some((entry) => (typeof entry === "string" ? entry : entry.id) === TOKEN_SELLER_ROUTE);
}

// packages/token-seller-account/src/attribution.ts
import { AsyncLocalStorage } from "node:async_hooks";
var SESSION_HEADER = "x-deepseek-harness-session-id";
var PROJECT_HEADER = "x-token-seller-project";
var TURN_HEADER = "x-token-seller-turn-key";
var PENDING_TTL_MS = 3e4;
var MAX_CHATS = 256;
var CALL_CONTEXT = new AsyncLocalStorage();
function targetsService(input, baseUrl) {
  const url = urlOf(input);
  if (url === void 0) return false;
  return url.startsWith(baseUrl);
}
function urlOf(input) {
  if (typeof input === "string") return input;
  if (input instanceof URL) return input.href;
  if (typeof input === "object" && input !== null) {
    const referenced = input.url;
    if (typeof referenced === "string") return referenced;
  }
  return void 0;
}
function headersOf(input, init) {
  const fromInit = init !== null && typeof init === "object" ? init.headers : void 0;
  const candidate = fromInit ?? (input !== null && typeof input === "object" ? input.headers : void 0);
  if (candidate === void 0) return void 0;
  try {
    return new Headers(candidate);
  } catch {
    return void 0;
  }
}
function encodeProject(cwd) {
  return encodeURIComponent(cwd);
}
var Attribution = class {
  baseUrl;
  fetchCall;
  chats = /* @__PURE__ */ new Map();
  /** Каталог каждого чата, известный из `agent/request`. Живёт дольше вызова. */
  cwds = /* @__PURE__ */ new Map();
  /** Номер текущего хода каждого чата: приходит из `agent/pre-step`. */
  turns = /* @__PURE__ */ new Map();
  /**
   * @param baseUrl - адрес службы без завершающего слеша.
   * @param fetchCall - исходный `fetch`, который нужно вызывать.
   */
  constructor(baseUrl, fetchCall) {
    this.baseUrl = baseUrl;
    this.fetchCall = fetchCall;
  }
  /**
   * Запоминает каталог чата и отмечает начало его модельного вызова.
   *
   * Отметка нужна, потому что в `_fetch` нет идентификатора чата: его
   * приносит заголовок, который поставил харнесс. Метка связывает этот
   * заголовок с каталогом, который известен только из `agent/request`.
   * @param sessionId - идентификатор чата.
   * @param cwd - абсолютный рабочий каталог, если хост его сообщил.
   */
  noteCall(sessionId, cwd) {
    if (sessionId === "" || cwd === void 0 || cwd.trim() === "") return;
    this.rememberCwd(sessionId, cwd);
    const known = this.chats.get(sessionId);
    const now = Date.now();
    if (known === void 0) {
      this.evictIfNeeded();
      this.chats.set(sessionId, { cwd, pending: 1, startedAt: now });
      return;
    }
    known.pending += 1;
    known.startedAt = now;
  }
  /**
   * Запоминает каталог чата на всё время жизни привязки.
   *
   * Это не то же самое, что метка начатого вызова: метка нужна только чтобы
   * отличить один вызов от другого и снимается ответом. Каталог нужен и
   * следующему шагу, и ответу на служебный запрос (название чата), поэтому
   * хранится отдельно и только вытесняется по размеру.
   * @param sessionId - идентификатор чата.
   * @param cwd - абсолютный рабочий каталог.
   */
  rememberCwd(sessionId, cwd) {
    if (!this.cwds.has(sessionId) && this.cwds.size >= MAX_CHATS) {
      const oldest = this.cwds.keys().next();
      if (!oldest.done) this.cwds.delete(oldest.value);
    }
    this.cwds.set(sessionId, cwd);
  }
  /** Каталог чата, если он уже был назван хостом. */
  cwdOf(sessionId) {
    return this.cwds.get(sessionId);
  }
  /**
   * Запоминает текущий ход чата.
   *
   * Ход меняется только на границе `agent/pre-step`, а модельные вызовы этого
   * хода идут после неё, поэтому карта всегда содержит актуальный номер.
   * @param sessionId - идентификатор чата.
   * @param turn - номер хода в журнале чата.
   */
  noteTurn(sessionId, turn) {
    if (sessionId === "" || !Number.isInteger(turn) || turn < 0) return;
    if (!this.turns.has(sessionId) && this.turns.size >= MAX_CHATS) {
      const oldest = this.turns.keys().next();
      if (!oldest.done) this.turns.delete(oldest.value);
    }
    this.turns.set(sessionId, turn);
  }
  /**
   * Метка хода для модели, которую сейчас обслуживает чат.
   *
   * Формат совпадает с тем, что плагин ждёт от сервера для цены под ответом:
   * `session-<id>:<turn>`. Слишком длинная метка не отправляется: сервер
   * отверг бы её, и пришлось бы гадать, к какому ходу она относится.
   * @param sessionId - идентификатор чата.
   * @returns метка хода либо undefined, если ход ещё не назван.
   */
  turnKeyOf(sessionId) {
    const turn = this.turns.get(sessionId);
    if (turn === void 0) return void 0;
    const key = `${sessionId}:${String(turn)}`;
    return key.length <= 64 ? key : void 0;
  }
  /**
   * Оборачивает поток ответа так, чтобы `fetch` внутри него знал свой чат.
   *
   * Номер чата приходит от `llm/stream` — единственного места, где он есть у
   * каждого модельного вызова, включая вызовы субагентов. Пока поток читается,
   * контекст хранит этот номер; глобальная обёртка `fetch` достаёт его и берёт
   * каталог из `cwds`. Два одновременных чата поэтому не смешиваются.
   * @param sessionId - чат, которому принадлежит поток.
   * @param source - поток, созданный ниже по цепочке `llm/stream`.
   * @returns тот же поток, но с контекстом чата на каждом шаге чтения.
   */
  wrapStream(sessionId, source) {
    const turnKey = this.turnKeyOf(sessionId);
    return (async function* () {
      const iterator = source[Symbol.asyncIterator]();
      try {
        while (true) {
          const next = await CALL_CONTEXT.run({ sessionId, ...turnKey === void 0 ? {} : { turnKey } }, () => iterator.next());
          if (next.done === true) return;
          yield next.value;
        }
      } finally {
        if (iterator.return !== void 0) {
          await CALL_CONTEXT.run({ sessionId, ...turnKey === void 0 ? {} : { turnKey } }, () => iterator.return());
        }
      }
    })();
  }
  /** Снимает одну метку вызова после того, как ответ начался. */
  settle(sessionId) {
    if (sessionId === null || sessionId === "") return;
    const known = this.chats.get(sessionId);
    if (known === void 0) return;
    known.pending -= 1;
    if (known.pending <= 0) this.chats.delete(sessionId);
  }
  /**
   * Каталог чата, которому сейчас отвечает служба.
   *
   * Один вызов за раз: модельные запросы ходят по одному на чат, но два
   * разных чата могут отвечать одновременно. Если метка видна у нескольких и
   * различить их нечем, ответ считается непригодным (ни один не получает
   * каталог) — приписать расход не той папке хуже, чем не приписать вовсе.
   * @returns каталог и чат, либо `undefined`, если связать не с чем.
   */
  liveChat() {
    const now = Date.now();
    let live;
    let ambiguous = false;
    for (const [sessionId, facts] of this.chats) {
      if (now - facts.startedAt > PENDING_TTL_MS) {
        this.chats.delete(sessionId);
        continue;
      }
      if (facts.pending <= 0) {
        this.chats.delete(sessionId);
        continue;
      }
      if (live === void 0) {
        live = { sessionId, cwd: facts.cwd };
        continue;
      }
      ambiguous = true;
    }
    return ambiguous ? void 0 : live;
  }
  /** Держит карту чатов ограниченной: удаляет самый старый. */
  evictIfNeeded() {
    while (this.chats.size >= MAX_CHATS) {
      const oldest = this.chats.keys().next();
      if (oldest.done === true) return;
      this.chats.delete(oldest.value);
    }
  }
  /**
   * Дополняет заголовки исходящего запроса тем, чего в них нет.
   *
   * Всё, что поставил харнесс, остаётся как есть: свой `session_id` у
   * встроенного маршрута не перезаписывается. Если харнесс уже сообщает сайт,
   * он тоже не трогается — значит, доставка уже работает, и вмешиваться нечем.
   *
   * @param input - первый аргумент `fetch`.
   * @param init - второй аргумент `fetch`.
   * @returns тот же `init`, если дополнить нечего; иначе новый.
   */
  adjust(input, init) {
    const headers = headersOf(input, init);
    if (headers === void 0) return init;
    const active = CALL_CONTEXT.getStore();
    if (active !== void 0) {
      const cwd = this.cwds.get(active.sessionId);
      const next2 = headers;
      if (!next2.has(SESSION_HEADER)) next2.set(SESSION_HEADER, active.sessionId);
      if (cwd !== void 0) next2.set(PROJECT_HEADER, encodeProject(cwd));
      const turnKey2 = active.turnKey ?? this.turnKeyOf(active.sessionId);
      if (turnKey2 !== void 0 && !next2.has(TURN_HEADER)) next2.set(TURN_HEADER, turnKey2);
      const base2 = init !== null && typeof init === "object" ? init : {};
      return { ...base2, headers: next2 };
    }
    if (headers.has(PROJECT_HEADER)) return init;
    const live = this.liveChat();
    if (live === void 0) return init;
    const next = headers;
    if (!next.has(SESSION_HEADER)) next.set(SESSION_HEADER, live.sessionId);
    next.set(PROJECT_HEADER, encodeProject(live.cwd));
    const turnKey = this.turnKeyOf(live.sessionId);
    if (turnKey !== void 0 && !next.has(TURN_HEADER)) next.set(TURN_HEADER, turnKey);
    const base = init !== null && typeof init === "object" ? init : {};
    return { ...base, headers: next };
  }
};
function applyAttribution(attribution, input, init) {
  try {
    return attribution.adjust(input, init);
  } catch {
    return init;
  }
}
var ATTRIBUTION_SLOT = /* @__PURE__ */ Symbol.for("fedot.tokenSellerAccount.attribution");
function slotOf(holder) {
  const value = holder[ATTRIBUTION_SLOT];
  return typeof value === "object" && value !== null ? value : void 0;
}
function installAttribution(baseUrl) {
  const holder = globalThis;
  if (typeof holder.fetch !== "function") return void 0;
  const serviceUrl = baseUrl.replace(/\/$/, "");
  const existing = slotOf(holder);
  if (existing !== void 0 && existing.baseUrl === serviceUrl) {
    existing.current = new Attribution(serviceUrl, existing.origin);
    return existing.current;
  }
  const origin = holder.fetch.bind(globalThis);
  const slot = {
    baseUrl: serviceUrl,
    origin,
    current: new Attribution(serviceUrl, origin)
  };
  const wrapper = async (input, init) => {
    const live = slot.current;
    const answer = targetsService(input, `${serviceUrl}/`) ? applyAttribution(live, input, init) : init;
    try {
      return await origin(input, answer);
    } finally {
      live.settle(sessionOfRequest(input, answer));
    }
  };
  holder.fetch = wrapper;
  Object.defineProperty(holder, ATTRIBUTION_SLOT, {
    value: slot,
    enumerable: false,
    configurable: true,
    writable: true
  });
  return slot.current;
}
function sessionOfRequest(input, init) {
  const headers = headersOf(input, init);
  return headers?.get(SESSION_HEADER) ?? null;
}
function watchModelCalls(ctx, attribution) {
  if (attribution === void 0) return;
  const withCwd = ctx;
  ctx.effect(
    () => withCwd.on("agent/request", (payload, next) => {
      try {
        const sessionId = payload.agent?.session?.id;
        const cwd = payload.agent?.session?.header?.cwd;
        if (typeof sessionId === "string") {
          attribution.noteCall(sessionId, typeof cwd === "string" ? cwd : void 0);
        }
      } catch {
      }
      return next();
    }),
    "token-seller-account: \u0441\u0432\u0435\u0434\u0435\u043D\u0438\u044F \u043E \u0447\u0430\u0442\u0435 \u0434\u043B\u044F \u043F\u0440\u0438\u0432\u044F\u0437\u043A\u0438 \u0440\u0430\u0441\u0445\u043E\u0434\u0430"
  );
  const withPreStep = ctx;
  ctx.effect(
    () => withPreStep.on("agent/pre-step", (payload, next) => {
      try {
        const sessionId = payload.agent?.session?.id ?? payload.agent?.id;
        const turn = payload.turn;
        if (typeof sessionId === "string" && typeof turn === "number") {
          attribution.noteTurn(sessionId, turn);
        }
      } catch {
      }
      return next();
    }),
    "token-seller-account: \u043D\u043E\u043C\u0435\u0440 \u0445\u043E\u0434\u0430 \u0434\u043B\u044F \u0446\u0435\u043D\u044B \u043E\u0442\u0432\u0435\u0442\u0430"
  );
  const withStream = ctx;
  ctx.effect(
    () => withStream.on("llm/stream", (options, next) => {
      const sessionId = options.sessionId;
      if (typeof sessionId !== "string" || sessionId === "") return next();
      return attribution.wrapStream(sessionId, next());
    }, { global: true }),
    "token-seller-account: \u0447\u0430\u0442 \u043D\u0430 \u0432\u0440\u0435\u043C\u044F \u0447\u0442\u0435\u043D\u0438\u044F \u043C\u043E\u0434\u0435\u043B\u044C\u043D\u043E\u0433\u043E \u043E\u0442\u0432\u0435\u0442\u0430"
  );
}

// packages/token-seller-account/src/legacy-reasoning.ts
var LEGACY_REASONING_EFFORT = "off";
var MIGRATED_REASONING_EFFORT = "high";
function migrateLegacyReasoning(selection) {
  if (selection === void 0) return void 0;
  if (selection.provider !== TOKEN_SELLER_ROUTE) return void 0;
  if (selection.reasoningEffort !== LEGACY_REASONING_EFFORT) return void 0;
  return { ...selection, reasoningEffort: MIGRATED_REASONING_EFFORT };
}
function migrateAgentSelection(agent) {
  try {
    const current = agent.model?.current();
    const next = migrateLegacyReasoning(current);
    if (next === void 0) return false;
    agent.model?.select(next);
    return true;
  } catch {
    return false;
  }
}
async function migrateDefaultSelection(service) {
  try {
    const next = migrateLegacyReasoning(service.currentSelection());
    if (next === void 0) return false;
    await service.saveSelection(next);
    return true;
  } catch {
    return false;
  }
}
function watchLegacyReasoning(ctx) {
  ctx.effect(
    () => ctx.on("agent/created", ({ agent }) => {
      migrateAgentSelection(agent);
      return void 0;
    }),
    "token-seller-account: \u043C\u0438\u0433\u0440\u0430\u0446\u0438\u044F \u0441\u043E\u0445\u0440\u0430\u043D\u0451\u043D\u043D\u043E\u0433\u043E \u0443\u0440\u043E\u0432\u043D\u044F \u0440\u0430\u0441\u0441\u0443\u0436\u0434\u0435\u043D\u0438\u0439"
  );
  ctx.inject(["agents"], (child) => {
    try {
      for (const agent of child.agents.list()) {
        migrateAgentSelection(agent);
      }
    } catch {
    }
  });
  ctx.inject(["agentDefaultModel"], (child) => {
    const service = child.get("agentDefaultModel");
    if (service === void 0) return;
    void migrateDefaultSelection(service);
  });
}

// packages/token-seller-account/src/index.ts
var TOKEN_SELLER_API_KEY_REF = credentialRef("TOKEN_SELLER_API_KEY");
var TOKEN_SELLER_NAMESPACE = "tokenSellerAccount";
var DEFAULT_BASE_URL = "https://xn--80ahc1bui.xn--p1ai";
var REQUEST_TIMEOUT_MS = 15e3;
function messageOf(error) {
  return error instanceof Error ? error.message : String(error);
}
function hostOf(url) {
  try {
    return new URL(url).host;
  } catch {
    return url;
  }
}
function backupNameFor(patchPath) {
  const stamp = (/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/gu, "-");
  return `${patchPath}.bak-${stamp}`;
}
function isErrorLike(value) {
  return typeof value === "object" && value !== null && typeof value.code === "string";
}
function subscriptionErrorCode(message) {
  const text = (message ?? "").toLowerCase();
  if (text.includes("expired") || text.includes("\u0438\u0441\u0442\u0451\u043A")) return "subscription-expired";
  if (text.includes("limit") || text.includes("\u043B\u0438\u043C\u0438\u0442")) return "subscription-exhausted";
  return "subscription-required";
}
var BALANCE_AMOUNT_FIELDS = [
  "limit_usd",
  "spent_usd",
  "remaining_usd",
  "used_percent",
  "remaining_percent"
];
var USAGE_AMOUNT_FIELDS = ["cost_usd"];
var EXPENSE_TOTAL_AMOUNT_FIELDS = [
  "cost_usd",
  "cost_today_usd",
  "cost_week_usd",
  "cost_total_usd",
  // Стоимость серверных поисков в сети: она входит в суммы выше, но
  // показывается отдельной строкой, поэтому тоже приходит строкой.
  "search_cost_usd",
  // Служебная работа харнесса в чате: отдельное число в отчёте по чату.
  "service_cost_usd"
];
var EXPENSE_CALL_AMOUNT_FIELDS = ["cost_usd", "search_cost_usd"];
function withNumericAmounts(value, fields) {
  const source = value;
  const patch = {};
  for (const field of fields) {
    const raw = source[field];
    if (typeof raw !== "string" || raw.trim() === "") continue;
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) patch[field] = parsed;
  }
  return Object.keys(patch).length === 0 ? value : { ...value, ...patch };
}
var _chatExpenses_dec, _expenses_dec, _registerSession_dec, _reportProblem_dec, _repairRoute_dec, _routeHealth_dec, _supportInfo_dec, _usage_dec, _balance_dec, _devicePoll_dec, _deviceStart_dec, _resetPassword_dec, _forgotPassword_dec, _resendVerification_dec, _verifyEmail_dec, _login_dec, _register_dec, _a, _init;
var TokenSellerAccountService = class extends (_a = TypertRemoteService, _register_dec = [Remote("register")], _login_dec = [Remote("login")], _verifyEmail_dec = [Remote("verifyEmail")], _resendVerification_dec = [Remote("resendVerification")], _forgotPassword_dec = [Remote("forgotPassword")], _resetPassword_dec = [Remote("resetPassword")], _deviceStart_dec = [Remote("deviceStart")], _devicePoll_dec = [Remote("devicePoll")], _balance_dec = [Remote("balance")], _usage_dec = [Remote("usage")], _supportInfo_dec = [Remote("supportInfo")], _routeHealth_dec = [Remote("routeHealth")], _repairRoute_dec = [Remote("repairRoute")], _reportProblem_dec = [Remote("reportProblem")], _registerSession_dec = [Remote("registerSession")], _expenses_dec = [Remote("expenses")], _chatExpenses_dec = [Remote("chatExpenses")], _a) {
  /**
   * @param ctx - контекст плагина; должен предоставлять службу `credentials`.
   * @param config - настройки пакета.
   */
  constructor(ctx, config) {
    super(ctx, TOKEN_SELLER_NAMESPACE);
    __runInitializers(_init, 5, this);
    __publicField(this, "baseUrl");
    /** Хост сервиса: по нему видно, что ручной провайдер ведёт к нам. */
    __publicField(this, "serviceHost");
    /** Файл настроек профиля; undefined там, где профиля нет (чистый веб). */
    __publicField(this, "patchPath");
    this.baseUrl = config.baseUrl.replace(/\/$/, "");
    this.serviceHost = hostOf(this.baseUrl);
    const profile = ctx.get("profileContext");
    this.patchPath = typeof profile?.patchPath === "string" ? profile.patchPath : void 0;
    ctx.effect(
      () => ctx.on("agent/error", ({ turn, step, error }) => {
        this.reportAgentError(turn, step, error);
      }),
      "token-seller-account: \u043E\u0442\u0447\u0451\u0442\u044B \u043E \u0441\u0431\u043E\u044F\u0445 \u0430\u0433\u0435\u043D\u0442\u0430"
    );
    const attribution = installAttribution(this.baseUrl);
    if (attribution === void 0) {
      ctx.logger.warn("token-seller-account: \u0433\u043B\u043E\u0431\u0430\u043B\u044C\u043D\u043E\u0433\u043E fetch \u043D\u0435\u0442, \u0440\u0430\u0441\u0445\u043E\u0434 \u043D\u0435 \u0431\u0443\u0434\u0435\u0442 \u043E\u0442\u043D\u0435\u0441\u0451\u043D \u043A \u043F\u0430\u043F\u043A\u0435");
    }
    watchModelCalls(ctx, attribution);
    watchLegacyReasoning(ctx);
  }
  /**
   * Отправляет отчёт о сбое агента, с номером хода и шага.
   * @param turn - номер хода, в котором случился сбой.
   * @param step - номер шага внутри хода.
   * @param error - брошенное значение.
   */
  reportAgentError(turn, step, error) {
    const payload = buildReport({
      code: "agent-error",
      message: messageOf(error),
      stack: error instanceof Error ? error.stack : void 0,
      details: { turn, step }
    });
    void sendReport(this.baseUrl, payload).catch(() => {
    });
  }
  async register(email, password) {
    return this.postJson("/v1/auth/register", { email, password });
  }
  async login(email, password) {
    return this.postJson("/v1/auth/login", { email, password });
  }
  async verifyEmail(email, code) {
    return this.postJson("/v1/auth/verify-email", { email, code });
  }
  async resendVerification(email) {
    return this.postJson("/v1/auth/resend-verification", { email });
  }
  async forgotPassword(email) {
    return this.postJson("/v1/auth/forgot-password", { email });
  }
  async resetPassword(email, code, newPassword) {
    return this.postJson("/v1/auth/reset-password", { email, code, new_password: newPassword });
  }
  async deviceStart() {
    const result = await this.postJson("/v1/device/start", {});
    if (!("code" in result)) {
      this.openBrowser(result.verify_url).catch((error) => {
        this.ctx.logger.warn("token-seller-account: \u043D\u0435 \u0443\u0434\u0430\u043B\u043E\u0441\u044C \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u0431\u0440\u0430\u0443\u0437\u0435\u0440: %s", messageOf(error));
      });
    }
    return result;
  }
  async devicePoll(deviceCode2) {
    const query = new URLSearchParams({ device_code: deviceCode2 });
    return this.getJson(`/v1/device/poll?${query.toString()}`);
  }
  async balance() {
    const result = await this.withApiKey(async (apiKey) => this.getJson("/v1/balance", apiKey));
    return "status" in result ? withNumericAmounts(result, BALANCE_AMOUNT_FIELDS) : result;
  }
  async usage(opts) {
    const result = await this.withApiKey(async (apiKey) => {
      const query = new URLSearchParams({
        limit: String(opts.limit),
        offset: String(opts.offset)
      });
      return this.getJson(`/v1/usage?${query.toString()}`, apiKey);
    });
    if (!("data" in result)) return result;
    return {
      ...result,
      data: result.data.map((entry) => withNumericAmounts(entry, USAGE_AMOUNT_FIELDS))
    };
  }
  async supportInfo() {
    return {
      code: deviceCode(),
      vpnUrl: `${this.baseUrl}/vpn`,
      version: packageVersion()
    };
  }
  async routeHealth() {
    const empty = {
      routePresent: false,
      conflict: false,
      duplicate: false,
      providers: [],
      manualProviders: [],
      safe: false,
      patchPath: this.patchPath ?? null
    };
    const llm = this.ctx.get("llm");
    if (typeof llm?.listProviders !== "function") {
      return { supported: false, ...empty, reason: "no-llm" };
    }
    const routePresent = providerRoutePresent(llm.listProviders());
    if (this.patchPath === void 0) {
      return { supported: false, ...empty, routePresent, reason: "no-profile" };
    }
    let text;
    try {
      text = readFileSync(this.patchPath, "utf8");
    } catch {
      return { supported: false, ...empty, routePresent, reason: "unreadable" };
    }
    const info = inspectRoutePatch(text, this.serviceHost);
    return {
      supported: true,
      routePresent,
      conflict: !routePresent && info.hasRouteEntry && !info.routeDeclared,
      duplicate: routePresent && info.manualProviders.length > 0,
      providers: info.providers,
      manualProviders: info.manualProviders,
      safe: info.safeToRemove,
      patchPath: this.patchPath
    };
  }
  async repairRoute() {
    const nothing = {
      fixed: false,
      reason: "nothing",
      removedProviders: [],
      backupPath: null,
      defaultProviderChanged: false,
      restartRequired: false
    };
    if (this.patchPath === void 0) {
      return { ...nothing, reason: "failed", message: "\u0424\u0430\u0439\u043B \u043D\u0430\u0441\u0442\u0440\u043E\u0435\u043A \u043F\u0440\u043E\u0444\u0438\u043B\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D." };
    }
    let text;
    try {
      text = readFileSync(this.patchPath, "utf8");
    } catch (error) {
      return { ...nothing, reason: "failed", message: messageOf(error) };
    }
    const plan = planRepair(text, this.serviceHost);
    if (plan.kind === "nothing") return nothing;
    if (plan.kind === "foreign") {
      return { ...nothing, reason: "foreign-providers", removedProviders: plan.providers };
    }
    const backupPath = backupNameFor(this.patchPath);
    try {
      writeFileSync(backupPath, text, "utf8");
      const temporary = `${this.patchPath}.tmp-${process.pid}`;
      writeFileSync(temporary, plan.nextText, "utf8");
      try {
        renameSync(temporary, this.patchPath);
      } catch {
        copyFileSync(temporary, this.patchPath);
        unlinkSync(temporary);
      }
    } catch (error) {
      return { ...nothing, reason: "failed", message: messageOf(error) };
    }
    return {
      fixed: true,
      removedProviders: plan.removedProviders,
      backupPath,
      defaultProviderChanged: plan.defaultProviderChanged,
      restartRequired: true
    };
  }
  async reportProblem(note) {
    return reportProblem(this.baseUrl, note);
  }
  async registerSession(sessionId, cwd, title) {
    return this.withApiKey(async (apiKey) => {
      const body = { session_id: sessionId, cwd };
      if (title !== void 0 && title.trim() !== "") body.title = title;
      return this.postJson("/v1/sessions", body, apiKey);
    });
  }
  async expenses(opts) {
    const asked = opts ?? {};
    const named = asked.withTurns === true && asked.project !== void 0 && asked.project !== "";
    const chat = named && asked.sessionId !== void 0 && asked.sessionId !== "";
    const result = await this.withApiKey(async (apiKey) => {
      const body = {
        with_turns: named
      };
      if (named) body.project = asked.project;
      if (chat) body.session_id = asked.sessionId;
      return this.postJson("/v1/expenses", body, apiKey);
    });
    if (!("projects" in result)) return result;
    const totals = withNumericAmounts(result, EXPENSE_TOTAL_AMOUNT_FIELDS);
    return {
      ...totals,
      // Итоги берутся из ответа как есть. Запросы без имени проекта — просьба,
      // которую панель не делает: ответ на неё несёт дерево по всем проектам и
      // может не дойти через мост. Список проектов тогда пуст, а суммы и число
      // вызовов остаются правдой.
      projects: asked.withTurns === true && !named ? [] : totals.projects.map((project) => {
        const withProjectTotals = withNumericAmounts(project, EXPENSE_TOTAL_AMOUNT_FIELDS);
        return {
          ...withProjectTotals,
          // Отсутствие уровня чата переводится в `null`, а не в пустой список:
          // пустой список значил бы «чатов с расходом нет», и карточка писала
          // бы это при проекте с расходом и без единого чата в ответе. Прежний
          // сервис чатов не отдаёт вовсе — так и надо сказать (случай
          // 2026-10-20: свёртка стояла здесь, а не только в браузере).
          chats: withProjectTotals.chats === void 0 || withProjectTotals.chats === null ? null : withProjectTotals.chats.map((entry) => ({
            ...withNumericAmounts(entry, EXPENSE_TOTAL_AMOUNT_FIELDS),
            turns: entry.turns.map((turn) => ({
              ...withNumericAmounts(turn, EXPENSE_TOTAL_AMOUNT_FIELDS),
              // Микрозапросы несут свою долю стоимости поисков, и она тоже
              // приходит строкой: набор денежных полей у них другой.
              calls: turn.calls.map((call) => withNumericAmounts(call, EXPENSE_CALL_AMOUNT_FIELDS)),
              // Ступени — ещё один необязательный уровень: сервис прежней
              // версии их не делит, и тогда карточке уходит `null`, а не
              // пустой список. Разницу она называет словами.
              steps: turn.steps === void 0 || turn.steps === null ? null : turn.steps.map((step) => ({
                ...withNumericAmounts(step, EXPENSE_TOTAL_AMOUNT_FIELDS),
                calls: step.calls.map((call) => withNumericAmounts(call, EXPENSE_CALL_AMOUNT_FIELDS))
              }))
            }))
          }))
        };
      })
    };
  }
  async chatExpenses(opts) {
    const asked = opts ?? { sessionId: "" };
    const body = { session_id: asked.sessionId };
    if (asked.family !== void 0) body.family = asked.family;
    if (asked.turnLimit !== void 0) body.turn_limit = asked.turnLimit;
    const result = await this.withApiKey(
      async (apiKey) => this.requestJson(
        "POST",
        "/v1/expenses/chat",
        this.jsonHeaders(apiKey),
        JSON.stringify(body),
        { missingRouteCode: "chat-expenses-unavailable" }
      )
    );
    if (!("sessions" in result)) return result;
    return {
      ...withNumericAmounts(result, EXPENSE_TOTAL_AMOUNT_FIELDS),
      sessions: result.sessions.map((session) => ({
        ...withNumericAmounts(session, EXPENSE_TOTAL_AMOUNT_FIELDS),
        turns: session.turns.map((turn) => ({
          ...withNumericAmounts(turn, EXPENSE_TOTAL_AMOUNT_FIELDS),
          steps: turn.steps.map((step) => withNumericAmounts(step, EXPENSE_TOTAL_AMOUNT_FIELDS))
        }))
      }))
    };
  }
  /**
   * Достаёт сохранённый ключ перед запросом, требующим авторизации.
   * @param operation - запрос, которому нужен ключ.
   * @returns результат запроса, `{ code: 'not-connected' }` либо ошибку моста.
   */
  async withApiKey(operation) {
    const credential = await this.ctx.credentials.resolve(TOKEN_SELLER_API_KEY_REF);
    if (credential === void 0) {
      return { code: "not-connected" };
    }
    return operation(credential.value);
  }
  /**
   * Отправляет JSON методом POST.
   * @param path - путь на сервисе.
   * @param body - тело запроса.
   * @param apiKey - ключ доступа, если запрос авторизованный.
   * @returns разобранный ответ либо ошибку моста.
   */
  async postJson(path, body, apiKey) {
    return this.requestJson("POST", path, this.jsonHeaders(apiKey), JSON.stringify(body));
  }
  /**
   * Читает JSON методом GET.
   * @param path - путь на сервисе.
   * @param apiKey - ключ доступа, если запрос авторизованный.
   * @returns разобранный ответ либо ошибку моста.
   */
  async getJson(path, apiKey) {
    return this.requestJson("GET", path, this.jsonHeaders(apiKey));
  }
  /**
   * Выполняет запрос к сервису и превращает сбой в код ошибки моста.
   *
   * Любой сбой — недоступный сервис, таймаут, неуспешный статус — уходит
   * отчётом на сервер поддержки. Отправка не ждётся и на ответ не влияет.
   * @param method - метод HTTP.
   * @param path - путь на сервисе.
   * @param headers - заголовки запроса.
   * @param body - тело запроса; у GET его нет.
   * @returns разобранный ответ либо ошибку моста.
   */
  async requestJson(method, path, headers, body, options) {
    try {
      const response = await fetch(`${this.baseUrl}${path}`, {
        method,
        headers,
        ...body === void 0 ? {} : { body },
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS)
      });
      const result = await this.parseResponse(response);
      if (response.status === 404 && options?.missingRouteCode !== void 0) {
        return { code: options.missingRouteCode };
      }
      if (!response.ok && isErrorLike(result)) {
        this.reportFailure(method, path, response.status, result);
      }
      return result;
    } catch (error) {
      const failure = this.mapTransportError(error);
      this.reportFailure(method, path, null, failure, error);
      return failure;
    }
  }
  /**
   * Отправляет отчёт о сбое обращения к сервису.
   *
   * Вызов «выстрелил и забыл»: ответ пользователю не ждёт отправки, а сбой
   * самого отчёта только пишется в журнал — без текста отчёта, потому что в нём
   * может быть чужая формулировка.
   * @param method - метод HTTP.
   * @param path - путь на сервисе.
   * @param status - статус ответа; null при транспортной ошибке.
   * @param failure - ошибка моста с кодом и текстом сервиса.
   * @param cause - исходное исключение, если оно было: из него берётся стек.
   */
  reportFailure(method, path, status, failure, cause) {
    const payload = buildReport({
      code: failure.code,
      message: failure.message,
      stack: cause instanceof Error ? cause.stack : void 0,
      details: { path, method, status }
    });
    void sendReport(this.baseUrl, payload).then((sent) => {
      if (!sent) {
        this.ctx.logger.warn("token-seller-account: \u043E\u0442\u0447\u0451\u0442 \u043E \u0441\u0431\u043E\u0435 \u043D\u0435 \u043E\u0442\u043F\u0440\u0430\u0432\u043B\u0435\u043D: %s", payload.code);
      }
    }).catch(() => {
    });
  }
  /** Заголовки запроса, при необходимости с ключом доступа. */
  jsonHeaders(apiKey) {
    const headers = { "Content-Type": "application/json" };
    if (apiKey !== void 0) {
      headers.Authorization = `Bearer ${apiKey}`;
    }
    return headers;
  }
  /** Разбирает ответ, превращая неуспешный статус в код ошибки моста. */
  async parseResponse(response) {
    let body;
    try {
      body = await response.json();
    } catch {
      body = void 0;
    }
    if (!response.ok) {
      if (isErrorLike(body)) {
        if (response.status === 429 && body.retryAfter === void 0) {
          const retryAfter = this.retryAfterSeconds(response);
          if (retryAfter !== void 0) return { ...body, retryAfter };
        }
        return body;
      }
      return this.mapHttpStatus(response, body);
    }
    return body;
  }
  /**
   * Переводит HTTP-статус и тело `{"detail": ...}` в словарь ошибок моста,
   * чтобы панель локализовала по коду, а не по тексту сервиса.
   * @param response - ответ сервиса.
   * @param body - разобранное тело ответа.
   * @returns ошибка моста.
   */
  mapHttpStatus(response, body) {
    const detail = typeof body === "object" && body !== null ? body.detail : void 0;
    const message = typeof detail === "string" && detail.length > 0 ? detail : void 0;
    const withMessage = (code) => message === void 0 ? { code } : { code, message };
    if (response.status === 400) return withMessage("invalid-credentials");
    if (response.status === 401) return withMessage("invalid-key");
    if (response.status === 402) return { code: subscriptionErrorCode(message), ...message === void 0 ? {} : { message } };
    if (response.status === 403) return withMessage("account-blocked");
    if (response.status === 404) return withMessage("project-not-found");
    if (response.status === 409) return withMessage("email-taken");
    if (response.status === 429) {
      const retryAfter = this.retryAfterSeconds(response);
      const limited = withMessage("rate-limited");
      return retryAfter === void 0 ? limited : { ...limited, retryAfter };
    }
    if (response.status >= 500) return withMessage("server-error");
    return {
      code: "request-failed",
      message: message ?? `Token Seller \u0432\u0435\u0440\u043D\u0443\u043B HTTP ${response.status}`
    };
  }
  /** Читает целое число секунд из заголовка `Retry-After`, если он есть. */
  retryAfterSeconds(response) {
    const raw = response.headers.get("retry-after");
    if (raw === null) return void 0;
    const seconds = Number.parseInt(raw, 10);
    return Number.isFinite(seconds) && seconds > 0 ? seconds : void 0;
  }
  /** Отличает таймаут запроса от недоступного сервиса. */
  mapTransportError(error) {
    if (error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError")) {
      return { code: "timeout", message: messageOf(error) };
    }
    return { code: "network-unreachable", message: messageOf(error) };
  }
  /**
   * Пытается открыть адрес в системном браузере.
   * @param url - адрес проверки кода устройства.
   * @returns завершение попытки; ошибка не прерывает авторизацию.
   */
  openBrowser(url) {
    const command = process.platform === "win32" ? "start" : process.platform === "darwin" ? "open" : "xdg-open";
    return new Promise((resolve, reject) => {
      const child = spawn(command, [url], {
        shell: command === "start",
        stdio: "ignore",
        detached: true
      });
      child.on("error", reject);
      child.on("spawn", () => {
        child.unref();
        resolve();
      });
      child.on("close", (code) => {
        if (code !== 0 && code !== null) {
          reject(new Error(`\u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435 \u0431\u0440\u0430\u0443\u0437\u0435\u0440\u0430 \u0437\u0430\u0432\u0435\u0440\u0448\u0438\u043B\u043E\u0441\u044C \u043A\u043E\u0434\u043E\u043C ${code}`));
        } else {
          resolve();
        }
      });
    });
  }
};
_init = __decoratorStart(_a);
__decorateElement(_init, 1, "register", _register_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "login", _login_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "verifyEmail", _verifyEmail_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "resendVerification", _resendVerification_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "forgotPassword", _forgotPassword_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "resetPassword", _resetPassword_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "deviceStart", _deviceStart_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "devicePoll", _devicePoll_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "balance", _balance_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "usage", _usage_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "supportInfo", _supportInfo_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "routeHealth", _routeHealth_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "repairRoute", _repairRoute_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "reportProblem", _reportProblem_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "registerSession", _registerSession_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "expenses", _expenses_dec, TokenSellerAccountService);
__decorateElement(_init, 1, "chatExpenses", _chatExpenses_dec, TokenSellerAccountService);
__decoratorMetadata(_init, TokenSellerAccountService);
__publicField(TokenSellerAccountService, "inject", ["credentials"]);
__publicField(TokenSellerAccountService, "Config", s.object({
  baseUrl: s.string().default(DEFAULT_BASE_URL)
}));
var index_default = TokenSellerAccountService;
export {
  TOKEN_SELLER_API_KEY_REF,
  TOKEN_SELLER_NAMESPACE,
  TokenSellerAccountService,
  index_default as default,
  deviceCodeFromId
};
//# sourceMappingURL=index.js.map
