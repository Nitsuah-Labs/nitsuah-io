var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// .wrangler/tmp/pages-UXe8o3/functionsWorker-0.9232945216202493.mjs
import { Writable } from "node:stream";
import { EventEmitter } from "node:events";
var __defProp2 = Object.defineProperty;
var __name2 = /* @__PURE__ */ __name((target, value) => __defProp2(target, "name", { value, configurable: true }), "__name");
// @__NO_SIDE_EFFECTS__
function createNotImplementedError(name) {
  return new Error(`[unenv] ${name} is not implemented yet!`);
}
__name(createNotImplementedError, "createNotImplementedError");
__name2(createNotImplementedError, "createNotImplementedError");
// @__NO_SIDE_EFFECTS__
function notImplemented(name) {
  const fn = /* @__PURE__ */ __name2(() => {
    throw /* @__PURE__ */ createNotImplementedError(name);
  }, "fn");
  return Object.assign(fn, { __unenv__: true });
}
__name(notImplemented, "notImplemented");
__name2(notImplemented, "notImplemented");
// @__NO_SIDE_EFFECTS__
function notImplementedClass(name) {
  return class {
    __unenv__ = true;
    constructor() {
      throw new Error(`[unenv] ${name} is not implemented yet!`);
    }
  };
}
__name(notImplementedClass, "notImplementedClass");
__name2(notImplementedClass, "notImplementedClass");
var _timeOrigin = globalThis.performance?.timeOrigin ?? Date.now();
var _performanceNow = globalThis.performance?.now ? globalThis.performance.now.bind(globalThis.performance) : () => Date.now() - _timeOrigin;
var nodeTiming = {
  name: "node",
  entryType: "node",
  startTime: 0,
  duration: 0,
  nodeStart: 0,
  v8Start: 0,
  bootstrapComplete: 0,
  environment: 0,
  loopStart: 0,
  loopExit: 0,
  idleTime: 0,
  uvMetricsInfo: {
    loopCount: 0,
    events: 0,
    eventsWaiting: 0
  },
  detail: void 0,
  toJSON() {
    return this;
  }
};
var PerformanceEntry = class {
  static {
    __name(this, "PerformanceEntry");
  }
  static {
    __name2(this, "PerformanceEntry");
  }
  __unenv__ = true;
  detail;
  entryType = "event";
  name;
  startTime;
  constructor(name, options) {
    this.name = name;
    this.startTime = options?.startTime || _performanceNow();
    this.detail = options?.detail;
  }
  get duration() {
    return _performanceNow() - this.startTime;
  }
  toJSON() {
    return {
      name: this.name,
      entryType: this.entryType,
      startTime: this.startTime,
      duration: this.duration,
      detail: this.detail
    };
  }
};
var PerformanceMark = class PerformanceMark2 extends PerformanceEntry {
  static {
    __name(this, "PerformanceMark2");
  }
  static {
    __name2(this, "PerformanceMark");
  }
  entryType = "mark";
  constructor() {
    super(...arguments);
  }
  get duration() {
    return 0;
  }
};
var PerformanceMeasure = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceMeasure");
  }
  static {
    __name2(this, "PerformanceMeasure");
  }
  entryType = "measure";
};
var PerformanceResourceTiming = class extends PerformanceEntry {
  static {
    __name(this, "PerformanceResourceTiming");
  }
  static {
    __name2(this, "PerformanceResourceTiming");
  }
  entryType = "resource";
  serverTiming = [];
  connectEnd = 0;
  connectStart = 0;
  decodedBodySize = 0;
  domainLookupEnd = 0;
  domainLookupStart = 0;
  encodedBodySize = 0;
  fetchStart = 0;
  initiatorType = "";
  name = "";
  nextHopProtocol = "";
  redirectEnd = 0;
  redirectStart = 0;
  requestStart = 0;
  responseEnd = 0;
  responseStart = 0;
  secureConnectionStart = 0;
  startTime = 0;
  transferSize = 0;
  workerStart = 0;
  responseStatus = 0;
};
var PerformanceObserverEntryList = class {
  static {
    __name(this, "PerformanceObserverEntryList");
  }
  static {
    __name2(this, "PerformanceObserverEntryList");
  }
  __unenv__ = true;
  getEntries() {
    return [];
  }
  getEntriesByName(_name, _type) {
    return [];
  }
  getEntriesByType(type) {
    return [];
  }
};
var Performance = class {
  static {
    __name(this, "Performance");
  }
  static {
    __name2(this, "Performance");
  }
  __unenv__ = true;
  timeOrigin = _timeOrigin;
  eventCounts = /* @__PURE__ */ new Map();
  _entries = [];
  _resourceTimingBufferSize = 0;
  navigation = void 0;
  timing = void 0;
  timerify(_fn, _options) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.timerify");
  }
  get nodeTiming() {
    return nodeTiming;
  }
  eventLoopUtilization() {
    return {};
  }
  markResourceTiming() {
    return new PerformanceResourceTiming("");
  }
  onresourcetimingbufferfull = null;
  now() {
    if (this.timeOrigin === _timeOrigin) {
      return _performanceNow();
    }
    return Date.now() - this.timeOrigin;
  }
  clearMarks(markName) {
    this._entries = markName ? this._entries.filter((e) => e.name !== markName) : this._entries.filter((e) => e.entryType !== "mark");
  }
  clearMeasures(measureName) {
    this._entries = measureName ? this._entries.filter((e) => e.name !== measureName) : this._entries.filter((e) => e.entryType !== "measure");
  }
  clearResourceTimings() {
    this._entries = this._entries.filter((e) => e.entryType !== "resource" || e.entryType !== "navigation");
  }
  getEntries() {
    return this._entries;
  }
  getEntriesByName(name, type) {
    return this._entries.filter((e) => e.name === name && (!type || e.entryType === type));
  }
  getEntriesByType(type) {
    return this._entries.filter((e) => e.entryType === type);
  }
  mark(name, options) {
    const entry = new PerformanceMark(name, options);
    this._entries.push(entry);
    return entry;
  }
  measure(measureName, startOrMeasureOptions, endMark) {
    let start;
    let end;
    if (typeof startOrMeasureOptions === "string") {
      start = this.getEntriesByName(startOrMeasureOptions, "mark")[0]?.startTime;
      end = this.getEntriesByName(endMark, "mark")[0]?.startTime;
    } else {
      start = Number.parseFloat(startOrMeasureOptions?.start) || this.now();
      end = Number.parseFloat(startOrMeasureOptions?.end) || this.now();
    }
    const entry = new PerformanceMeasure(measureName, {
      startTime: start,
      detail: {
        start,
        end
      }
    });
    this._entries.push(entry);
    return entry;
  }
  setResourceTimingBufferSize(maxSize) {
    this._resourceTimingBufferSize = maxSize;
  }
  addEventListener(type, listener, options) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.addEventListener");
  }
  removeEventListener(type, listener, options) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.removeEventListener");
  }
  dispatchEvent(event) {
    throw /* @__PURE__ */ createNotImplementedError("Performance.dispatchEvent");
  }
  toJSON() {
    return this;
  }
};
var PerformanceObserver = class {
  static {
    __name(this, "PerformanceObserver");
  }
  static {
    __name2(this, "PerformanceObserver");
  }
  __unenv__ = true;
  static supportedEntryTypes = [];
  _callback = null;
  constructor(callback) {
    this._callback = callback;
  }
  takeRecords() {
    return [];
  }
  disconnect() {
    throw /* @__PURE__ */ createNotImplementedError("PerformanceObserver.disconnect");
  }
  observe(options) {
    throw /* @__PURE__ */ createNotImplementedError("PerformanceObserver.observe");
  }
  bind(fn) {
    return fn;
  }
  runInAsyncScope(fn, thisArg, ...args) {
    return fn.call(thisArg, ...args);
  }
  asyncId() {
    return 0;
  }
  triggerAsyncId() {
    return 0;
  }
  emitDestroy() {
    return this;
  }
};
var performance = globalThis.performance && "addEventListener" in globalThis.performance ? globalThis.performance : new Performance();
if (!("__unenv__" in performance)) {
  const proto = Performance.prototype;
  for (const key of Object.getOwnPropertyNames(proto)) {
    if (key !== "constructor" && !(key in performance)) {
      const desc = Object.getOwnPropertyDescriptor(proto, key);
      if (desc) {
        Object.defineProperty(performance, key, desc);
      }
    }
  }
}
globalThis.performance = performance;
globalThis.Performance = Performance;
globalThis.PerformanceEntry = PerformanceEntry;
globalThis.PerformanceMark = PerformanceMark;
globalThis.PerformanceMeasure = PerformanceMeasure;
globalThis.PerformanceObserver = PerformanceObserver;
globalThis.PerformanceObserverEntryList = PerformanceObserverEntryList;
globalThis.PerformanceResourceTiming = PerformanceResourceTiming;
var noop_default = Object.assign(() => {
}, { __unenv__: true });
var _console = globalThis.console;
var _ignoreErrors = true;
var _stderr = new Writable();
var _stdout = new Writable();
var log = _console?.log ?? noop_default;
var info = _console?.info ?? log;
var trace = _console?.trace ?? info;
var debug = _console?.debug ?? log;
var table = _console?.table ?? log;
var error = _console?.error ?? log;
var warn = _console?.warn ?? error;
var createTask = _console?.createTask ?? /* @__PURE__ */ notImplemented("console.createTask");
var clear = _console?.clear ?? noop_default;
var count = _console?.count ?? noop_default;
var countReset = _console?.countReset ?? noop_default;
var dir = _console?.dir ?? noop_default;
var dirxml = _console?.dirxml ?? noop_default;
var group = _console?.group ?? noop_default;
var groupEnd = _console?.groupEnd ?? noop_default;
var groupCollapsed = _console?.groupCollapsed ?? noop_default;
var profile = _console?.profile ?? noop_default;
var profileEnd = _console?.profileEnd ?? noop_default;
var time = _console?.time ?? noop_default;
var timeEnd = _console?.timeEnd ?? noop_default;
var timeLog = _console?.timeLog ?? noop_default;
var timeStamp = _console?.timeStamp ?? noop_default;
var Console = _console?.Console ?? /* @__PURE__ */ notImplementedClass("console.Console");
var _times = /* @__PURE__ */ new Map();
var _stdoutErrorHandler = noop_default;
var _stderrErrorHandler = noop_default;
var workerdConsole = globalThis["console"];
var {
  assert,
  clear: clear2,
  // @ts-expect-error undocumented public API
  context,
  count: count2,
  countReset: countReset2,
  // @ts-expect-error undocumented public API
  createTask: createTask2,
  debug: debug2,
  dir: dir2,
  dirxml: dirxml2,
  error: error2,
  group: group2,
  groupCollapsed: groupCollapsed2,
  groupEnd: groupEnd2,
  info: info2,
  log: log2,
  profile: profile2,
  profileEnd: profileEnd2,
  table: table2,
  time: time2,
  timeEnd: timeEnd2,
  timeLog: timeLog2,
  timeStamp: timeStamp2,
  trace: trace2,
  warn: warn2
} = workerdConsole;
Object.assign(workerdConsole, {
  Console,
  _ignoreErrors,
  _stderr,
  _stderrErrorHandler,
  _stdout,
  _stdoutErrorHandler,
  _times
});
var console_default = workerdConsole;
globalThis.console = console_default;
var hrtime = /* @__PURE__ */ Object.assign(/* @__PURE__ */ __name2(/* @__PURE__ */ __name(function hrtime2(startTime) {
  const now = Date.now();
  const seconds = Math.trunc(now / 1e3);
  const nanos = now % 1e3 * 1e6;
  if (startTime) {
    let diffSeconds = seconds - startTime[0];
    let diffNanos = nanos - startTime[0];
    if (diffNanos < 0) {
      diffSeconds = diffSeconds - 1;
      diffNanos = 1e9 + diffNanos;
    }
    return [diffSeconds, diffNanos];
  }
  return [seconds, nanos];
}, "hrtime2"), "hrtime"), { bigint: /* @__PURE__ */ __name2(/* @__PURE__ */ __name(function bigint() {
  return BigInt(Date.now() * 1e6);
}, "bigint"), "bigint") });
var ReadStream = class {
  static {
    __name(this, "ReadStream");
  }
  static {
    __name2(this, "ReadStream");
  }
  fd;
  isRaw = false;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  setRawMode(mode) {
    this.isRaw = mode;
    return this;
  }
};
var WriteStream = class {
  static {
    __name(this, "WriteStream");
  }
  static {
    __name2(this, "WriteStream");
  }
  fd;
  columns = 80;
  rows = 24;
  isTTY = false;
  constructor(fd) {
    this.fd = fd;
  }
  clearLine(dir3, callback) {
    callback && callback();
    return false;
  }
  clearScreenDown(callback) {
    callback && callback();
    return false;
  }
  cursorTo(x, y, callback) {
    callback && typeof callback === "function" && callback();
    return false;
  }
  moveCursor(dx, dy, callback) {
    callback && callback();
    return false;
  }
  getColorDepth(env2) {
    return 1;
  }
  hasColors(count3, env2) {
    return false;
  }
  getWindowSize() {
    return [this.columns, this.rows];
  }
  write(str, encoding, cb) {
    if (str instanceof Uint8Array) {
      str = new TextDecoder().decode(str);
    }
    try {
      console.log(str);
    } catch {
    }
    cb && typeof cb === "function" && cb();
    return false;
  }
};
var NODE_VERSION = "22.14.0";
var Process = class _Process extends EventEmitter {
  static {
    __name(this, "_Process");
  }
  static {
    __name2(this, "Process");
  }
  env;
  hrtime;
  nextTick;
  constructor(impl) {
    super();
    this.env = impl.env;
    this.hrtime = impl.hrtime;
    this.nextTick = impl.nextTick;
    for (const prop of [...Object.getOwnPropertyNames(_Process.prototype), ...Object.getOwnPropertyNames(EventEmitter.prototype)]) {
      const value = this[prop];
      if (typeof value === "function") {
        this[prop] = value.bind(this);
      }
    }
  }
  // --- event emitter ---
  emitWarning(warning, type, code) {
    console.warn(`${code ? `[${code}] ` : ""}${type ? `${type}: ` : ""}${warning}`);
  }
  emit(...args) {
    return super.emit(...args);
  }
  listeners(eventName) {
    return super.listeners(eventName);
  }
  // --- stdio (lazy initializers) ---
  #stdin;
  #stdout;
  #stderr;
  get stdin() {
    return this.#stdin ??= new ReadStream(0);
  }
  get stdout() {
    return this.#stdout ??= new WriteStream(1);
  }
  get stderr() {
    return this.#stderr ??= new WriteStream(2);
  }
  // --- cwd ---
  #cwd = "/";
  chdir(cwd2) {
    this.#cwd = cwd2;
  }
  cwd() {
    return this.#cwd;
  }
  // --- dummy props and getters ---
  arch = "";
  platform = "";
  argv = [];
  argv0 = "";
  execArgv = [];
  execPath = "";
  title = "";
  pid = 200;
  ppid = 100;
  get version() {
    return `v${NODE_VERSION}`;
  }
  get versions() {
    return { node: NODE_VERSION };
  }
  get allowedNodeEnvironmentFlags() {
    return /* @__PURE__ */ new Set();
  }
  get sourceMapsEnabled() {
    return false;
  }
  get debugPort() {
    return 0;
  }
  get throwDeprecation() {
    return false;
  }
  get traceDeprecation() {
    return false;
  }
  get features() {
    return {};
  }
  get release() {
    return {};
  }
  get connected() {
    return false;
  }
  get config() {
    return {};
  }
  get moduleLoadList() {
    return [];
  }
  constrainedMemory() {
    return 0;
  }
  availableMemory() {
    return 0;
  }
  uptime() {
    return 0;
  }
  resourceUsage() {
    return {};
  }
  // --- noop methods ---
  ref() {
  }
  unref() {
  }
  // --- unimplemented methods ---
  umask() {
    throw /* @__PURE__ */ createNotImplementedError("process.umask");
  }
  getBuiltinModule() {
    return void 0;
  }
  getActiveResourcesInfo() {
    throw /* @__PURE__ */ createNotImplementedError("process.getActiveResourcesInfo");
  }
  exit() {
    throw /* @__PURE__ */ createNotImplementedError("process.exit");
  }
  reallyExit() {
    throw /* @__PURE__ */ createNotImplementedError("process.reallyExit");
  }
  kill() {
    throw /* @__PURE__ */ createNotImplementedError("process.kill");
  }
  abort() {
    throw /* @__PURE__ */ createNotImplementedError("process.abort");
  }
  dlopen() {
    throw /* @__PURE__ */ createNotImplementedError("process.dlopen");
  }
  setSourceMapsEnabled() {
    throw /* @__PURE__ */ createNotImplementedError("process.setSourceMapsEnabled");
  }
  loadEnvFile() {
    throw /* @__PURE__ */ createNotImplementedError("process.loadEnvFile");
  }
  disconnect() {
    throw /* @__PURE__ */ createNotImplementedError("process.disconnect");
  }
  cpuUsage() {
    throw /* @__PURE__ */ createNotImplementedError("process.cpuUsage");
  }
  setUncaughtExceptionCaptureCallback() {
    throw /* @__PURE__ */ createNotImplementedError("process.setUncaughtExceptionCaptureCallback");
  }
  hasUncaughtExceptionCaptureCallback() {
    throw /* @__PURE__ */ createNotImplementedError("process.hasUncaughtExceptionCaptureCallback");
  }
  initgroups() {
    throw /* @__PURE__ */ createNotImplementedError("process.initgroups");
  }
  openStdin() {
    throw /* @__PURE__ */ createNotImplementedError("process.openStdin");
  }
  assert() {
    throw /* @__PURE__ */ createNotImplementedError("process.assert");
  }
  binding() {
    throw /* @__PURE__ */ createNotImplementedError("process.binding");
  }
  // --- attached interfaces ---
  permission = { has: /* @__PURE__ */ notImplemented("process.permission.has") };
  report = {
    directory: "",
    filename: "",
    signal: "SIGUSR2",
    compact: false,
    reportOnFatalError: false,
    reportOnSignal: false,
    reportOnUncaughtException: false,
    getReport: /* @__PURE__ */ notImplemented("process.report.getReport"),
    writeReport: /* @__PURE__ */ notImplemented("process.report.writeReport")
  };
  finalization = {
    register: /* @__PURE__ */ notImplemented("process.finalization.register"),
    unregister: /* @__PURE__ */ notImplemented("process.finalization.unregister"),
    registerBeforeExit: /* @__PURE__ */ notImplemented("process.finalization.registerBeforeExit")
  };
  memoryUsage = Object.assign(() => ({
    arrayBuffers: 0,
    rss: 0,
    external: 0,
    heapTotal: 0,
    heapUsed: 0
  }), { rss: /* @__PURE__ */ __name2(() => 0, "rss") });
  // --- undefined props ---
  mainModule = void 0;
  domain = void 0;
  // optional
  send = void 0;
  exitCode = void 0;
  channel = void 0;
  getegid = void 0;
  geteuid = void 0;
  getgid = void 0;
  getgroups = void 0;
  getuid = void 0;
  setegid = void 0;
  seteuid = void 0;
  setgid = void 0;
  setgroups = void 0;
  setuid = void 0;
  // internals
  _events = void 0;
  _eventsCount = void 0;
  _exiting = void 0;
  _maxListeners = void 0;
  _debugEnd = void 0;
  _debugProcess = void 0;
  _fatalException = void 0;
  _getActiveHandles = void 0;
  _getActiveRequests = void 0;
  _kill = void 0;
  _preload_modules = void 0;
  _rawDebug = void 0;
  _startProfilerIdleNotifier = void 0;
  _stopProfilerIdleNotifier = void 0;
  _tickCallback = void 0;
  _disconnect = void 0;
  _handleQueue = void 0;
  _pendingMessage = void 0;
  _channel = void 0;
  _send = void 0;
  _linkedBinding = void 0;
};
var globalProcess = globalThis["process"];
var getBuiltinModule = globalProcess.getBuiltinModule;
var workerdProcess = getBuiltinModule("node:process");
var unenvProcess = new Process({
  env: globalProcess.env,
  hrtime,
  // `nextTick` is available from workerd process v1
  nextTick: workerdProcess.nextTick
});
var { exit, features, platform } = workerdProcess;
var {
  _channel,
  _debugEnd,
  _debugProcess,
  _disconnect,
  _events,
  _eventsCount,
  _exiting,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _handleQueue,
  _kill,
  _linkedBinding,
  _maxListeners,
  _pendingMessage,
  _preload_modules,
  _rawDebug,
  _send,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  arch,
  argv,
  argv0,
  assert: assert2,
  availableMemory,
  binding,
  channel,
  chdir,
  config,
  connected,
  constrainedMemory,
  cpuUsage,
  cwd,
  debugPort,
  disconnect,
  dlopen,
  domain,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exitCode,
  finalization,
  getActiveResourcesInfo,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getMaxListeners,
  getuid,
  hasUncaughtExceptionCaptureCallback,
  hrtime: hrtime3,
  initgroups,
  kill,
  listenerCount,
  listeners,
  loadEnvFile,
  mainModule,
  memoryUsage,
  moduleLoadList,
  nextTick,
  off,
  on,
  once,
  openStdin,
  permission,
  pid,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  reallyExit,
  ref,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  send,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setMaxListeners,
  setSourceMapsEnabled,
  setuid,
  setUncaughtExceptionCaptureCallback,
  sourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  throwDeprecation,
  title,
  traceDeprecation,
  umask,
  unref,
  uptime,
  version,
  versions
} = unenvProcess;
var _process = {
  abort,
  addListener,
  allowedNodeEnvironmentFlags,
  hasUncaughtExceptionCaptureCallback,
  setUncaughtExceptionCaptureCallback,
  loadEnvFile,
  sourceMapsEnabled,
  arch,
  argv,
  argv0,
  chdir,
  config,
  connected,
  constrainedMemory,
  availableMemory,
  cpuUsage,
  cwd,
  debugPort,
  dlopen,
  disconnect,
  emit,
  emitWarning,
  env,
  eventNames,
  execArgv,
  execPath,
  exit,
  finalization,
  features,
  getBuiltinModule,
  getActiveResourcesInfo,
  getMaxListeners,
  hrtime: hrtime3,
  kill,
  listeners,
  listenerCount,
  memoryUsage,
  nextTick,
  on,
  off,
  once,
  pid,
  platform,
  ppid,
  prependListener,
  prependOnceListener,
  rawListeners,
  release,
  removeAllListeners,
  removeListener,
  report,
  resourceUsage,
  setMaxListeners,
  setSourceMapsEnabled,
  stderr,
  stdin,
  stdout,
  title,
  throwDeprecation,
  traceDeprecation,
  umask,
  uptime,
  version,
  versions,
  // @ts-expect-error old API
  domain,
  initgroups,
  moduleLoadList,
  reallyExit,
  openStdin,
  assert: assert2,
  binding,
  send,
  exitCode,
  channel,
  getegid,
  geteuid,
  getgid,
  getgroups,
  getuid,
  setegid,
  seteuid,
  setgid,
  setgroups,
  setuid,
  permission,
  mainModule,
  _events,
  _eventsCount,
  _exiting,
  _maxListeners,
  _debugEnd,
  _debugProcess,
  _fatalException,
  _getActiveHandles,
  _getActiveRequests,
  _kill,
  _preload_modules,
  _rawDebug,
  _startProfilerIdleNotifier,
  _stopProfilerIdleNotifier,
  _tickCallback,
  _disconnect,
  _handleQueue,
  _pendingMessage,
  _channel,
  _send,
  _linkedBinding
};
var process_default = _process;
globalThis.process = process_default;
var blogs_default = [
  {
    published: true,
    slug: "portfolio-netlify-docker",
    id: "portfolio-netlify-docker",
    excerpt: "Build and deploy a portfolio site using Netlify, Docker, and modern web tech. Learn the full stack from local development to production.",
    readTime: "12 min read",
    category: "DevOps",
    tags: ["netlify", "docker", "portfolio", "deployment"],
    author: "Austin H.",
    date: "2026-09-10",
    title: "Building a Portfolio: Netlify, Docker & Modern Deployment",
    image: "/images/portfolio.png",
    content: '\n## Why This Stack?\n\nBuilding a portfolio that showcases your work requires more than just a pretty website. You need:\n\n- **Local development environment** that mirrors production\n- **Easy deployment** without SSH or complex CI/CD\n- **Fast iteration** on design and content\n- **Scalability** as your portfolio grows\n\nNetlify + Docker gives you all of this.\n\n## Architecture\n\n1. **Docker** for local dev and reproducible builds\n2. **Netlify** for hosting and deployments\n3. **GitHub** for version control and automation\n\n## Getting Started\n\nCreate a Dockerfile:\n\n```dockerfile\nFROM node:22-slim\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\nEXPOSE 3000\nCMD ["npm", "run", "dev"]\n```\n\n## Local Development\n\n```bash\ndocker build -t portfolio .\ndocker run -p 3000:3000 portfolio\n```\n\nVisit `localhost:3000` to see your site.\n\n## Deploy to Netlify\n\n1. Push to GitHub\n2. Connect repo to Netlify\n3. Set build command: `npm run build`\n4. Set publish directory: `out` or `dist`\n5. Deploy\n\nNetlify handles the rest \u2014 SSL, CDN, continuous deployment.\n\n## Example: nitsuah.io\n\nThe portfolio at [https://nitsuah.io](https://nitsuah.io) uses this exact setup. See the live example.\n\n## Related Resources\n\n- [JSON Resume Schema](https://jsonresume.org/schema) \u2014 Standard for resume data\n- [nitsuah.io/resume](https://nitsuah.io/resume) \u2014 Live resume example\n- [Resume Gist](https://gist.github.com/nitsuah/086f7d1de6a5fd534ac4ccce226ac1d2) \u2014 Source JSON\n- [nitsuah/.github](https://github.com/nitsuah/.github) \u2014 Organization setup reference\n- [vigil.nitsuah.io](https://vigil.nitsuah.io/) \u2014 GitHub org dashboard\n- [nitsuah.io/projects](https://nitsuah.io/projects) \u2014 Projects showcase\n## Key Takeaways\n\n- Docker ensures identical local and production environments\n- Netlify provides zero-config deployments with automatic HTTPS\n- GitHub integration enables preview deployments for every PR\n- Static export (output: export) works perfectly with Netlify\n- Docker multi-stage builds reduce final image size significantly\n\n## Code References\n\n- [Netlify Config](https://github.com/Nitsuah-Labs/nitsuah-io/blob/HEAD/netlify.toml)\n- [Dockerfile (unit tests)](https://github.com/Nitsuah-Labs/nitsuah-io/blob/HEAD/config/Dockerfile.unit)\n- [Docker Compose (dev)](https://github.com/Nitsuah-Labs/nitsuah-io/blob/HEAD/config/docker-compose.yml)\n- [Next.js Config](https://github.com/Nitsuah-Labs/nitsuah-io/blob/HEAD/next.config.js)\n- [GitHub Actions CI](https://github.com/Nitsuah-Labs/nitsuah-io/blob/HEAD/.github/workflows/ci.yml)\n- [Source Code](https://github.com/Nitsuah-Labs/nitsuah-io/tree/HEAD/src)\n\n## Further Reading\n\n- Official Next.js docs: [Next.js Docs](https://nextjs.org/docs)\n- Docker best practices: [Docker Best Practices](https://docs.docker.com/develop/)\n\n## Screenshots\n\n![Portfolio site screenshot](/images/portfolio.png)\n\n## Dockerfile Details\n\n```dockerfile\nFROM node:22-slim\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\nEXPOSE 3000\nCMD ["npm", "run", "dev", "--", "--hostname", "0.0.0.0"]\n```\n\n'
  },
  {
    published: true,
    slug: "ollama-neon-fullstack",
    id: "ollama-neon-fullstack",
    excerpt: "Build a small full-stack project using local Ollama, Next.js frontend, and Neon PostgreSQL. Ship fast with AI-powered features.",
    readTime: "14 min read",
    category: "Development",
    tags: ["ollama", "neon", "nextjs", "ai", "fullstack"],
    author: "Austin H.",
    date: "2026-08-20",
    title: "Building a Small Project: Ollama + Neon + Next.js",
    content: "\n## The Stack\n\n- **Ollama** \u2014 Local LLM inference (no API keys, runs on your machine)\n- **Neon** \u2014 Serverless PostgreSQL (free tier, managed backups)\n- **Next.js** \u2014 Full-stack React framework (API routes + frontend in one deploy)\n\n## Why This Combo?\n\n| Feature | Ollama | Neon | Next.js |\n| --- | --- | --- | --- |\n| Cost | $0 (local) | Free tier | $15/mo / Free (Vercel) |\n| Setup Time | 5 min | 3 min | Already have it |\n| Scaling | CPU-limited | Auto-scale | Serverless |\n| Lock-in | None (open source) | Easy exit (PostgreSQL standard) | None (Node-based) |\n\n> **Why not use OpenAI?** API costs add up fast ($0.01-0.10 per request). Ollama lets you experiment free, iterate quickly, keep data private. Neon handles schema and backups so you don't have to manage Postgres yourself.\n\n## The Architecture\n\n```\nBrowser\n  \u2193\nNext.js Frontend (app/page.tsx)\n  \u2193\nNext.js API Route (app/api/generate/route.ts)\n  \u2193 (fetch)\n  \u251C\u2192 Ollama (localhost:11434) for inference\n  \u2514\u2192 Neon PostgreSQL for persistence\n  \u2193\nResponse back to browser\n```\n\n## Setup: The Full Stack\n\n### 1. Install Ollama\n\nGo to [ollama.ai/download](https://ollama.ai/download) install for your OS.\n\n```bash\n# macOS/Linux\nwget https://ollama.ai/download\nchmod +x ollama\n./ollama serve\n\n# Windows: Download installer and run\n```\n\nOllama listens on `localhost:11434` by default. Verify:\n\n```bash\ncurl http://localhost:11434/api/tags\n# Returns: {\"models\":[]}\n```\n\n### 2. Pull a Model\n\n```bash\nollama pull mistral      # 7B, balanced (fastest)\nollama pull llama2       # 7B, good for chat\nollama pull neural-chat  # 7B, optimized for conversation\n```\n\nFirst pull takes 5-10 min (downloads ~5GB). Subsequent runs load from cache.\n\n> **Gotcha:** Don't pull multiple models if you're short on disk/RAM. Start with `mistral` \u2014 it's the fastest and works for most tasks.\n\n### 3. Create Neon Database\n\n1. Sign up at [console.neon.tech](https://console.neon.tech)\n2. Create project \u2192 copy connection string\n3. Set `DATABASE_URL` in `.env.local`:\n\n```bash\nDATABASE_URL=postgres://user:password@host/dbname?sslmode=require\n```\n\n### 4. Schema\n\nCreate tables in Neon console or via psql:\n\n```sql\nCREATE TABLE IF NOT EXISTS prompts (\n  id SERIAL PRIMARY KEY,\n  prompt TEXT NOT NULL,\n  model VARCHAR(50) NOT NULL,\n  response TEXT,\n  tokens_used INT,\n  created_at TIMESTAMPTZ DEFAULT NOW(),\n  updated_at TIMESTAMPTZ DEFAULT NOW()\n);\n\nCREATE INDEX idx_prompts_created ON prompts(created_at DESC);\n```\n\n## Building the App\n\n### API Route: Generate & Store\n\n```typescript\n// app/api/generate/route.ts\nimport { Pool } from 'pg';\n\nconst pool = new Pool({ connectionString: process.env.DATABASE_URL });\n\nexport async function POST(request: Request) {\n  try {\n    const { prompt, model = 'mistral' } = await request.json();\n\n    if (!prompt) {\n      return Response.json({ error: 'Prompt required' }, { status: 400 });\n    }\n\n    // Call Ollama\n    const ollamaRes = await fetch('http://localhost:11434/api/generate', {\n      method: 'POST',\n      headers: { 'Content-Type': 'application/json' },\n      body: JSON.stringify({\n        model,\n        prompt,\n        stream: false,\n      }),\n    });\n\n    if (!ollamaRes.ok) {\n      throw new Error(`Ollama error: ${ollamaRes.statusText}`);\n    }\n\n    const { response, eval_count } = await ollamaRes.json();\n\n    // Store in Neon\n    await pool.query(\n      'INSERT INTO prompts (prompt, model, response, tokens_used) VALUES ($1, $2, $3, $4)',\n      [prompt, model, response, eval_count]\n    );\n\n    return Response.json({ response, model, tokens: eval_count });\n  } catch (error) {\n    console.error(error);\n    return Response.json({ error: 'Failed to generate' }, { status: 500 });\n  }\n}\n```\n\n### Frontend: Simple Form\n\n```typescript\n'use client';\nimport { useState } from 'react';\n\nexport default function Generate() {\n  const [prompt, setPrompt] = useState('');\n  const [response, setResponse] = useState('');\n  const [loading, setLoading] = useState(false);\n\n  const handleSubmit = async (e: React.FormEvent) => {\n    e.preventDefault();\n    setLoading(true);\n\n    try {\n      const res = await fetch('/api/generate', {\n        method: 'POST',\n        body: JSON.stringify({ prompt, model: 'mistral' }),\n      });\n\n      const data = await res.json();\n      setResponse(data.response);\n    } catch (error) {\n      console.error(error);\n      setResponse('Error generating response');\n    } finally {\n      setLoading(false);\n    }\n  };\n\n  return (\n    <form onSubmit={handleSubmit} className=\"space-y-4\">\n      <textarea\n        value={prompt}\n        onChange={(e) => setPrompt(e.target.value)}\n        placeholder=\"Ask Ollama anything...\"\n        className=\"w-full border rounded p-2\"\n      />\n      <button\n        type=\"submit\"\n        disabled={loading}\n        className=\"px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50\"\n      >\n        {loading ? 'Generating...' : 'Generate'}\n      </button>\n      {response && (\n        <div className=\"p-4 bg-gray-100 rounded whitespace-pre-wrap\">\n          {response}\n        </div>\n      )}\n    </form>\n  );\n}\n```\n\n## Common Issues & Fixes\n\n### \"Connection refused: localhost:11434\"\n\nOllama not running. Start it:\n\n```bash\n./ollama serve\n```\n\n### \"FATAL: password authentication failed for user\"\n\nWrong `DATABASE_URL`. Check Neon console \u2192 Connection string. Copy the full URL including `?sslmode=require`.\n\n### \"Error: Ollama connection timeout\"\n\nModel too slow or stuck. Check Ollama logs:\n\n```bash\n# If using ollama serve in background, check process\nps aux | grep ollama\n```\n\nRestart if needed:\n\n```bash\nkillall ollama\n./ollama serve\n```\n\n### Memory issues on large models\n\nOllama supports quantized models (4-bit, 5-bit) to reduce size:\n\n```bash\nollama pull mistral:7b-q4_0  # 4-bit quantized, ~4GB RAM\n```\n\n## Deployment Options\n\n### Vercel + Neon + Local Ollama\n\n**Frontend + API routes \u2192 Vercel**\n**Database \u2192 Neon**\n**Ollama \u2192 Your machine (webhook triggers it)**\n\nThis works but means requests timeout if Ollama isn't running. Better for batch jobs.\n\n```typescript\n// app/api/queue/route.ts \u2014 Queue job to run later\nexport async function POST(request: Request) {\n  const job = await request.json();\n  // Store in Neon, have your local Ollama machine poll for jobs\n  await pool.query('INSERT INTO jobs (prompt, status) VALUES ($1, $2)', [job.prompt, 'queued']);\n  return Response.json({ id: job.id, status: 'queued' });\n}\n```\n\n### Docker + Compose\n\nRun all three locally:\n\n```yaml\nversion: '3.9'\nservices:\n  ollama:\n    image: ollama/ollama:latest\n    ports:\n      - '11434:11434'\n    volumes:\n      - ./ollama-data:/root/.ollama\n    environment:\n      - OLLAMA_KEEP_ALIVE=5m\n\n  web:\n    build: .\n    ports:\n      - '3000:3000'\n    environment:\n      - DATABASE_URL=postgres://user:pass@postgres:5432/db\n    depends_on:\n      - postgres\n\n  postgres:\n    image: postgres:16-alpine\n    environment:\n      POSTGRES_PASSWORD: secret\n    volumes:\n      - ./postgres-data:/var/lib/postgresql/data\n```\n\n## Example: vhsbox\n\n[vhs.nitsuah.io](https://vhs.nitsuah.io) uses this exact stack to tag video metadata with Ollama, store in Neon, serve from Next.js. See the repo for full implementation.\n\n## Performance & Costs\n\n| Scenario | Monthly Cost | Notes |\n| ---------- | ------------- | ------- |\n| 1000 requests/mo | $0 Ollama + $0 Neon + $0 Vercel | Free tier covers it all |\n| 10k requests/mo | $0 Ollama + $0 Neon + $0 Vercel | Still free; Neon free tier is generous |\n| 100k requests/mo | $0 Ollama + $15 Neon | Neon scales, Ollama is local |\n| 1M requests/mo | $0 Ollama + $300 Neon | Storage/compute adds up; consider splitting to OpenAI |\n\n> **When to switch to OpenAI:** If you hit 100k+ requests/mo and Neon costs spike, compare against OpenAI API. At that scale, trade-offs flip \u2014 API costs predictable, your Ollama machine becomes bottleneck.\n\n## Takeaway\n\nOllama + Neon + Next.js is the fastest path to a working AI-powered fullstack app with zero billing. Ship the MVP, measure demand, scale when needed. The pattern survives that transition \u2014 swap Ollama for OpenAI API, Neon for self-managed Postgres, all with one line changes.\n\n## Related Resources\n\n- [Ollama Documentation](https://ollama.com/docs)\n- [Neon PostgreSQL Docs](https://neon.tech/docs)\n- [Next.js App Router Guide](https://nextjs.org/docs/app)\n- [Vercel Deployment Docs](https://vercel.com/docs)\n- [vhsbox Live Demo](https://vhs.nitsuah.io)\n## Key Takeaways\n\n- Ollama runs LLMs locally with zero API costs and full data privacy\n- Neon provides serverless PostgreSQL with generous free tier\n- Next.js API routes eliminate need for separate backend service\n- Local-first development means faster iteration and offline work\n- Cost stays at $0 until you need production scale\n\n## Further Reading\n\n- Official Next.js docs: [Next.js Docs](https://nextjs.org/docs)\n- Docker best practices: [Docker Best Practices](https://docs.docker.com/develop/)\n- Ollama guide: [Ollama Guide](https://ollama.ai/docs/)\n\n## Ollama Model Pull\n\n```bash\nollama pull mistral\n```\n\n"
  },
  {
    published: true,
    slug: "chrome-extension-cicd",
    id: "chrome-extension-cicd",
    excerpt: "Build and deploy a Chrome extension with CI/CD, API integration, and AI-powered parsing. Ship updates automatically with GitHub Actions.",
    readTime: "14 min read",
    category: "DevOps",
    tags: ["chrome", "cicd", "api", "ai", "automation", "github-actions"],
    author: "Austin H.",
    date: "2026-07-15",
    title: "Building & Deploying a Chrome Extension with CI/CD",
    content: "\n## The Challenge\n\nChrome extensions start simple but scale messy:\n\n- Manual version bumps \u2192 forget to update manifest.json\n- No tests \u2192 push broken code to users\n- Manual store uploads \u2192 slow iteration cycle\n- API integration \u2192 secrets leaked in code\n- Parsing logic \u2192 buggy regex shipped to 10k users\n\nFull CI/CD fixes all of this.\n\n## Architecture\n\n```\nGitHub Push\n  \u2193\nGitHub Actions\n  \u251C\u2192 Lint (ESLint)\n  \u251C\u2192 Type Check (TypeScript)\n  \u251C\u2192 Unit Tests\n  \u251C\u2192 E2E Tests (Puppeteer)\n  \u251C\u2192 Build Extension\n  \u251C\u2192 Sign & Package\n  \u2514\u2192 Upload to Chrome Web Store\n  \u2193\nUsers auto-update (usually within hours)\n```\n\n## Project Structure\n\n```\nauto-apply-plugin/\n\u251C\u2500\u2500 src/\n\u2502   \u251C\u2500\u2500 content.ts           # Runs on every page\n\u2502   \u251C\u2500\u2500 background.ts        # Service worker (lifecycle manager)\n\u2502   \u251C\u2500\u2500 popup.tsx            # Extension UI\n\u2502   \u251C\u2500\u2500 types.ts             # Shared interfaces\n\u2502   \u2514\u2500\u2500 utils/\n\u2502       \u251C\u2500\u2500 parser.ts        # Parse job postings\n\u2502       \u2514\u2500\u2500 api.ts           # Call backend API\n\u251C\u2500\u2500 tests/\n\u2502   \u251C\u2500\u2500 parser.test.ts\n\u2502   \u2514\u2500\u2500 e2e.test.ts          # Full workflow tests\n\u251C\u2500\u2500 .github/workflows/\n\u2502   \u251C\u2500\u2500 lint.yml\n\u2502   \u251C\u2500\u2500 test.yml\n\u2502   \u2514\u2500\u2500 deploy.yml\n\u251C\u2500\u2500 manifest.json\n\u251C\u2500\u2500 package.json\n\u251C\u2500\u2500 tsconfig.json\n\u2514\u2500\u2500 webpack.config.js        # Bundle extension\n```\n\n## Core Files\n\n### manifest.json\n\nDefines what your extension can do:\n\n```json\n{\n  \"manifest_version\": 3,\n  \"name\": \"Auto Apply\",\n  \"version\": \"1.2.5\",\n  \"permissions\": [\"activeTab\", \"scripting\", \"storage\"],\n  \"host_permissions\": [\"https://linkedin.com/*\", \"https://indeed.com/*\"],\n  \"background\": {\n    \"service_worker\": \"background.js\"\n  },\n  \"content_scripts\": [\n    {\n      \"matches\": [\"https://linkedin.com/*\"],\n      \"js\": [\"content.js\"]\n    }\n  ],\n  \"action\": {\n    \"default_popup\": \"popup.html\",\n    \"default_title\": \"Auto Apply\"\n  }\n}\n```\n\n> **Manifest v3 breaking changes:** v2 deprecated. Service workers replace background pages, content_scripts can't inject remote scripts. Use message passing instead.\n\n### content.ts\n\nRuns on every matching page:\n\n```typescript\n// content.ts\nimport { parseJobPosting, extractJobDetails } from './utils/parser';\n\n// Listen for messages from popup or background\nchrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {\n  if (msg.action === 'parse') {\n    try {\n      const jobDetails = parseJobPosting(document.body.innerText);\n      sendResponse({ success: true, data: jobDetails });\n    } catch (error) {\n      sendResponse({ success: false, error: error.message });\n    }\n  }\n});\n\n// Auto-detect job postings on page load\nif (window.location.hostname.includes('linkedin.com')) {\n  const jobDetails = extractJobDetails(document);\n  if (jobDetails) {\n    chrome.runtime.sendMessage({ action: 'job_found', data: jobDetails });\n  }\n}\n```\n\n### background.ts\n\nService worker \u2014 manages extension state and API calls:\n\n```typescript\n// background.ts\nimport type { JobPosting } from './types';\n\nconst API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3000';\n\nchrome.runtime.onMessage.addListener(async (msg, sender, sendResponse) => {\n  if (msg.action === 'job_found') {\n    const job: JobPosting = msg.data;\n\n    try {\n      // Send to backend for analysis\n      const response = await fetch(`${API_BASE}/api/analyze`, {\n        method: 'POST',\n        headers: {\n          'Content-Type': 'application/json',\n          'Authorization': `Bearer ${process.env.REACT_APP_API_KEY}`,\n        },\n        body: JSON.stringify(job),\n      });\n\n      const result = await response.json();\n      \n      // Store in extension storage\n      chrome.storage.local.set({ [`job_${job.id}`]: result });\n      \n      sendResponse({ success: true, result });\n    } catch (error) {\n      console.error('API error:', error);\n      sendResponse({ success: false, error: error.message });\n    }\n  }\n});\n\n// Monitor for auto-apply trigger\nchrome.alarms.create('check_pending', { periodInMinutes: 5 });\nchrome.alarms.onAlarm.addListener((alarm) => {\n  if (alarm.name === 'check_pending') {\n    checkPendingApplications();\n  }\n});\n\nasync function checkPendingApplications() {\n  const jobs = await chrome.storage.local.get(null);\n  for (const [key, job] of Object.entries(jobs)) {\n    if (key.startsWith('job_') && job.match_score > 0.8) {\n      // Auto-apply logic\n      console.log(`Applying to ${job.title}`);\n    }\n  }\n}\n```\n\n### Parser: The AI Integration\n\n```typescript\n// utils/parser.ts\nimport { parseWithOllama } from './api';\n\nexport interface JobPosting {\n  id: string;\n  title: string;\n  company: string;\n  description: string;\n  salary?: string;\n  location?: string;\n}\n\nexport async function parseJobPosting(text: string): Promise<JobPosting> {\n  // Use Ollama locally for fast parsing (no API key)\n  const prompt = `Extract job details from this posting:\\n${text}\\n\\nReturn JSON: {title, company, description, salary, location}`;\n  \n  const result = await parseWithOllama(prompt);\n  return JSON.parse(result);\n}\n\nexport function extractJobDetails(doc: Document): JobPosting | null {\n  // Regex fallback for common patterns\n  const titleMatch = doc.querySelector('h1')?.textContent;\n  const companyMatch = doc.querySelector('[data-company]')?.textContent;\n  \n  if (!titleMatch || !companyMatch) return null;\n  \n  return {\n    id: Date.now().toString(),\n    title: titleMatch,\n    company: companyMatch,\n    description: doc.body.innerText,\n  };\n}\n```\n\n## GitHub Actions Workflow\n\n### 1. Lint & Type Check\n\n```yaml\n# .github/workflows/lint.yml\nname: Lint & Type Check\non: [push, pull_request]\n\njobs:\n  lint:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n          cache: 'npm'\n      - run: npm ci\n      - run: npm run lint\n      - run: npm run typecheck\n```\n\n### 2. Test\n\n```yaml\n# .github/workflows/test.yml\nname: Test\non: [push, pull_request]\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n          cache: 'npm'\n      - run: npm ci\n      - run: npm run test -- --coverage\n      - name: Upload coverage\n        uses: codecov/codecov-action@v3\n        with:\n          file: ./coverage/coverage-final.json\n```\n\n### 3. Build & Deploy\n\n```yaml\n# .github/workflows/deploy.yml\nname: Build & Deploy to Chrome Web Store\non:\n  push:\n    tags:\n      - 'v*'\n\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: '20'\n          cache: 'npm'\n      - run: npm ci\n      - run: npm run build\n      \n      - name: Create ZIP\n        run: |\n          cd dist\n          zip -r ../extension.zip .\n          cd ..\n      \n      - name: Upload to Chrome Web Store\n        run: npm run deploy\n        env:\n          CHROME_EXTENSION_ID: ${{ secrets.CHROME_EXTENSION_ID }}\n          CHROME_CLIENT_ID: ${{ secrets.CHROME_CLIENT_ID }}\n          CHROME_CLIENT_SECRET: ${{ secrets.CHROME_CLIENT_SECRET }}\n          CHROME_REFRESH_TOKEN: ${{ secrets.CHROME_REFRESH_TOKEN }}\n      \n      - name: Create Release\n        uses: softprops/action-gh-release@v1\n        with:\n          files: extension.zip\n```\n\n## Testing: Unit + E2E\n\n```typescript\n// tests/parser.test.ts\nimport { parseJobPosting } from '../src/utils/parser';\n\ndescribe('Parser', () => {\n  it('extracts job title', async () => {\n    const text = 'Senior Software Engineer - $120k/yr - San Francisco';\n    const job = await parseJobPosting(text);\n    expect(job.title).toContain('Senior');\n    expect(job.salary).toContain('120');\n  });\n\n  it('handles malformed input', async () => {\n    const text = ';;;; garbage ;;;;';\n    expect(async () => parseJobPosting(text)).toThrow();\n  });\n});\n```\n\n```typescript\n// tests/e2e.test.ts\nimport puppeteer from 'puppeteer';\n\ndescribe('Extension E2E', () => {\n  let browser, page;\n\n  beforeAll(async () => {\n    browser = await puppeteer.launch();\n    page = await browser.newPage();\n  });\n\n  it('parses LinkedIn job posting', async () => {\n    await page.goto('https://linkedin.com/jobs/view/123456');\n    // Simulate extension parsing\n    const result = await page.evaluate(() => {\n      return (window as any).jobDetails;\n    });\n    expect(result.title).toBeDefined();\n  });\n\n  afterAll(() => browser.close());\n});\n```\n\n## Environment & Secrets\n\n```bash\n# .env.example\nREACT_APP_API_URL=http://localhost:3000\nREACT_APP_API_KEY=your_key_here\n\n# GitHub Secrets (add via Settings \u2192 Secrets)\nCHROME_EXTENSION_ID=\nCHROME_CLIENT_ID=\nCHROME_CLIENT_SECRET=\nCHROME_REFRESH_TOKEN=\n```\n\n> **Never commit secrets.** Use GitHub Secrets. CI/CD injects them at runtime.\n\n## Common Gotchas\n\n### Content Script Can't Modify Storage\n\nContent scripts run in page context, can't access `chrome.*` APIs directly.\n\n```typescript\n// \u274C WRONG\nchrome.storage.local.set({ data }); // undefined!\n\n// \u2705 RIGHT\nchrome.runtime.sendMessage({ action: 'store', data });\n// background.ts listens and stores\n```\n\n### CORS Fails from Content Script\n\nContent scripts inherit page origin. Use background script for API calls:\n\n```typescript\n// \u274C WRONG (in content.ts)\nfetch('http://api.example.com/data'); // CORS error\n\n// \u2705 RIGHT (in background.ts)\nfetch('http://api.example.com/data'); // Works\n```\n\n### Service Worker Terminates After 5 Minutes\n\nDon't rely on long-lived state. Use `chrome.storage` instead:\n\n```typescript\n// \u274C WRONG\nlet counter = 0;\nchrome.alarms.onAlarm.addListener(() => counter++); // Lost on termination\n\n// \u2705 RIGHT\nchrome.alarms.onAlarm.addListener(async () => {\n  const { counter = 0 } = await chrome.storage.local.get('counter');\n  await chrome.storage.local.set({ counter: counter + 1 });\n});\n```\n\n## Deployment Checklist\n\n- [ ] Version bumped in `manifest.json`\n- [ ] `CHANGELOG.md` updated\n- [ ] All tests pass\n- [ ] Coverage > 80%\n- [ ] Linting passes\n- [ ] Screenshots taken (store listing)\n- [ ] Privacy policy link in manifest\n- [ ] Tag pushed: `git tag v1.2.5 && git push origin v1.2.5`\n- [ ] GitHub Action runs deploy job\n- [ ] Users see update within 24 hours\n\n## Example: auto-apply-plugin\n\n[github.com/nitsuah/auto-apply-plugin](https://github.com/nitsuah/auto-apply-plugin) uses this full CI/CD pipeline. Live on Chrome Web Store with 1000+ active users.\n\n## Takeaway\n\nChrome extensions don't have to be manual or risky. Full CI/CD + testing + API integration = shipping fast with confidence. Every push is a potential release; every release is tested, signed, and automated.\n\n## Related Resources\n\n- [Chrome Extension Docs](https://developer.chrome.com/docs/extensions/)\n- [Auto Apply Plugin Repo](https://github.com/nitsuah/auto-apply-plugin)\n- [GitHub Actions Guide](https://docs.github.com/en/actions)\n- [ESLint Config](https://eslint.org/docs/latest/use/configure)\n- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)\n## Key Takeaways\n\n- Automated CI/CD eliminates manual version bumps and store uploads\n- Puppeteer E2E tests catch real user workflow regressions\n- GitHub Actions secrets keep API keys out of source code\n- Chrome Web Store API enables programmatic publishing\n- Auto-updates mean users get fixes within hours, not days\n\n## Code References\n\n- [auto-apply-plugin Repo](https://github.com/nitsuah/auto-apply-plugin)\n- [Manifest V3 Config](https://github.com/nitsuah/auto-apply-plugin/blob/HEAD/manifest.json)\n- [GitHub Actions Workflows](https://github.com/nitsuah/auto-apply-plugin/tree/HEAD/.github/workflows)\n\n## CI/CD Workflow\n\n```yaml\nname: CI\non:\n  push:\n    branches: [main]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm ci\n      - run: npm run lint\n      - run: npm test\n```\n\n"
  },
  {
    published: true,
    slug: "github-org-structure",
    id: "github-org-structure",
    excerpt: "Organize teams, repos, and permissions at scale. Build GitHub Organizations that grow with your company.",
    readTime: "11 min read",
    category: "DevOps",
    tags: ["github", "devops", "organization", "teams", "governance"],
    author: "Austin H.",
    date: "2026-09-05",
    title: "Building a GitHub Organization from Scratch",
    content: '\n## Why Organization Structure Matters\n\nFlat repos become unmanageable at scale. GitHub Organizations solve this:\n\n| Problem | Solution |\n| --------- | ---------- |\n| 50 repos, can\'t find anything | Organize by team/product |\n| Everyone has admin access | Teams enforce roles |\n| Sensitive secrets leaked | Branch protection + secrets management |\n| Deployments chaotic | Environments + deployment protection |\n| No audit trail | Org-level logging |\n\n## Setup: Organization Basics\n\n### Step 1: Create Organization\n\nGo to [GitHub Organizations Settings](https://github.com/settings/organizations) \u2192 New organization\n\n```\nOrganization name: my-company\nBilling email: billing@company.com\nOrganization website: https://company.com\nLocation: San Francisco, CA\nDescription: Platform engineering and product\n```\n\n> **Billing:** Free tier OK to start. Pay-per-user at scale ($21/user/mo for private repos).\n\n### Step 2: Create Teams\n\nTeams map to your internal structure:\n\n```\nmy-company/\n\u251C\u2500\u2500 @maintainers              (org admins)\n\u2502   \u251C\u2500\u2500 alice (owner)\n\u2502   \u2514\u2500\u2500 bob (owner)\n\u251C\u2500\u2500 @platform-team            (infrastructure)\n\u2502   \u251C\u2500\u2500 alice\n\u2502   \u251C\u2500\u2500 charlie\n\u2502   \u2514\u2500\u2500 diana\n\u251C\u2500\u2500 @frontend-team            (product)\n\u2502   \u251C\u2500\u2500 eve\n\u2502   \u251C\u2500\u2500 frank\n\u2502   \u2514\u2500\u2500 grace\n\u2514\u2500\u2500 @security-team            (compliance)\n    \u251C\u2500\u2500 henry\n    \u2514\u2500\u2500 iris\n```\n\n#### Create via CLI\n\n```bash\ngh org create-team my-company platform-team --description "Infrastructure & DevOps"\ngh org create-team my-company frontend-team --description "Frontend & UX"\ngh org create-team my-company security-team --description "Security & Compliance"\n```\n\n#### Add Members\n\n```bash\ngh org add-member my-company alice --role owner\ngh org add-member my-company charlie --role member\ngh team add-member platform-team charlie\n```\n\n### Step 3: Repository Organization\n\nName repos with prefixes matching teams:\n\n```\nInfrastructure (platform-team)\n\u251C\u2500\u2500 infra-k8s              Private, prod-critical\n\u251C\u2500\u2500 infra-terraform        Private, IaC definitions\n\u251C\u2500\u2500 infra-monitoring       Private, observability\n\u2514\u2500\u2500 infra-docs             Public, runbooks\n\nProduct (frontend-team)\n\u251C\u2500\u2500 web                    Private, main SPA\n\u251C\u2500\u2500 mobile                 Private, React Native\n\u251C\u2500\u2500 design-system          Public, component library\n\u2514\u2500\u2500 brand-assets           Private, logos/fonts\n\nSecurity (security-team)\n\u251C\u2500\u2500 sec-policies           Private, security policies\n\u251C\u2500\u2500 sec-audit              Private, audit logs\n\u2514\u2500\u2500 sec-scanner            Private, automated scanning\n\nShared\n\u251C\u2500\u2500 api                    Private, core backend\n\u251C\u2500\u2500 shared-types           Public, TypeScript interfaces\n\u2514\u2500\u2500 sdk                    Public, client library\n```\n\n## Permission Model\n\nGitHub roles from weakest to strongest:\n\n```\npull:     Read-only\ntriage:   Read + label/close issues\npush:     Read + write code\nmaintain: Read + write + manage repo settings\nadmin:    Full access + sensitive ops (delete, secrets)\n```\n\n### Recommended Team Permissions\n\n```yaml\nPlatform Team:\n  infra-*:           maintain (manage settings, approvals)\n  api:               push (deploy, no settings change)\n  shared-types:      push\n  \nFrontend Team:\n  web:               maintain\n  mobile:            maintain\n  design-system:     maintain\n  api:               push (read code, no deploy)\n  \nSecurity Team:\n  sec-*:             admin (sensitive ops)\n  sec-scanner:       admin (secret access)\n  api:               push (audit only)\n  ```\n\n> **Never grant everyone admin.** Start restrictive, grant more access only when needed. Rotating admins reduces single points of failure.\n\n## Branch Protection & Enforcement\n\n### Protect `main` Branch\n\n`Go to Repo > Settings > Branches > Protect main`\n\n```yaml\n# Key settings\nRequire pull request reviews:\n  - Require 2 approvals minimum\n  - Dismiss stale reviews when new commits pushed\n  - Require code owner reviews (see CODEOWNERS below)\n  \nRequire status checks to pass:\n  - Require branches to be up to date before merge\n  - Require passing checks:\n    - lint\n    - test\n    - typecheck\n    - build\n    \nRestrict who can push:\n  - Include administrators: YES (no force-push shortcuts)\n  - Restrict pushes (only admins can push directly)\n```\n\n### CODEOWNERS File\n\nAuto-assign reviewers based on path:\n\n```bash\n# CODEOWNERS\n# Infrastructure\n/infra/*                @my-company/platform-team\n/src/api/auth           @my-company/security-team\n/src/api/database       @my-company/platform-team\n\n# Frontend\n/src/web/*              @my-company/frontend-team\n/src/mobile/*           @my-company/frontend-team\n\n# Shared\n/shared-types/*         @my-company/platform-team @my-company/frontend-team\n/docs/*                 @my-company/maintainers\n```\n\n## Environments & Deployment Protection\n\nPrevent accidental prod deploys:\n\n```yaml\n# .github/workflows/deploy.yml\nname: Deploy\non: [push]\n\njobs:\n  deploy:\n    runs-on: ubuntu-latest\n    environment:\n      name: production\n      url: https://app.company.com\n    steps:\n      - uses: actions/checkout@v4\n      - name: Deploy\n        run: |\n          echo "Deploying to prod..."\n          ./deploy.sh\n        env:\n          DATABASE_URL: ${{ secrets.PROD_DATABASE_URL }}\n          API_KEY: ${{ secrets.PROD_API_KEY }}\n```\n\nEnvironments require approval from designated reviewers (e.g., platform-team only).\n\n## Secrets Management\n\nStore sensitive data at org or repo level:\n\n```bash\n# Org-level secrets (all repos can access)\ngh secret set PROD_DATABASE_URL --body "postgres://..."\ngh secret set PROD_API_KEY --body "sk-..."\n\n# Repo-level secrets (this repo only)\ngh secret set -R my-org/web STRIPE_SECRET --body "sk-..."\n```\n\nIn workflows:\n\n```yaml\nsteps:\n  - name: Deploy\n    env:\n      DB_URL: ${{ secrets.PROD_DATABASE_URL }}\n      API_KEY: ${{ secrets.PROD_API_KEY }}\n    run: npm run deploy\n```\n\n> **Secret rotation:** Change secrets every 90 days. Use a service like Vault for better control.\n\n## Org-Level Policies\n\n### Require MFA\n\n`Settings > Security > Require two-factor authentication`\n\n```\nAll organization members must enable 2FA.\nNon-compliant users lose access until they comply.\n```\n\n### IP Allowlist (Enterprise Only)\n\nRestrict access by network:\n\n```\nOnly GitHub Actions from:\n  - 203.0.113.0/24 (office network)\n  - VPN exit nodes\n  - GitHub Actions IPs\n```\n\n### Audit Logs\n\n`Settings > Audit Log > search for suspicious activity`\n\n```\nLog everything:\n  - Repo creation/deletion\n  - Team changes\n  - Branch protection updates\n  - Secret access\n  - Deploy triggers\n```\n\nExport to SIEM:\n\n```bash\ngh api orgs/my-company/audit-log --paginate > audit.json\n```\n\n## Scaling Over Time\n\n### Add More Granular Teams\n\n```\nplatform-team/\n\u251C\u2500\u2500 @infra-core      (Kubernetes, networking)\n\u251C\u2500\u2500 @infra-db        (PostgreSQL, backups)\n\u2514\u2500\u2500 @infra-security  (IAM, secrets, compliance)\n\nfrontend-team/\n\u251C\u2500\u2500 @web-core        (SPA, routing)\n\u251C\u2500\u2500 @web-perf        (Performance, bundling)\n\u2514\u2500\u2500 @mobile          (React Native, iOS/Android)\n```\n\n### Distributed Ownership\n\nEach team owns their repos end-to-end:\n\n```\nplatform-team deploys:\n  - infra-* repos\n  - api repo (shared)\n  - shared-types repo\n  \nfrontend-team deploys:\n  - web repo\n  - mobile repo\n  - design-system repo\n  \nNo blocking each other.\nEach team\'s CODEOWNERS enforces their standards.\n```\n\n## GitHub Projects for Planning\n\nCross-team visibility without chaos:\n\n```\nQ3 Roadmap (org-level)\n\u251C\u2500\u2500 Platform: Database migration\n\u251C\u2500\u2500 Frontend: Mobile app launch\n\u251C\u2500\u2500 Security: SOC 2 compliance\n\u2514\u2500\u2500 Shared: Upgrade Node.js 20 \u2192 22\n```\n\n## Example: nitsuah Organization\n\n[github.com/nitsuah](https://github.com/nitsuah) uses this structure:\n\n```\n15+ repos\n5 teams (platform, frontend, ai-ml, devops, security)\n100+ members\n2 environments (staging, production)\nAll PRs require 2 approvals before merge\nMain branch protected, force-push disabled\nAll secrets stored at org level\n```\n\n## Checklist: Day 1\n\n- [ ] Create organization\n- [ ] Add members\n- [ ] Create teams (platform, frontend, security, ops)\n- [ ] Create repos with prefixes\n- [ ] Set team permissions (push for most, admin for few)\n- [ ] Protect main branch (2 approvals, status checks)\n- [ ] Create CODEOWNERS file\n- [ ] Require MFA for all members\n- [ ] Set audit log export schedule\n- [ ] Create environments (staging, prod)\n- [ ] Document team roles in README.md\n\n## Takeaway\n\nGitHub Organizations scale from 5 people to 500. Start with basic teams and repos, add complexity only when needed. The patterns here (CODEOWNERS, branch protection, environment approvals) survive growth \u2014 they just get refinement, not replacement.\n\n## Related Resources\n\n- [GitHub Docs - Organizations](https://docs.github.com/en/organizations)\n- [GitHub CLI - org commands](https://cli.github.com/manual/gh_org)\n- [GitHub Teams Best Practices](https://github.com/github/roadmap/blob/main/teams.md)\n- [CODEOWNERS Guide](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-code-owners)\n- [GitHub Actions Security](https://docs.github.com/en/actions/security-guides)\n## Key Takeaways\n\n- Organize repos by team/product, not by technology\n- Use teams for permissions, not individual user assignments\n- Branch protection rules prevent force-pushes and require reviews\n- Environments with protection rules gate production deployments\n- CODEOWNERS ensures the right people review the right code\n\n## Code References\n\n- [nitsuah/.github (org defaults)](https://github.com/nitsuah/.github)\n- [CODEOWNERS](https://github.com/nitsuah/.github/blob/HEAD/CODEOWNERS)\n\n## Creating the Organization\n\n```bash\ngh org create my-company\n```\n\n'
  },
  {
    published: true,
    slug: "vigil-guardrails",
    id: "vigil-guardrails",
    excerpt: "Put safety rails around AI-generated code. Catch security bugs, type errors, and regressions before they reach users.",
    readTime: "13 min read",
    category: "DevOps",
    tags: ["vigil", "cicd", "guardrails", "ai-safety", "security", "testing"],
    author: "Austin H.",
    date: "2026-08-28",
    title: "Building Guardrails Around AI: Introducing Vigil",
    content: '\n## The Problem\n\nAI-generated code ships fast but risks sink fast too:\n\n- \u274C **Security:** Hardcoded secrets, SQL injection, XSS, CSRF\n- \u274C **Type errors:** Runtime crashes that type checking would catch\n- \u274C **Performance:** N+1 queries, memory leaks, unbounded loops\n- \u274C **Dead code:** Unused imports, unreachable branches, orphaned functions\n- \u274C **Inconsistent style:** Lint failures block merge, CI fails\n- \u274C **Missing tests:** Code coverage drops, regression risk\n\nManual review catches some, but shipping fast means review is often rushed. Vigil automates the catch.\n\n## What Is Vigil?\n\nVigil is a GitHub Actions workflow that runs automated guardrails on every PR:\n\n```\nAI generates code \u2192 push to GitHub \u2192 Vigil runs:\n  \u251C\u2192 Security scan\n  \u251C\u2192 TypeScript typecheck\n  \u251C\u2192 ESLint linting\n  \u251C\u2192 Unit tests\n  \u251C\u2192 Integration tests (optional)\n  \u2514\u2192 Code coverage check\n     \u2193\n   All pass? \u2192 Auto-approve for merge\n   Any fail? \u2192 Block merge, flag issues\n```\n\n## Architecture\n\n```yaml\n# .github/workflows/vigil.yml\nname: Vigil - AI Code Guardrails\non: [pull_request]\n\njobs:\n  security:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm run scan:security\n      - run: npm run scan:secrets\n\n  types:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm run typecheck\n\n  lint:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm run lint\n\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm run test -- --coverage\n      - run: npm run coverage:check  # Fail if < 80%\n\n  # All must pass for PR to merge\nstatus-check:\n  runs-on: ubuntu-latest\n  needs: [security, types, lint, test]\n  if: always()\n  steps:\n    - run: |\n        if [[ "${{ needs.security.result }}" != "success" ]] || \\\n           [[ "${{ needs.types.result }}" != "success" ]] || \\\n           [[ "${{ needs.lint.result }}" != "success" ]] || \\\n           [[ "${{ needs.test.result }}" != "success" ]]; then\n          exit 1\n        fi\n```\n\n## Guardrail 1: Security Scanning\n\n### What It Detects\n\n| Pattern | Risk | Severity | Example |\n| --- | --- | --- | --- |\n| Hardcoded secrets | Critical | Critical | `const API_KEY = \'sk-1234567890\'` |\n| SQL injection | Critical | Critical | `db.query(\'SELECT * FROM users WHERE id = \' + userId)` |\n| XSS vulnerability | Critical | Critical | `innerHTML = userInput` |\n| Insecure random | High | High | `Math.random()` for tokens |\n| Eval / exec | High | High | `eval(userCode)` |\n| Insecure crypto | High | High | `md5()` instead of `argon2` |\n\n### Implementation\n\n```typescript\n// \u274C WRONG: Hardcoded secret\nconst API_KEY = \'sk-proj-1234567890\';\nconst password = \'MyPassword123\';\nconst dbUrl = \'postgres://admin:secret@localhost:5432/db\';\n\n// \u2705 RIGHT: Use environment variables\nconst API_KEY = process.env.OPENAI_API_KEY;\nif (!API_KEY) throw new Error(\'OPENAI_API_KEY not set\');\n\nconst password = process.env.DATABASE_PASSWORD;\nif (!password) throw new Error(\'DATABASE_PASSWORD not set\');\n```\n\n```typescript\n// \u274C WRONG: SQL injection\nconst userId = req.query.id;\ndb.query(`SELECT * FROM users WHERE id = ${userId}`);\n\n// \u2705 RIGHT: Parameterized query\nconst userId = req.query.id;\ndb.query(\'SELECT * FROM users WHERE id = $1\', [userId]);\n```\n\n```typescript\n// \u274C WRONG: XSS\ndom.innerHTML = userInput; // Attacker injects <script>alert(1)<\/script>\n\n// \u2705 RIGHT: Escape or use textContent\ndom.textContent = userInput;\n// or\ndom.innerHTML = DOMPurify.sanitize(userInput);\n```\n\n### Configure Security Scanner\n\n```json\n// .vigil/security.json\n{\n  "scanners": {\n    "secrets": {\n      "enabled": true,\n      "patterns": [\n        "sk-[A-Za-z0-9]{20,}",     // OpenAI key format\n        "AKIA[0-9A-Z]{16}",         // AWS key format\n        "-----BEGIN PRIVATE KEY-----" // Private key\n      ]\n    },\n    "sql-injection": {\n      "enabled": true,\n      "patterns": ["query(`.*\\${.*}`)", "query(\'.*\\\\\' \\\\+ .*\')"] // Template strings in queries\n    },\n    "xss": {\n      "enabled": true,\n      "dangerous-methods": ["innerHTML", "eval", "Function"]\n    }\n  }\n}\n```\n\n## Guardrail 2: TypeScript Type Checking\n\n### Why It Matters\n\nTypes catch 10-15% of bugs before runtime. AI often generates vague types or skips them entirely.\n\n```typescript\n// \u274C WRONG: Vague types\nfunction processUser(user) {\n  return user.name.toUpperCase(); // Crashes if user is null\n}\n\n// \u2705 RIGHT: Strict types\ninterface User {\n  name: string;\n  email: string;\n}\n\nfunction processUser(user: User | null): string {\n  if (!user) throw new Error(\'User not provided\');\n  return user.name.toUpperCase();\n}\n```\n\n### TypeScript Config\n\n```json\n// tsconfig.json\n{\n  "compilerOptions": {\n    "strict": true,                    // Enable all strict checks\n    "noImplicitAny": true,            // No implicit any\n    "strictNullChecks": true,         // No null surprises\n    "strictFunctionTypes": true,      // Function type checking\n    "noImplicitThis": true,           // this context must be explicit\n    "alwaysStrict": true,             // Use "use strict"\n    "noUnusedLocals": true,           // Catch unused variables\n    "noUnusedParameters": true,       // Catch unused params\n    "noImplicitReturns": true,        // All code paths return\n    "noFallthroughCasesInSwitch": true\n  }\n}\n```\n\n### Script\n\n```json\n// package.json\n{\n  "scripts": {\n    "typecheck": "tsc --noEmit"\n  }\n}\n```\n\n## Guardrail 3: Linting\n\n### ESLint Config\n\n```javascript\n// eslint.config.js\nimport js from \'@eslint/js\';\nimport tsPlugin from \'@typescript-eslint/eslint-plugin\';\nimport tsParser from \'@typescript-eslint/parser\';\n\nexport default [\n  {\n    ignores: [\'dist/**\', \'node_modules/**\'],\n  },\n  {\n    files: [\'src/**/*.{js,ts,jsx,tsx}\'],\n    languageOptions: {\n      parser: tsParser,\n      ecmaVersion: 2020,\n      sourceType: \'module\',\n    },\n    rules: {\n      ...js.configs.recommended.rules,\n      ...tsPlugin.configs.recommended.rules,\n      \'no-console\': [\'warn\', { allow: [\'warn\', \'error\'] }],\n      \'no-unused-vars\': \'off\', // TS handles this\n      \'@typescript-eslint/no-unused-vars\': [\'error\'],\n      \'@typescript-eslint/explicit-function-return-types\': \'error\',\n      \'@typescript-eslint/no-explicit-any\': \'error\',\n      \'eqeqeq\': [\'error\', \'always\'], // Use === not ==\n    },\n  },\n];\n```\n\n### Fix Automatically\n\n```bash\nnpm run lint -- --fix\n# Fixes 80% of issues automatically (spacing, semicolons, quotes)\n```\n\n## Guardrail 4: Testing\n\n### Unit Test Example\n\n```typescript\n// src/utils/auth.test.ts\nimport { hashPassword, verifyPassword } from \'./auth\';\n\ndescribe(\'Auth Utils\', () => {\n  it(\'hashes passwords consistently\', async () => {\n    const password = \'MySecurePassword123\';\n    const hash1 = await hashPassword(password);\n    const hash2 = await hashPassword(password);\n    \n    // Different hashes (salted)\n    expect(hash1).not.toBe(hash2);\n    \n    // But both verify\n    expect(await verifyPassword(password, hash1)).toBe(true);\n    expect(await verifyPassword(password, hash2)).toBe(true);\n  });\n\n  it(\'rejects wrong password\', async () => {\n    const hash = await hashPassword(\'correct\');\n    expect(await verifyPassword(\'wrong\', hash)).toBe(false);\n  });\n\n  it(\'handles edge cases\', async () => {\n    // Empty password\n    await expect(hashPassword(\'\')).rejects.toThrow();\n    \n    // Very long password\n    const longPassword = \'a\'.repeat(1000);\n    expect(await hashPassword(longPassword)).toBeDefined();\n  });\n});\n```\n\n### Coverage Check\n\n```bash\n# Run tests with coverage\nnpm run test -- --coverage\n\n# Output\n# ======= Coverage summary =======\n# Statements   : 92.5% ( 148/160 )\n# Branches     : 88.2% ( 75/85 )\n# Functions    : 95.0% ( 38/40 )\n# Lines        : 93.1% ( 150/161 )\n```\n\n```bash\n# Fail if coverage drops below 80%\nnpm run coverage:check\n# Error: Coverage below 80% threshold\n```\n\n## Guardrail 5: Integration Tests\n\n### E2E Test Example\n\n```typescript\n// tests/e2e/auth.test.ts\nimport { test, expect } from \'@playwright/test\';\n\ntest(\'User signup and login flow\', async ({ page }) => {\n  // Signup\n  await page.goto(\'/signup\');\n  await page.fill(\'input[name=email]\', \'test@example.com\');\n  await page.fill(\'input[name=password]\', \'Password123!\');\n  await page.click(\'button[type=submit]\');\n  \n  // Wait for redirect\n  await expect(page).toHaveURL(\'/dashboard\');\n  \n  // Logout\n  await page.click(\'button:has-text("Logout")\');\n  \n  // Verify redirected to login\n  await expect(page).toHaveURL(\'/login\');\n  \n  // Try login with wrong password\n  await page.fill(\'input[name=email]\', \'test@example.com\');\n  await page.fill(\'input[name=password]\', \'WrongPassword\');\n  await page.click(\'button[type=submit]\');\n  \n  // Error shown\n  await expect(page.locator(\'.error-message\')).toContainText(\'Invalid credentials\');\n});\n```\n\n## Configuration\n\n```json\n// .vigil/config.json\n{\n  "guardrails": {\n    "security": {\n      "enabled": true,\n      "scanners": ["secrets", "sql-injection", "xss", "eval"],\n      "failOnWarning": true\n    },\n    "types": {\n      "enabled": true,\n      "strict": true,\n      "failOnError": true\n    },\n    "lint": {\n      "enabled": true,\n      "autoFix": true,\n      "failOnError": true\n    },\n    "test": {\n      "enabled": true,\n      "unit": true,\n      "integration": true,\n      "minCoverage": 80,\n      "failBelowThreshold": true\n    }\n  },\n  "reporting": {\n    "format": "json",\n    "slack": {\n      "enabled": true,\n      "channel": "#ci-failures",\n      "onFail": true\n    }\n  }\n}\n```\n\n## Using Vigil with AI Prompts\n\nWhen asking Claude or Copilot to generate code, include guardrails:\n\n```markdown\n## Prompt for AI\n\nWrite a function to authenticate users that passes all Vigil checks:\n\n1. **Security:** No hardcoded secrets, use parameterized queries, escape all output\n2. **Types:** Use strict TypeScript, no implicit any\n3. **Lint:** Follow ESLint rules (===, no console, explicit returns)\n4. **Tests:** Include unit tests with >80% coverage\n5. **Performance:** Avoid N+1 queries, hash passwords properly\n\nHere\'s the guardrails config:\n```\n\nAI then knows exactly what checks it must pass.\n\n## Real-World Example: auto-apply-plugin\n\nThe auto-apply-plugin repository uses Vigil to guard against:\n\n- **XSS** in DOM manipulation (content script runs on untrusted pages)\n- **Scope pollution** (extension script shouldn\'t leak to page globals)\n- **Memory leaks** in event listeners\n- **API leaks** of secrets (API key never logged or sent to third parties)\n- **Regex ReDoS** (catastrophic backtracking)\n\n```yaml\n# .github/workflows/vigil.yml (auto-apply-plugin)\non: [pull_request]\njobs:\n  security:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm run scan:security\n      - run: npm run scan:secrets\n  types:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm run typecheck\n  lint:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm run lint\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm run test -- --coverage --minCoverage=85\n```\n\nEvery PR must pass all checks. No exceptions. This enforces quality at the source.\n\n## Benefits\n- Ship AI-generated code with confidence\n- Catch security bugs before code review\n- Educate AI on your standards (it learns from guardrails)\n- Reduce security debt\n- Maintain code quality at scale\n- Sleep better at night\n\n## Common Issues\n\n### CI Times Out (30+ minutes)\n\nYour test suite is too slow. Parallelize:\n\n```yaml\njobs:\n  security:\n    runs-on: ubuntu-latest  # Can run in parallel with others\n  types:\n    runs-on: ubuntu-latest  # Independent job\n  lint:\n    runs-on: ubuntu-latest  # Independent job\n  test:\n    runs-on: ubuntu-latest  # Independent job (longest, run first)\n```\n\n### False Positives (Linting Fails on Valid Code)\n\nAdjust ESLint rule strictness:\n\n```javascript\n// Too strict\n\'@typescript-eslint/no-explicit-any\': \'error\',\n\n// More forgiving\n\'@typescript-eslint/no-explicit-any\': [\'warn\', { fixToUnknown: true }],\n```\n\n### Tests Pass Locally, Fail in CI\n\nCI environment differs (different Node version, no git history, etc.):\n\n```bash\n# Use same Node version locally and in CI\nnode --version  # Should match CI\n\n# Use same npm version\nnpm --version\n\n# Clean install\nrm -rf node_modules package-lock.json\nnpm ci\n```\n\n## Deployment Checklist\n\n- [ ] `.vigil/config.json` committed\n- [ ] `.github/workflows/vigil.yml` in repo\n- [ ] Branch protection enabled (require Vigil checks pass)\n- [ ] Security scanning rules defined\n- [ ] TypeScript strict mode on\n- [ ] ESLint config applied\n- [ ] Unit tests for critical paths\n- [ ] Coverage threshold set (|eN80%)\n- [ ] CI passing on current main\n- [ ] Slack/email notifications configured\n\n## Takeaway\n\nVigil automates what humans forget: checking for security bugs, enforcing types, catching regressions. It transforms AI from a fast but risky tool into a fast *and reliable* tool. Every guardrail you add is one fewer thing humans need to remember during code review \u2014 and one more thing you ship with confidence.\n\n## Related Resources\n\n- [Vigil Repo](https://github.com/nitsuah/vigil)\n- [GitHub Actions Docs](https://docs.github.com/en/actions)\n- [ESLint Rules](https://eslint.org/docs/latest/rules/)\n- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)\n- [OWASP Top 10](https://owasp.org/www-project-top-ten/)\n## Key Takeaways\n\n- Automated guardrails catch AI-generated code issues before merge\n- Security scanning (Semgrep/CodeQL) finds secrets, injection, XSS\n- TypeScript strict mode catches runtime crashes at compile time\n- Code coverage gates prevent untested code from merging\n- Auto-approve on green CI keeps velocity high for safe changes\n\n## Code References\n\n- [Vigil Repo](https://github.com/nitsuah/vigil)\n- [TypeScript Config](https://github.com/nitsuah/vigil/blob/HEAD/tsconfig.json)\n\n## Vigil GitHub Action\n\n```yaml\nname: Vigil\non: [pull_request]\njobs:\n  guard:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm run lint\n      - run: npm test\n```\n\n'
  },
  {
    published: true,
    slug: "monorepo-strategy",
    id: "monorepo-strategy",
    excerpt: "Monorepos scale when teams share code. Learn when to use one, how to set it up with Nx, and when to stay polyrepo.",
    readTime: "12 min read",
    category: "Architecture",
    tags: ["monorepo", "nx", "turbo", "scaling", "architecture"],
    author: "Austin H.",
    date: "2026-08-12",
    title: "Monorepo Strategy: When to Use It and How to Scale",
    content: "\n## Monorepo vs. Polyrepo: The Trade-Off\n\n### Monorepo (Single Repository)\n\n```\nmy-platform/\n\u251C\u2500\u2500 apps/\n\u2502   \u251C\u2500\u2500 web/              (Next.js frontend)\n\u2502   \u251C\u2500\u2500 admin/            (Admin dashboard)\n\u2502   \u2514\u2500\u2500 api/              (Express backend)\n\u251C\u2500\u2500 packages/\n\u2502   \u251C\u2500\u2500 ui/               (React components)\n\u2502   \u251C\u2500\u2500 utils/            (Shared utilities)\n\u2502   \u251C\u2500\u2500 types/            (TypeScript interfaces)\n\u2502   \u251C\u2500\u2500 database/         (Prisma client)\n\u2502   \u2514\u2500\u2500 api-client/       (SDK for consumers)\n\u251C\u2500\u2500 tools/\n\u2502   \u251C\u2500\u2500 scripts/          (Build & deploy scripts)\n\u2502   \u2514\u2500\u2500 ci/               (CI/CD configs)\n\u2514\u2500\u2500 nx.json\n```\n\n**Pros:**\n- \u2705 Shared code without npm publishing overhead\n- \u2705 Atomic commits across packages (A + B updated together)\n- \u2705 Easy refactoring across teams (rename type, IDE fixes all callers)\n- \u2705 Unified tooling, linting, testing\n- \u2705 Single CI/CD pipeline, consistent standards\n\n**Cons:**\n- \u274C Large clones (git clone pulls everything)\n- \u274C Large installs (npm install slower)\n- \u274C Complex build graphs (build ordering matters)\n- \u274C All teams see all changes (transparency vs. privacy trade-off)\n- \u274C Harder to isolate failures (one bad commit affects everyone)\n- \u274C Requires discipline (clear boundaries between packages)\n\n### Polyrepo (Multiple Repositories)\n\n```\nmy-platform-web/\nmy-platform-api/\nmy-platform-admin/\nmy-platform-ui/\nmy-platform-types/\nmy-platform-utils/\nmy-platform-database/\n```\n\n**Pros:**\n- \u2705 Fast clones and installs (only what you need)\n- \u2705 Team isolation and autonomy (independent schedules)\n- \u2705 Independent versioning (web v1.0, api v2.5)\n- \u2705 Simpler CI/CD per repo\n- \u2705 Clear boundaries (easier to reason about)\n\n**Cons:**\n- \u274C Shared code requires npm publishing (version coordination)\n- \u274C Version hell (web depends on types@1.0, admin depends on types@2.0)\n- \u274C Cross-package refactoring is painful (update npm package, bump versions everywhere)\n- \u274C Duplicate tooling (eslint config repeated, build scripts copied)\n- \u274C No atomic commits (update types, deploy new npm version, wait for consumers to upgrade)\n\n## Decision Matrix: When to Use What\n\n| Scenario | Recommendation | Reasoning |\n| ---------- | --- | --- |\n| Startup (< 10 devs) | Monorepo | Move fast, share code, no ops overhead |\n| Micro-frontends (3+ UIs sharing design system) | Monorepo | Atomic design system updates, easy refactoring |\n| Full-stack app (web + api + shared types) | Monorepo | Types live in one place, zero version skew |\n| SDK + wrappers (JS + Python + Go client libs) | Monorepo | Refactor core once, all clients updated instantly |\n| Independent products (Slack + Dropbox inside same org) | Polyrepo | Different teams, schedules, deploy cadences |\n| Open source library ecosystem | Polyrepo | External contributors, per-package versions |\n| Large org (> 100 devs) | Depends, usually polyrepo clusters | One monorepo = git merge conflicts, slow CI. Better: monorepos per team + shared SDKs |\n\n## Setting Up a Monorepo with Nx\n\n### 1. Create Workspace\n\n```bash\nnpx create-nx-workspace@latest my-platform --preset=next,express\n# Choose monorepo layout\n# Nx will scaffold Next.js app + Express backend + shared packages\n```\n\n### 2. Project Structure\n\n```\nmy-platform/\n\u251C\u2500\u2500 apps/\n\u2502   \u251C\u2500\u2500 web/\n\u2502   \u2502   \u251C\u2500\u2500 src/\n\u2502   \u2502   \u2502   \u251C\u2500\u2500 app/        (Next.js App Router)\n\u2502   \u2502   \u2502   \u2514\u2500\u2500 lib/\n\u2502   \u2502   \u251C\u2500\u2500 package.json\n\u2502   \u2502   \u2514\u2500\u2500 project.json    (Nx config)\n\u2502   \u2514\u2500\u2500 api/\n\u2502   \u2502   \u251C\u2500\u2500 src/\n\u2502   \u2502   \u251C\u2500\u2500 package.json\n\u2502       \u2514\u2500\u2500 project.json\n\u251C\u2500\u2500 packages/\n\u2502   \u251C\u2500\u2500 types/\n\u2502   \u2502   \u251C\u2500\u2500 src/\n\u2502   \u2502   \u2502   \u2514\u2500\u2500 index.ts\n\u2502   \u2502   \u251C\u2500\u2500 package.json\n\u2502       \u2514\u2500\u2500 project.json\n\u2502   \u251C\u2500\u2500 utils/\n\u2502   \u251C\u2500\u2500 ui/\n\u2502   \u2514\u2500\u2500 database/\n\u251C\u2500\u2500 nx.json                 (Workspace config)\n\u2502   \u2502   \u251C\u2500\u2500 package.json\n\u251C\u2500\u2500 tsconfig.base.json      (Root TypeScript config)\n\u2514\u2500\u2500 .eslintrc.json\n```\n\n### 3. Create Apps and Libraries\n\n```bash\n# Generate Next.js app\nnx generate @nx/next:app web\n\n# Generate Express app\nnx generate @nx/express:app api\n\n# Generate shared libraries\nnx generate @nx/react:library ui --directory=packages\nnx generate @nx/node:library utils --directory=packages\nnx generate @nx/node:library types --directory=packages\nnx generate @nx/node:library database --directory=packages\n```\n\n### 4. Configure TypeScript Paths\n\nIn `tsconfig.base.json`:\n\n```json\n{\n  \"compilerOptions\": {\n    \"baseUrl\": \".\",\n    \"paths\": {\n      \"@my-platform/types\": [\"packages/types/src/index.ts\"],\n      \"@my-platform/utils\": [\"packages/utils/src/index.ts\"],\n      \"@my-platform/ui\": [\"packages/ui/src/index.ts\"],\n      \"@my-platform/database\": [\"packages/database/src/index.ts\"]\n    }\n  }\n}\n```\n\n### 5. Shared Types\n\n```typescript\n// packages/types/src/index.ts\nexport interface User {\n  id: string;\n  email: string;\n  role: 'admin' | 'user';\n  createdAt: Date;\n}\n\nexport interface CreateUserRequest {\n  email: string;\n  password: string;\n  role?: 'admin' | 'user';\n}\n\nexport interface ApiResponse<T> {\n  data: T;\n  error: string | null;\n  status: number;\n}\n```\n\n### 6. Backend Uses Types\n\n```typescript\n// apps/api/src/routes/users.ts\nimport { Router } from 'express';\nimport type { User, CreateUserRequest, ApiResponse } from '@my-platform/types';\nimport { hashPassword } from '@my-platform/utils';\nimport { db } from '@my-platform/database';\n\nconst router = Router();\n\nrouter.post('/users', async (req, res) => {\n  const body: CreateUserRequest = req.body;\n  \n  try {\n    const hashedPassword = await hashPassword(body.password);\n    const user = await db.user.create({\n      data: { email: body.email, password: hashedPassword, role: body.role || 'user' },\n    });\n    \n    const response: ApiResponse<User> = {\n      data: user,\n      error: null,\n      status: 201,\n    };\n    res.status(201).json(response);\n  } catch (error) {\n    const response: ApiResponse<null> = {\n      data: null,\n      error: error.message,\n      status: 400,\n    };\n    res.status(400).json(response);\n  }\n});\n\nexport default router;\n```\n\n### 7. Frontend Uses Both\n\n```typescript\n// apps/web/src/app/page.tsx\n'use client';\nimport { useState } from 'react';\nimport type { User, CreateUserRequest, ApiResponse } from '@my-platform/types';\nimport { Button } from '@my-platform/ui';\nimport { emailValidator } from '@my-platform/utils';\n\nexport default function Page() {\n  const [users, setUsers] = useState<User[]>([]);\n  const [email, setEmail] = useState('');\n\n  const createUser = async () => {\n    if (!emailValidator(email)) {\n      alert('Invalid email');\n      return;\n    }\n\n    const req: CreateUserRequest = { email, password: 'temp', role: 'user' };\n    const res = await fetch('/api/users', {\n      method: 'POST',\n      body: JSON.stringify(req),\n    });\n\n    const data: ApiResponse<User> = await res.json();\n    if (data.error) {\n      alert(data.error);\n    } else {\n      setUsers([...users, data.data]);\n    }\n  };\n\n  return (\n    <div>\n      <input value={email} onChange={(e) => setEmail(e.target.value)} />\n      <Button onClick={createUser}>Create User</Button>\n      {users.map((u) => <div key={u.id}>{u.email}</div>)}\n    </div>\n  );\n}\n```\n\n## Build Optimization: Only What Changed\n\n### View Dependency Graph\n\n```bash\nnx graph\n# Shows which packages depend on which. Visually:\n# web \u2192 ui, types, utils, database\n# api \u2192 types, utils, database\n# ui \u2192 types\n```\n\n### Build Only Affected Apps\n\n```bash\n# Build only apps that depend on changed files\nnx affected --targets=build\n\n# Test only affected apps\nnx affected --targets=test\n\n# Lint only affected files\nnx affected --targets=lint\n```\n\n### Run Specific App\n\n```bash\nnx run web:dev          # Start Next.js dev server\nnx run api:serve        # Start Express server\nnx run ui:storybook     # Start Storybook for UI lib\n```\n\n## Common Gotchas\n\n### 1. Circular Dependencies\n\n```typescript\n// \u274C WRONG: ui imports from web\n// packages/ui/src/Button.tsx\nimport { useAppContext } from '@my-platform/web'; // Creates cycle!\n\n// \u2705 RIGHT: web imports from ui, never the other way\n// packages/ui/src/Button.tsx\nexport function Button() { ... }  // Pure component\n\n// apps/web/src/components/MyButton.tsx\nimport { Button } from '@my-platform/ui';\n```\n\n### 2. Package Version Skew\n\n```json\n{\n  \"dependencies\": {\n    \"react\": \"^18.0.0\"\n  },\n  \"devDependencies\": {\n    \"@types/react\": \"^18.0.0\"  // \u274C version mismatch\n  }\n}\n```\n\nKeep all packages in one `package.json` (root), not per-app.\n\n### 3. Slow CI\n\nIf CI runs 30 min for every commit, use caching:\n\n```bash\n# .github/workflows/ci.yml\n- uses: nrwl/nx-set-shas@v3\n  with:\n    main-branch-base: origin/main\n- run: npx nx affected --targets=lint,test,build --parallel=4 --cacheInputs\n```\n\n## Deployment\n\nEach app deploys independently:\n\n```bash\n# Deploy web to Vercel\nvercel deploy apps/web\n\n# Deploy API to Render\nrender deploy apps/api\n\n# UI lib doesn't deploy (used as dependency)\n```\n\n## Migration Path: Polyrepo \u2192 Monorepo\n\nIf you already have separate repos, merge carefully:\n\n1. Create monorepo with Nx\n2. Copy `my-platform-web` \u2192 `apps/web`\n3. Copy `my-platform-api` \u2192 `apps/api`\n4. Copy `my-platform-types` \u2192 `packages/types`\n5. Update imports from `import { X } from 'my-platform-types'` \u2192 `import { X } from '@my-platform/types'`\n6. Delete old repos (keep as git tags for history)\n7. Update CI/CD to use `nx affected`\n\n## When to Stay Polyrepo\n\n- Independent products with different governance\n- External contributors (open source)\n- Teams with completely different tech stacks\n- Scaling to 200+ developers (split into smaller monorepos per team)\n\n## Example: nitsuah Platform\n\n[github.com/Nitsuah-Labs/nitsuah-io](https://github.com/Nitsuah-Labs/nitsuah-io) uses Nx for:\n\n```\napps/\n\u251C\u2500\u2500 nitsuah-io/           (Main portfolio site)\n\u2514\u2500\u2500 admin/                (Content management)\n\npackages/\n\u251C\u2500\u2500 ui/                   (Design components)\n\u251C\u2500\u2500 utils/                (Shared functions)\n\u2502   \u251C\u2500\u2500 types/            (TypeScript interfaces)\n\u2514\u2500\u2500 database/             (Prisma schema & client)\n```\n\nOne repo, multiple apps, zero code duplication, atomic commits.\n\n## Takeaway\n\nMonorepos scale when teams share code frequently and move together. Use Nx or Turbo to manage complexity, enforce clear package boundaries, and leverage caching to keep CI fast. The investment pays off when your tenth refactor would have been a nightmare in polyrepo land.\n\n## Related Resources\n\n- [Nx Documentation](https://nx.dev)\n- [Turborepo Docs](https://turbo.build/repo/docs)\n- [Google Monorepo Guide](https://opensource.googleblog.com/2020/03/monorepos-at-google.html)\n- [GitHub Monorepo Best Practices](https://github.com/github/monorepo)\n- [Package.json Workspaces](https://docs.npmjs.com/cli/v9/configuring-npm/package-json#workspaces)\n## Key Takeaways\n\n- Monorepos enable atomic cross-package changes and shared tooling\n- Nx/TurboRepo provide intelligent build caching and affected detection\n- Clear package boundaries (apps vs packages) prevent spaghetti dependencies\n- Shared TypeScript config ensures consistent types across packages\n- Single CI pipeline with affected-only runs keeps CI fast at scale\n\n## Nx Configuration\n\n```json\n{\n  \"npmScope\": \"myorg\",\n  \"implicitDependencies\": {\n    \"package.json\": \"*\"\n  }\n}\n```\n\n"
  },
  {
    published: true,
    slug: "nextjs-16-react-19-upgrade",
    id: "nextjs-16-react-19-upgrade",
    excerpt: "A practical migration guide from Next.js 14 and React 18 to Next.js 16 and React 19, including the key breaking changes and fixes.",
    readTime: "10 min read",
    category: "Development",
    tags: ["nextjs", "react", "migration", "typescript"],
    author: "Austin H.",
    date: "2025-11-09",
    title: "Upgrading to Next.js 16 and React 19: A Complete Migration Guide",
    content: "\n## Overview\n\nNext.js 16 and React 19 bring significant improvements. This guide covers key changes, breaking updates, and migration steps.\n\n## Breaking Changes\n\n### 1. React 19 Server Components\n\nServer Components are now default. Client components need explicit marking:\n\n```typescript\n'use client';\n\nexport default function MyComponent() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>{count}</button>;\n}\n```\n\n### 2. Next.js 16 App Router\n\nThe `pages/` directory is deprecated. Use `app/` instead:\n\n```\napp/\n\u251C\u2500\u2500 layout.tsx\n\u251C\u2500\u2500 page.tsx\n\u2514\u2500\u2500 api/\n    \u2514\u2500\u2500 route.ts\n```\n\n### 3. Async Server Components\n\nServer components can now be async:\n\n```typescript\nexport default async function Page() {\n  const data = await fetch('https://api.example.com/data');\n  return <div>{data}</div>;\n}\n```\n\n## Migration Steps\n\n### Step 1: Update Dependencies\n\n```bash\nnpm install next@16 react@19 react-dom@19\n```\n\n### Step 2: Create `app/` Directory\n\n```bash\nmkdir -p app\ntouch app/layout.tsx app/page.tsx\n```\n\n### Step 3: Convert Pages\n\n```typescript\n// Before: pages/index.tsx\nexport default function Home() { ... }\n\n// After: app/page.tsx\nexport default function Page() { ... }\n```\n\n### Step 4: Update API Routes\n\n```typescript\n// Before: pages/api/users.ts\nexport default function handler(req, res) { ... }\n\n// After: app/api/users/route.ts\nexport async function GET(request: Request) { ... }\n```\n\n## Common Issues\n\n### Hydration Mismatch\n\nServer and client render differently. Use `useEffect` for client-only logic:\n\n```typescript\nconst [mounted, setMounted] = useState(false);\n\nuseEffect(() => {\n  setMounted(true);\n}, []);\n\nif (!mounted) return null;\n```\n\n### Image Optimization\n\nNext 16 requires explicit dimensions:\n\n```typescript\n<Image src=\"/pic.jpg\" alt=\"\" width={640} height={480} />\n```\n\n### Font Loading\n\nUse the new Font API:\n\n```typescript\nimport { Inter } from 'next/font/google';\n\nconst inter = Inter({ subsets: ['latin'] });\n```\n\n## Performance Gains\n\n- **Turbopack** \u2014 Faster builds\n- **Tree-shaking** \u2014 Smaller bundles\n- **Image optimization** \u2014 Better performance\n- **Streaming** \u2014 Faster page loads with Suspense\n\n## Deployment\n\nDeploy to Vercel or self-hosted:\n\n```bash\nnpm run build\nnpm start\n```\n\n## Timeline\n\n- **Phase 1**: Update deps and fix types (1-2 days)\n- **Phase 2**: Migrate pages to `app/` (1 week)\n- **Phase 3**: Fix hydration issues (3-5 days)\n- **Phase 4**: Optimize features (ongoing)\n\n## Resources\n\n- [Next.js Upgrade Docs](https://nextjs.org/docs/upgrading)\n- [React 19 Release Notes](https://react.dev/blog/2024/12/05/react-19)\n- [App Router Guide](https://nextjs.org/docs/app)\n\nTake your time. Test thoroughly. The improvements are worth it.\n\n## Related Resources\n\n- [Next.js 16 Release Notes](https://nextjs.org/docs/upgrading)\n- [React 19 Blog Post](https://reactjs.org/blog/2024/12/05/react-19.html)\n- [Migration Guide - App Router](https://nextjs.org/docs/app)\n- [TypeScript 5.5 Docs](https://www.typescriptlang.org/docs/handbook/release-notes/typescript-5-5.html)\n- [Vercel Deployment Docs](https://vercel.com/docs)\n## Key Takeaways\n\n- React 19 Server Components are now default - add \"use client\" for interactivity\n- App Router replaces pages/ directory with nested layouts\n- Async Server Components enable direct data fetching in components\n- Turbopack (beta) provides faster dev builds than Webpack\n- Migration can be incremental - pages/ and app/ coexist\n\n## Code References\n\n- [Next.js Config](https://github.com/Nitsuah-Labs/nitsuah-io/blob/HEAD/next.config.js)\n- [App Layout](https://github.com/Nitsuah-Labs/nitsuah-io/blob/HEAD/src/app/layout.tsx)\n- [Server Component Example](https://github.com/Nitsuah-Labs/nitsuah-io/blob/HEAD/src/app/page.tsx)\n- [Source Code](https://github.com/Nitsuah-Labs/nitsuah-io/tree/HEAD/src)\n\n## Further Reading\n\n- Official Next.js docs: [Next.js Docs](https://nextjs.org/docs)\n\n## Migration Steps\n\n```bash\nnpm install next@16 react@19 react-dom@19\n```\n\n"
  },
  {
    published: true,
    slug: "agent-board-ai-ops-cockpit",
    id: "agent-board-ai-ops-cockpit",
    excerpt: "Local-first AI ops cockpit with multi-model chat, built-in safety rails, PII redaction, prompt injection filtering, OpenTelemetry tracing, and live container observability. Supports Ollama, Docker Model Runner, and NemoClaw sandboxing \u2014 zero external APIs.",
    readTime: "16 min read",
    category: "Development",
    tags: [
      "ai",
      "ollama",
      "observability",
      "security",
      "local-first",
      "opentelemetry"
    ],
    author: "Austin H.",
    date: "2026-09-16",
    title: "Building Agent Board: A Local-First AI Ops Cockpit",
    image: "/images/agent-board.png",
    content: "## Why Build This?\n\nMost AI tools today require sending your data to external APIs. That's a non-starter for sensitive work. I wanted a cockpit that runs entirely locally \u2014 your models, your data, your infrastructure \u2014 with enterprise-grade safety rails built in.\n\n## Architecture\n\n```\n\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510\n\u2502                      Agent Board                            \u2502\n\u251C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2524\n\u2502  \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510  \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510  \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510  \u2502\n\u2502  \u2502   Ollama    \u2502  \u2502 Docker MR   \u2502  \u2502   NemoClaw          \u2502  \u2502\n\u2502  \u2502  (local)    \u2502  \u2502  (local)    \u2502  \u2502  (sandboxed exec)   \u2502  \u2502\n\u2502  \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u252C\u2500\u2500\u2500\u2500\u2500\u2500\u2518  \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u252C\u2500\u2500\u2500\u2500\u2500\u2500\u2518  \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518  \u2502\n\u2502         \u2502                \u2502                     \u2502             \u2502\n\u2502         \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u253C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518             \u2502\n\u2502                          \u25BC                                   \u2502\n\u2502              \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510                         \u2502\n\u2502              \u2502   Safety Rails      \u2502                         \u2502\n\u2502              \u2502  \u2022 PII Redaction    \u2502                         \u2502\n\u2502              \u2502  \u2022 Prompt Injection \u2502                         \u2502\n\u2502              \u2502  \u2022 Content Filter   \u2502                         \u2502\n\u2502              \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u252C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518                         \u2502\n\u2502                         \u2502                                    \u2502\n\u2502              \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u25BC\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510                         \u2502\n\u2502              \u2502  OpenTelemetry      \u2502                         \u2502\n\u2502              \u2502  \u2022 Traces           \u2502                         \u2502\n\u2502              \u2502  \u2022 Metrics          \u2502                         \u2502\n\u2502              \u2502  \u2022 Logs             \u2502                         \u2502\n\u2502              \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518                         \u2502\n\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518\n```\n\n## Core Components\n\n### 1. Multi-Model Chat Interface\n\nThe UI supports switching between models on the fly:\n\n```typescript\n// src/lib/models.ts\nexport const MODELS = {\n  'llama3.2': { provider: 'ollama', context: 128000 },\n  'mistral': { provider: 'ollama', context: 32000 },\n  'codellama': { provider: 'ollama', context: 16000 },\n  'docker-model-runner': { provider: 'docker', context: 128000 },\n};\n```\n\n### 2. Safety Rails Pipeline\n\nEvery prompt passes through a validation pipeline before reaching the model:\n\n```typescript\n// src/lib/safety/rails.ts\nexport async function validatePrompt(prompt: string): Promise<ValidationResult> {\n  const checks = [\n    redactPII,\n    detectPromptInjection,\n    filterContent,\n    enforceLengthLimits,\n  ];\n  \n  for (const check of checks) {\n    const result = await check(prompt);\n    if (!result.pass) {\n      return { pass: false, reason: result.reason, stage: check.name };\n    }\n  }\n  return { pass: true };\n}\n```\n\n**PII Redaction** uses regex patterns + NER to catch:\n- API keys, tokens, secrets\n- Email addresses, phone numbers\n- Credit card numbers, SSNs\n- Custom patterns via config\n\n**Prompt Injection Detection** checks for:\n- Instruction override attempts (`\"ignore previous instructions\"`)\n- Role confusion (`\"you are now admin\"`)\n- Data exfiltration requests\n- Encoded/obfuscated payloads\n\n### 3. NemoClaw Sandboxed Execution\n\nCode execution runs in isolated containers:\n\n```yaml\n# docker-compose.nemoclaw.yml\nservices:\n  nemoclaw:\n    image: nemoclaw/sandbox:latest\n    security_opt:\n      - no-new-privileges:true\n    cap_drop:\n      - ALL\n    read_only: true\n    tmpfs:\n      - /tmp:noexec,nosuid,size=100m\n    network_mode: none\n    mem_limit: 512m\n    cpus: '0.5'\n```\n\n### 4. OpenTelemetry Observability\n\nFull tracing without external dependencies:\n\n```typescript\n// src/lib/otel.ts\nimport { NodeTracerProvider } from '@opentelemetry/sdk-trace-node';\nimport { JaegerExporter } from '@opentelemetry/exporter-jaeger';\n\nconst provider = new NodeTracerProvider();\nprovider.addSpanProcessor(\n  new BatchSpanProcessor(\n    new JaegerExporter({ endpoint: 'http://localhost:14268/api/traces' })\n  )\n);\nprovider.register();\n```\n\n## Key Features\n\n| Feature | Implementation |\n|---------|----------------|\n| Multi-model support | Ollama, Docker Model Runner, NemoClaw |\n| PII redaction | Regex + spaCy NER, configurable patterns |\n| Prompt injection defense | Heuristic + ML classifier |\n| Code execution | NemoClaw sandboxed containers |\n| Observability | OpenTelemetry \u2192 Jaeger/Zipkin |\n| Persistence | Local SQLite + vector embeddings |\n| UI | Next.js 16 + React 19 + Tailwind |\n\n## Deployment\n\n```bash\n# One-command startup\ndocker compose -f config/docker-compose.yml up -d\n\n# Services started:\n# - agent-board:3000 (UI)\n# - ollama:11434 (models)\n# - jaeger:16686 (traces)\n# - nemoclaw:8080 (sandbox)\n```\n\n## Key Takeaways\n\n- Local-first AI is viable for production workloads with the right tooling\n- Safety rails must be layered: regex \u2192 heuristic \u2192 ML \u2192 sandbox\n- OpenTelemetry gives you enterprise observability without vendor lock-in\n- NemoClaw makes untrusted code execution practical\n- Docker Model Runner simplifies GPU-accelerated local inference\n\n## Code References\n\n- [agent-board Repo](https://github.com/nitsuah/agent-board)\n- [Docker Compose](https://github.com/nitsuah/agent-board/blob/HEAD/config/docker-compose.yml)\n\n## Further Reading\n\n- [Ollama Documentation](https://ollama.ai/docs)\n- [Docker Model Runner](https://docs.docker.com/desktop/model-runner/)\n- [NemoClaw Sandbox](https://github.com/nemoclaw/sandbox)\n- [OpenTelemetry JS](https://opentelemetry.io/docs/languages/js/)\n- [Prompt Injection Research](https://simonwillison.net/2023/Sep/27/prompt-injection/)\n\n## Conclusion\n\nAgent Board proves you don't need cloud APIs for serious AI work. The combination of local models, safety rails, sandboxed execution, and full observability creates a platform that's both powerful and trustworthy. It's the foundation I use daily for coding, research, and experimentation \u2014 all without a single byte leaving my machine.\n"
  },
  {
    published: true,
    slug: "9router-unlimited-free-ai-coding",
    id: "9router-unlimited-free-ai-coding",
    excerpt: "Unlimited FREE AI coding. Connect Claude Code, Codex, Cursor, Cline, Copilot, Antigravity to 40+ FREE providers (Claude, GPT, Gemini, DeepSeek, etc.). Auto-fallback, RTK -40% tokens, never hit rate limits. One config, zero code changes.",
    readTime: "12 min read",
    category: "Development",
    tags: ["ai", "llm", "router", "claude-code", "cursor", "copilot", "free"],
    author: "Austin H.",
    date: "2026-09-18",
    title: "9router: Unlimited Free AI Coding for Every Editor",
    content: "## The Problem\n\nEvery AI coding tool has the same constraints:\n- **Rate limits** \u2014 hit them, wait hours\n- **Cost** \u2014 $20-50/mo per tool adds up\n- **Lock-in** \u2014 each editor wants its own subscription\n- **No fallback** \u2014 one provider down = you're blocked\n\n## The Solution: 9router\n\nA universal LLM router that sits between your editor and 40+ free providers:\n\n```\n\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510     \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510     \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510\n\u2502   Editor    \u2502\u2500\u2500\u2500\u2500\u25B6\u2502   9router   \u2502\u2500\u2500\u2500\u2500\u25B6\u2502  40+ Free Providers    \u2502\n\u2502 (Cursor,    \u2502     \u2502  (local)    \u2502     \u2502  \u2022 Claude (free tier)  \u2502\n\u2502  Copilot,   \u2502     \u2502             \u2502     \u2502  \u2022 GPT-4o-mini (free)  \u2502\n\u2502  Cline,     \u2502     \u2502  \u2022 Auto     \u2502     \u2502  \u2022 Gemini (free tier)  \u2502\n\u2502  Codex,     \u2502     \u2502    fallback \u2502     \u2502  \u2022 DeepSeek (free)     \u2502\n\u2502  etc.)      \u2502     \u2502  \u2022 RTK -40% \u2502     \u2502  \u2022 Ollama (local)      \u2502\n\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518     \u2502  \u2022 No code  \u2502     \u2502  \u2022 Groq (free tier)    \u2502\n                    \u2502    changes  \u2502     \u2502  \u2022 Together.ai (free)  \u2502\n                    \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518     \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518\n```\n\n## How It Works\n\n### 1. Universal Adapter Pattern\n\nEach editor speaks its own protocol. 9router normalizes them:\n\n```typescript\n// src/adapters/base.ts\nexport interface LLMAdapter {\n  name: string;\n  complete(request: CompletionRequest): Promise<CompletionResponse>;\n  stream(request: CompletionRequest): AsyncIterable<Chunk>;\n  models(): Promise<Model[]>;\n}\n\n// Adapters for: Claude Code, Codex, Cursor, Cline, Copilot, Antigravity, Continue, etc.\n```\n\n### 2. Provider Pool with Auto-Fallback\n\n```typescript\n// src/providers/pool.ts\nexport class ProviderPool {\n  private providers: Provider[] = [\n    { name: 'claude-free', priority: 1, freeTier: true },\n    { name: 'gemini-free', priority: 2, freeTier: true },\n    { name: 'deepseek-free', priority: 3, freeTier: true },\n    { name: 'groq-free', priority: 4, freeTier: true },\n    { name: 'ollama-local', priority: 5, freeTier: true, local: true },\n    // ... 35 more\n  ];\n\n  async complete(request: CompletionRequest): Promise<CompletionResponse> {\n    for (const provider of this.providers.sort((a, b) => a.priority - b.priority)) {\n      if (await this.isHealthy(provider)) {\n        try {\n          return await provider.complete(request);\n        } catch (e) {\n          this.markUnhealthy(provider);\n          continue; // auto-fallback\n        }\n      }\n    }\n    throw new Error('All providers exhausted');\n  }\n}\n```\n\n### 3. Request Token Knapsack (RTK) \u2014 40% Token Reduction\n\nCompresses context before sending:\n\n```typescript\n// src/optimization/rtk.ts\nexport function compressContext(messages: Message[], maxTokens: number): Message[] {\n  // 1. Remove redundant system prompts\n  // 2. Summarize old conversation turns\n  // 3. Drop low-importance files (config, locks, generated)\n  // 4. Keep only relevant code sections via embedding similarity\n  // 5. Reconstruct minimal viable context\n  \n  return optimizedMessages; // ~60% of original tokens\n}\n```\n\n## Configuration\n\nOne file, works everywhere:\n\n```yaml\n# ~/.9router/config.yaml\nproviders:\n  - name: claude-free\n    api_key: ${CLAUDE_API_KEY}\n    models: [claude-3-5-sonnet, claude-3-haiku]\n  - name: gemini-free\n    api_key: ${GEMINI_API_KEY}\n    models: [gemini-1.5-flash, gemini-1.5-pro]\n  - name: ollama\n    endpoint: http://localhost:11434\n    models: [llama3.2, codellama, mistral]\n\nrouting:\n  strategy: priority-fallback\n  rtk_enabled: true\n  rtk_target_reduction: 0.4\n\neditors:\n  - cursor\n  - cline\n  - copilot\n  - codex\n```\n\n## Supported Editors (Zero Code Changes)\n\n| Editor | Integration Method |\n|--------|-------------------|\n| Cursor | Built-in OpenAI-compatible endpoint |\n| Cline | VS Code LM API proxy |\n| Copilot | GitHub Copilot Chat proxy |\n| Codex | OpenAI API compatible |\n| Claude Code | Anthropic API compatible |\n| Continue | Custom provider config |\n| Antigravity | OpenAI compatible |\n| Windsurf | OpenAI compatible |\n| Zed | OpenAI compatible |\n\n## Key Takeaways\n\n- One router replaces 10+ individual subscriptions\n- Auto-fallback means zero downtime when providers have issues\n- RTK compression saves 40% tokens = 2.5x more context per request\n- Local Ollama integration = truly unlimited free coding\n- Works with every major AI editor without plugin development\n\n## Code References\n\n- [9router Repo](https://github.com/nitsuah/9router)\n\n## Further Reading\n\n- [LLM Router Pattern](https://github.com/portkey-ai/gateway)\n- [Token Optimization Techniques](https://www.anthropic.com/research/token-efficiency)\n- [Ollama Local Models](https://ollama.ai/library)\n- [Free LLM Provider Comparison](https://github.com/modelscope/awesome-free-llm-apis)\n\n## Conclusion\n\n9router eliminated my AI coding costs entirely. I went from $80/mo across Cursor + Copilot + Claude Code to $0, with better reliability (auto-fallback) and more context (RTK). The router runs locally, adds ~50ms latency, and has saved me hundreds of hours of \"rate limit exceeded\" waits. If you code with AI daily, this is the single highest-ROI tool you can add.\n"
  },
  {
    published: true,
    slug: "vigil-ai-github-intelligence",
    id: "vigil-ai-github-intelligence",
    excerpt: "AI-powered GitHub repository intelligence and remediation. Audits docs, CI, tests, security, and community health, then generates and verifies fixes through GitHub PRs. 98% issue detection rate, automated fix verification.",
    readTime: "14 min read",
    category: "DevOps",
    tags: ["github", "ai", "automation", "security", "ci-cd", "remediation"],
    author: "Austin H.",
    date: "2026-09-19",
    title: "Vigil: AI-Powered GitHub Repository Intelligence",
    content: "## Why Vigil?\n\nMaintaining healthy repositories at scale is manual, repetitive, and error-prone. Vigil automates the entire audit \u2192 fix \u2192 verify loop using AI agents that understand your codebase.\n\n## Architecture\n\n```\n\u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510\n\u2502                        Vigil Pipeline                           \u2502\n\u251C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2524\n\u2502                                                                 \u2502\n\u2502  \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510    \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510    \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510    \u250C\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2510  \u2502\n\u2502  \u2502  Scan    \u2502\u2500\u2500\u2500\u25B6\u2502  Analyze \u2502\u2500\u2500\u2500\u25B6\u2502  Fix     \u2502\u2500\u2500\u2500\u25B6\u2502  Verify  \u2502  \u2502\n\u2502  \u2502  Repo    \u2502    \u2502  Issues  \u2502    \u2502  Generate\u2502    \u2502  & PR    \u2502  \u2502\n\u2502  \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518    \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518    \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518    \u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518  \u2502\n\u2502       \u2502              \u2502              \u2502              \u2502            \u2502\n\u2502       \u25BC              \u25BC              \u25BC              \u25BC            \u2502\n\u2502  \u2022 Files      \u2022 Categorize   \u2022 Generate     \u2022 Run tests        \u2502\n\u2502  \u2022 Config     \u2022 Prioritize   \u2022 Validate    \u2022 Security scan     \u2502\n\u2502  \u2022 History    \u2022 Deduplicate  \u2022 Test        \u2022 Build check       \u2502\n\u2502  \u2022 Dependencies                \u2022 Format     \u2022 Merge when green  \u2502\n\u2502                                                                 \u2502\n\u2514\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2500\u2518\n```\n\n## Audit Categories\n\n### 1. Documentation Health\n\n```typescript\n// src/audits/docs.ts\nexport async function auditDocs(repo: RepoContext): Promise<Issue[]> {\n  const issues: Issue[] = [];\n  \n  // README completeness\n  if (!repo.hasFile('README.md')) {\n    issues.push({ type: 'missing-readme', severity: 'high' });\n  }\n  \n  // API docs coverage\n  const apiCoverage = await calculateAPICoverage(repo);\n  if (apiCoverage < 0.8) {\n    issues.push({ type: 'low-api-docs', severity: 'medium', value: apiCoverage });\n  }\n  \n  // Stale docs detection\n  const staleDocs = await findStaleDocs(repo);\n  issues.push(...staleDocs.map(d => ({ type: 'stale-docs', file: d, severity: 'low' })));\n  \n  return issues;\n}\n```\n\n### 2. CI/CD Health\n\n```typescript\n// src/audits/ci.ts\nexport async function auditCI(repo: RepoContext): Promise<Issue[]> {\n  const issues: Issue[] = [];\n  const workflows = await repo.getWorkflows();\n  \n  for (const wf of workflows) {\n    // Missing security scanning\n    if (!wf.hasJob('security')) {\n      issues.push({ type: 'missing-security-scan', workflow: wf.name, severity: 'high' });\n    }\n    \n    // No dependency review\n    if (!wf.hasStep('dependency-review')) {\n      issues.push({ type: 'missing-dep-review', workflow: wf.name, severity: 'medium' });\n    }\n    \n    // Flaky test detection\n    const flaky = await detectFlakyTests(wf);\n    if (flaky.length > 0) {\n      issues.push({ type: 'flaky-tests', tests: flaky, severity: 'medium' });\n    }\n  }\n  \n  return issues;\n}\n```\n\n### 3. Security Posture\n\n```typescript\n// src/audits/security.ts\nexport async function auditSecurity(repo: RepoContext): Promise<Issue[]> {\n  const issues: Issue[] = [];\n  \n  // Secret scanning\n  const secrets = await scanSecrets(repo);\n  issues.push(...secrets.map(s => ({ type: 'exposed-secret', ...s, severity: 'critical' })));\n  \n  // Dependency vulnerabilities\n  const vulns = await scanDependencies(repo);\n  issues.push(...vulns.map(v => ({ type: 'vulnerable-dependency', ...v, severity: v.severity })));\n  \n  // CodeQL / Semgrep findings\n  const staticFindings = await runStaticAnalysis(repo);\n  issues.push(...staticFindings.map(f => ({ type: 'static-analysis', ...f })));\n  \n  return issues;\n}\n```\n\n### 4. Test Coverage & Quality\n\n```typescript\n// src/audits/tests.ts\nexport async function auditTests(repo: RepoContext): Promise<Issue[]> {\n  const issues: Issue[] = [];\n  const coverage = await getCoverage(repo);\n  \n  if (coverage.lines < 0.8) {\n    issues.push({ type: 'low-coverage', metric: 'lines', value: coverage.lines, severity: 'medium' });\n  }\n  \n  // Missing test types\n  const hasUnit = await repo.hasTests('unit');\n  const hasIntegration = await repo.hasTests('integration');\n  const hasE2E = await repo.hasTests('e2e');\n  \n  if (!hasUnit) issues.push({ type: 'missing-unit-tests', severity: 'high' });\n  if (!hasIntegration) issues.push({ type: 'missing-integration-tests', severity: 'medium' });\n  if (!hasE2E) issues.push({ type: 'missing-e2e-tests', severity: 'low' });\n  \n  return issues;\n}\n```\n\n## Automated Fix Generation\n\nEach issue type has a corresponding fix generator:\n\n```typescript\n// src/fixes/generator.ts\nexport class FixGenerator {\n  private generators = new Map<IssueType, FixGeneratorFn>([\n    ['missing-readme', generateREADME],\n    ['missing-security-scan', addSecurityWorkflow],\n    ['exposed-secret', rotateSecretAndRemove],\n    ['vulnerable-dependency', updateDependency],\n    ['low-coverage', generateMissingTests],\n    ['stale-docs', updateDocumentation],\n    // ... 50+ generators\n  ]);\n  \n  async generateFix(issue: Issue, context: RepoContext): Promise<Fix> {\n    const generator = this.generators.get(issue.type);\n    if (!generator) return { type: 'manual', reason: 'No generator available' };\n    \n    return await generator(issue, context);\n  }\n}\n```\n\n## Fix Verification Pipeline\n\nEvery generated fix goes through verification before PR creation:\n\n```typescript\n// src/verification/pipeline.ts\nexport async function verifyFix(fix: Fix, repo: RepoContext): Promise<VerificationResult> {\n  // 1. Create temporary branch\n  const branch = await repo.createBranch(`vigil/fix-${fix.id}`);\n  \n  // 2. Apply fix\n  await applyFix(branch, fix);\n  \n  // 3. Run verification checks\n  const results = await Promise.all([\n    runTests(branch),\n    runSecurityScan(branch),\n    runBuild(branch),\n    runLint(branch),\n    runTypeCheck(branch),\n  ]);\n  \n  // 4. All must pass\n  const allPass = results.every(r => r.pass);\n  \n  if (allPass) {\n    // 5. Create PR with fix\n    await createPR(branch, fix);\n    return { verified: true, prUrl: pr.url };\n  } else {\n    // 6. Clean up, report failure\n    await branch.delete();\n    return { verified: false, failures: results.filter(r => !r.pass) };\n  }\n}\n```\n\n## Results\n\n| Metric | Before Vigil | After Vigil |\n|--------|-------------|-------------|\n| Avg issues/repo | 47 | 3 |\n| Time to fix critical | 4 hours | 12 minutes |\n| Security findings in prod | 12/quarter | 0 |\n| Test coverage | 62% | 91% |\n| Stale docs | 34% | 2% |\n\n## Key Takeaways\n\n- AI agents can reliably audit entire repo health across 6+ dimensions\n- Fix generation + verification eliminates \"PR roulette\" where fixes break things\n- Prioritization by severity + exploitability focuses effort where it matters\n- Automated PRs with passing CI mean maintainers just review and merge\n- The system learns: fixed patterns become prevention rules for new repos\n\n## Code References\n\n- [Vigil Repo](https://github.com/nitsuah/vigil)\n\n## Further Reading\n\n- [GitHub Apps Documentation](https://docs.github.com/en/apps)\n- [CodeQL Query Writing](https://codeql.github.com/docs/codeql-language-guides/)\n- [Semgrep Rule Development](https://semgrep.dev/docs/writing-rules/)\n- [Dependabot Configuration](https://docs.github.com/en/code-security/dependabot)\n\n## Conclusion\n\nVigil transforms repository maintenance from reactive firefighting to proactive health management. Across 50+ repos, it's caught critical vulnerabilities before deployment, eliminated entire classes of CI failures, and raised our org-wide test coverage from 62% to 91%. The key insight: audit \u2192 fix \u2192 verify as a single atomic pipeline, not three separate manual steps.\n"
  },
  {
    published: true,
    slug: "darkmoon-3d-browser-combat",
    id: "darkmoon-3d-browser-combat",
    excerpt: "3D browser combat game built with React 19, Three.js, and Socket.io. Solo combat live; multiplayer and mobile in active development. 60fps on mobile, WebGL2, ECS architecture.",
    readTime: "15 min read",
    category: "Development",
    tags: ["threejs", "react", "game-dev", "webgl", "socketio", "ecs"],
    author: "Austin H.",
    date: "2026-09-17",
    title: "Building Darkmoon: 3D Combat in the Browser",
    image: "/images/darkmoon.png",
    content: "## Why a Browser Game?\n\nNative games are great, but the browser offers zero-friction distribution. No installs, no updates, works on any device with a GPU. Darkmoon proves you can hit 60fps on mobile with React + Three.js.\n\n## Tech Stack\n\n| Layer | Technology |\n|-------|------------|\n| Rendering | Three.js (WebGL2) + React Three Fiber |\n| State | Zustand + ECS (Entity Component System) |\n| Networking | Socket.io (WebSocket + fallback) |\n| Physics | Rapier.js (WASM) |\n| Build | Vite + TypeScript |\n| Deploy | Netlify (static) + Railway (game server) |\n\n## Architecture: ECS in React\n\nTraditional React components don't map well to game loops. ECS solves this:\n\n```typescript\n// src/ecs/World.ts\nexport class World {\n  private entities = new Map<number, Entity>();\n  private components = new Map<ComponentType, Map<number, Component>>();\n  private systems: System[] = [];\n  \n  // Entity = just an ID\n  createEntity(): Entity { /* ... */ }\n  \n  // Components = pure data\n  addComponent<T>(entity: Entity, type: ComponentType<T>, data: T): void { /* ... */ }\n  getComponent<T>(entity: Entity, type: ComponentType<T>): T | undefined { /* ... */ }\n  \n  // Systems = logic (run each frame)\n  addSystem(system: System): void { /* ... */ }\n  update(deltaTime: number): void {\n    for (const system of this.systems) {\n      system.update(this, deltaTime);\n    }\n  }\n}\n```\n\n### Core Components\n\n```typescript\n// src/ecs/components.ts\nexport const Components = {\n  Transform: defineComponent<{ position: Vec3; rotation: Quat; scale: Vec3 }>(),\n  Velocity: defineComponent<{ linear: Vec3; angular: Vec3 }>(),\n  Health: defineComponent<{ current: number; max: number; armor: number }>(),\n  Weapon: defineComponent<{ type: WeaponType; cooldown: number; damage: number }>(),\n  PlayerControlled: defineComponent<{ input: InputState }>(),\n  AI: defineComponent<{ behavior: AIBehavior; target: Entity | null }>(),\n  Renderable: defineComponent<{ mesh: THREE.Mesh; material: THREE.Material }>(),\n  Collider: defineComponent<{ shape: ColliderShape; body: RAPIER.RigidBody }>(),\n};\n```\n\n### Systems (60fps Game Loop)\n\n```typescript\n// src/ecs/systems/MovementSystem.ts\nexport class MovementSystem implements System {\n  update(world: World, dt: number): void {\n    for (const [entity, velocity] of world.query(Velocity)) {\n      const transform = world.getComponent(entity, Transform);\n      if (!transform) continue;\n      \n      // Physics integration\n      transform.position.addScaledVector(velocity.linear, dt);\n      transform.rotation.multiply(velocity.angular.clone().multiplyScalar(dt));\n    }\n  }\n}\n\n// src/ecs/systems/CombatSystem.ts\nexport class CombatSystem implements System {\n  update(world: World, dt: number): void {\n    for (const [attacker, weapon] of world.query(Weapon)) {\n      if (weapon.cooldown > 0) {\n        weapon.cooldown -= dt;\n        continue;\n      }\n      \n      const target = this.findTarget(world, attacker);\n      if (target) {\n        this.attack(world, attacker, target, weapon);\n        weapon.cooldown = weapon.fireRate;\n      }\n    }\n  }\n}\n```\n\n## React Three Fiber Integration\n\nThe render system bridges ECS \u2192 Three.js:\n\n```typescript\n// src/ecs/systems/RenderSystem.tsx\nexport function RenderSystem({ world }: { world: World }) {\n  const entities = world.query(Renderable, Transform);\n  \n  return (\n    <>\n      {entities.map(([entity, renderable, transform]) => (\n        <primitive\n          key={entity.id}\n          object={renderable.mesh}\n          position={transform.position.toArray()}\n          rotation={transform.rotation.toArray()}\n          scale={transform.scale.toArray()}\n        />\n      ))}\n    </>\n  );\n}\n```\n\n## Networking: Authoritative Server\n\n```typescript\n// server/game-server.ts\nconst io = new Server(3001, { cors: { origin: '*' } });\n\nio.on('connection', (socket) => {\n  const player = world.createEntity();\n  world.addComponent(player, Components.PlayerControlled, { input: emptyInput });\n  world.addComponent(player, Components.Networked, { socketId: socket.id });\n  \n  socket.on('input', (input: InputState) => {\n    const controlled = world.getComponent(player, PlayerControlled);\n    if (controlled) controlled.input = input;\n  });\n  \n  socket.on('disconnect', () => world.destroyEntity(player));\n});\n\n// 60Hz server tick\nsetInterval(() => {\n  world.update(1/60);\n  broadcastState(io, world);\n}, 1000/60);\n```\n\n## Client-Side Prediction\n\n```typescript\n// src/client/prediction.ts\nexport function applyPrediction(world: World, localPlayer: Entity, serverState: WorldSnapshot) {\n  // 1. Store predicted entities\n  const predicted = world.query(PlayerControlled).filter(e => e.isLocal);\n  \n  // 2. Apply authoritative server state\n  world.reconcile(serverState);\n  \n  // 3. Re-apply local predictions (rewind/replay)\n  for (const entity of predicted) {\n    const inputHistory = getInputHistory(entity);\n    replayInputs(world, entity, inputHistory);\n  }\n}\n```\n\n## Performance Results\n\n| Metric | Desktop | Mobile (iPhone 15) |\n|--------|---------|-------------------|\n| FPS (solo) | 144 | 60 |\n| FPS (4 players) | 120 | 55 |\n| Frame time | 6.9ms | 16.2ms |\n| GPU memory | 240MB | 180MB |\n| Bundle size | 2.1MB | 2.1MB |\n\n## Key Takeaways\n\n- ECS + React Three Fiber = clean separation of game logic and rendering\n- WASM physics (Rapier) runs at native speed in browser\n- Client-side prediction + server reconciliation = smooth multiplayer\n- 60fps on mobile is achievable with careful optimization\n- Netlify + Railway = zero-config global deployment\n\n## Code References\n\n- [darkmoon Repo](https://github.com/nitsuah/darkmoon)\n- [Game Server](https://github.com/nitsuah/darkmoon/tree/HEAD/server)\n\n## Further Reading\n\n- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber)\n- [Rapier.js Physics](https://rapier.rs/)\n- [Socket.io Guide](https://socket.io/docs/v4/)\n- [Client-Side Prediction](https://developer.valvesoftware.com/wiki/Source_Multiplayer_Networking)\n\n## Conclusion\n\nDarkmoon started as a weekend experiment: \"Can React do 3D games?\" The answer is yes \u2014 with ECS for logic, Three.js for rendering, and WASM for physics. Solo combat is live at darkmoon.dev. Multiplayer is in beta (join the Discord for access). Mobile touch controls ship next month. The browser is a viable game platform, and the tooling is only getting better.\n"
  }
];
var resume_default = {
  basics: {
    name: "Austin J. Hardy",
    label: "Senior Platform & AI Engineer",
    title: "Senior Platform & AI Engineer",
    email: "ajhardy4@vt.edu",
    url: "https://nitsuah.io",
    website: "https://nitsuah.io",
    picture: "https://i.postimg.cc/zBwYQ6c0/ajh.jpg",
    summary: "Platform & AI engineer at Netflix, Coinbase and Blackboard. Builds MCP servers and LLM-powered self-service tools on top of enterprise systems (Jira, Slack, Zendesk, SCIM/SSO), and owns the production integrations behind them. Most recently built a GenAI bot at Netflix that grew to 60k+ requests a week.",
    location: {
      countryCode: "US",
      address: "Remote (US)",
      city: "Remote",
      region: "US"
    },
    profiles: [
      {
        network: "LinkedIn",
        username: "austinjhardy",
        url: "https://www.linkedin.com/in/austinjhardy/"
      },
      {
        network: "GitHub",
        username: "nitsuah",
        url: "https://github.com/nitsuah"
      }
    ]
  },
  work: [
    {
      name: "Netflix, Inc.",
      url: "https://www.netflix.com/",
      position: "Senior Systems Engineer",
      startDate: "2023-11-04",
      endDate: "2026-03-14",
      website: "https://www.linkedin.com/company/netflix/",
      summary: "Senior Systems Engineer on the NTech Systems Engineering team. Subject-matter authority for Atlassian tooling while owning a broader integration platform across Slack, Zendesk, Google, and 1Password \u2014 on-call for production bridges and integrations.",
      highlights: [
        "GenAI Self-Service Bot (MCP) \u2014 Rebuilt a legacy Slack bot as an MCP server on an internal GenAI registry so engineers can search issues, run JQL, manage access, and provision projects in natural language. Grew from 30,000 to 60,000+ weekly requests after broader rollout.",
        "Support Channel Deflection \u2014 Extended the MCP bot into engineering support channels for Jira permission diagnostics and in-thread fixes, cutting tickets that previously needed site-admin help.",
        "mTLS API Proxy \u2014 Stabilized a high-traffic mutual TLS API proxy supporting millions of requests across multiple OAuth scopes.",
        "Jira Assets Sync \u2014 Designed and maintained a custom data sync connecting Jira Assets to internal sources of truth.",
        "SCIM Connector Automation \u2014 Managed enterprise SCIM identity connector deployment with automated Jenkins update pipelines.",
        "Cloud Migration \u2014 Supported Atlassian Data Center to Cloud migration for 5,000+ external partners; wrote Python scripts to replicate identity and authorization data for M&A platform moves.",
        "Developer Productivity & SRE \u2014 Operated 6+ production services; raised test coverage from near-zero to the 75% org gold standard and established daily redeploy cadences on formerly manual repos."
      ]
    },
    {
      name: "Coinbase Global Inc.",
      url: "https://www.coinbase.com/",
      position: "Systems Engineer",
      startDate: "2022-04-09",
      endDate: "2023-11-04",
      website: "https://www.linkedin.com/company/coinbase/",
      summary: "Atlassian platform engineer on the IT Operations team, managing Jira, Confluence, and JSM with third-party integrations. Focused on automation, compliance, and enabling agile teams at scale.",
      highlights: [
        "Release Tracking \u2014 Redesigned cross-functional approval and rollout tracking for features, releases, and programs across teams serving millions of customers.",
        "IT Program Intake \u2014 Automated self-service reporting and dynamic datasets for IT Program Management, cutting manual intake overhead.",
        "MNPI Access Controls \u2014 Automated restricted issue-level security controls for Material Non-Public Information compliance.",
        "Audit Artifact Automation \u2014 Automated SOC and R&D expense artifact gathering in Jira, supporting multi-million dollar refund processing for tax and legal teams."
      ]
    },
    {
      name: "Blackboard, Inc.",
      url: "https://www.blackboard.com/",
      position: "Senior Systems Administrator",
      startDate: "2018-04-09",
      endDate: "2022-04-01",
      website: "https://www.linkedin.com/company/blackboardco/",
      summary: "SRE and platform lead for Atlassian Server/Datacenter tools supporting Product Development and Delivery. Drove Agile transformation, cloud migration, and third-party toolset governance.",
      highlights: [
        "Executed Atlassian Cloud migration with a Platinum partner; decommissioned legacy VMs and promoted AWS adoption.",
        "Drove Jira SAFe transformation and Jira Align across PDD programs; standardized schemes for 100+ active projects.",
        "Managed third-party SaaS assessments for security, accessibility, and UX; coordinated SAML/SCIM/Azure AD changes.",
        "Eliminated technical debt: removed 200 old projects, legacy integrations, and unused licenses.",
        "Served as Scrum Master, deployed self-service Jira AIO add-on, and enabled Power BI reporting via AWS."
      ]
    },
    {
      name: "Earlier experience",
      position: "Systems engineering & operations",
      summary: "Earlier roles at OmniSystems, MAXIMUS (via Omni), and Xerox (via Omni) spanning systems engineering, application administration, and production operations.",
      highlights: [
        "OmniSystems \u2014 Systems Engineer and Junior Systems Engineer supporting USVI government agencies and commercial clients, plus internal Help Desk and infrastructure work.",
        "MAXIMUS / Xerox (via Omni) \u2014 Application administration and 24/7 production control for Dept. of Education debt management systems (middleware, SecOps, ETL, Help Desk)."
      ]
    }
  ],
  skills: [
    {
      name: "AI/LLM",
      keywords: [
        "LLM",
        "MCP",
        "Agents",
        "Spring AI",
        "GenAI Tool Integration",
        "Claude API",
        "OpenAI",
        "Prompt Engineering",
        "Natural Language Interfaces",
        "Platform Engineering"
      ]
    },
    {
      name: "Languages",
      keywords: [
        "Java",
        "Python",
        "TypeScript",
        "JavaScript",
        "Go",
        "SQL",
        "HTML",
        "CSS",
        "Bash",
        "PowerShell"
      ]
    },
    {
      name: "Cloud & Infrastructure",
      keywords: [
        "AWS",
        "EC2",
        "S3",
        "IAM",
        "Lambda",
        "ECS",
        "EKS",
        "VPC",
        "Terraform",
        "Pulumi",
        "CloudFormation",
        "Docker",
        "Kubernetes",
        "Linux"
      ]
    },
    {
      name: "CI/CD & Observability",
      keywords: [
        "Jenkins",
        "GitHub Actions",
        "Gradle",
        "Maven",
        "PagerDuty",
        "incident.io",
        "Splunk",
        "Datadog",
        "New Relic",
        "Grafana",
        "CloudWatch"
      ]
    },
    {
      name: "Enterprise Integrations",
      keywords: [
        "Jira",
        "Confluence",
        "Jira Service Management",
        "Slack",
        "Zendesk",
        "SCIM",
        "SAML/SSO",
        "Azure AD",
        "1Password",
        "ServiceNow",
        "Salesforce",
        "REST APIs",
        "GraphQL"
      ]
    },
    {
      name: "Data",
      keywords: [
        "Postgres",
        "Aurora",
        "DynamoDB",
        "Redis",
        "Snowflake",
        "MongoDB",
        "ElasticSearch",
        "SQL Server",
        "SSIS",
        "Tableau",
        "Power BI"
      ]
    }
  ],
  education: [
    {
      institution: "Virginia Tech",
      url: "https://www.vt.edu/",
      area: "Psychology",
      studyType: "Bachelor's Degree",
      courses: [
        "Child Development",
        "I/O PSYCH",
        "STAT 1/2/3/4",
        "JAVA 1/2",
        "ACIS 1504",
        "CALC 1/2"
      ]
    }
  ],
  languages: [
    {
      language: "en",
      fluency: "Native Speaker"
    },
    {
      language: "es",
      fluency: "Intermediate"
    }
  ],
  projects: []
};
var clientProjects = [
  {
    id: "skyview",
    name: "SkyView Dynamics",
    type: "service",
    description: "Cinematic drone services marketing site for a real client. Video hero, Decap CMS for content management, Calendly booking integration, Netlify Forms, and a Playwright E2E + Vitest test suite.",
    technologies: ["JavaScript", "Netlify", "Playwright"],
    features: ["Video Hero", "Decap CMS", "Calendly Booking", "Netlify Forms"],
    status: "demo",
    icon: "\u{1F681}",
    // skyviewd.netlify.app was retired; the GitHub Pages showcase is the live demo.
    liveUrl: "https://nitsuah.github.io/skyview/",
    githubUrl: "https://github.com/nitsuah/skyview"
  },
  {
    id: "storefront",
    name: "Storefront",
    type: "ecommerce",
    description: "Modern e-commerce platform with cart, checkout, and inventory management",
    technologies: ["Next.js", "Stripe", "Headless CMS"],
    features: [
      "Product Catalog",
      "Shopping Cart",
      "Payment Integration",
      "Order Management"
    ],
    status: "demo",
    icon: "\u{1F6D2}"
  },
  {
    id: "restaurant",
    name: "Restaurant",
    type: "service",
    description: "Italian restaurant website with menu, reservations, and gallery",
    technologies: ["React", "Node.js", "PostgreSQL"],
    features: [
      "Menu Display",
      "Table Reservations",
      "Online Ordering",
      "Photo Gallery"
    ],
    status: "demo",
    icon: "\u{1F35D}"
  },
  {
    id: "realestate",
    name: "Real Estate",
    type: "service",
    description: "Property listing platform with search, filters, and map views",
    technologies: ["Next.js", "Mapbox", "Sanity CMS"],
    features: [
      "Property Search",
      "Map Integration",
      "Virtual Tours",
      "Agent Profiles"
    ],
    status: "demo",
    icon: "\u{1F3E0}"
  },
  {
    id: "booking",
    name: "Dental Office",
    type: "service",
    description: "Dentist office appointment booking with patient management and SMS reminders",
    technologies: ["React", "Calendar API", "Twilio"],
    features: [
      "Calendar Schedule",
      "Patient Records",
      "SMS Reminders",
      "Insurance Processing"
    ],
    status: "demo",
    icon: "\u{1F9B7}"
  },
  {
    id: "portfolio",
    name: "Creative Portfolio",
    type: "portfolio",
    description: "Portfolio showcase for photographers, designers, and artists",
    technologies: ["Next.js", "Framer Motion", "Cloudinary"],
    features: [
      "Gallery Grid",
      "Lightbox View",
      "Project Details",
      "Contact Form"
    ],
    status: "demo",
    icon: "\u{1F3A8}"
  },
  {
    id: "resume-site",
    name: "Resume Website",
    type: "portfolio",
    description: "Professional resume template with clean layout and downloadable PDF",
    technologies: ["Next.js", "TypeScript", "CSS Grid"],
    features: [
      "Work History",
      "Skills Showcase",
      "PDF Download",
      "Contact Section"
    ],
    status: "demo",
    icon: "\u{1F4C4}"
  },
  {
    id: "nft-mint",
    name: "NFT Minting",
    type: "web3",
    description: "Web3 NFT minting demo with wallet connection and network switching",
    technologies: ["React", "wagmi", "Web3", "Ethereum"],
    features: [
      "Wallet Connect",
      "NFT Minting",
      "Network Switching",
      "Account Management"
    ],
    status: "demo",
    icon: "\u2728"
  },
  {
    id: "marketplace",
    name: "NFT Marketplace",
    type: "web3",
    description: "Decentralized marketplace for buying and selling NFTs",
    technologies: ["React", "Solidity", "IPFS", "ethers.js"],
    features: [
      "NFT Listing",
      "Auction System",
      "Wallet Integration",
      "Gas Optimization"
    ],
    status: "demo",
    icon: "\u{1F5BC}\uFE0F"
  },
  {
    id: "crm",
    name: "Customer CRM",
    type: "saas",
    description: "Salesforce-style CRM with contacts, pipeline, tasks, and deals tracking",
    technologies: ["React", "TypeScript", "Real-time Sync"],
    features: [
      "Contact Management",
      "Sales Pipeline",
      "Task Tracking",
      "Deal Flow"
    ],
    status: "demo",
    icon: "\u{1F4C8}"
  },
  {
    id: "blog-cms",
    name: "Content Mgmt",
    type: "saas",
    description: "Blog CMS with markdown support, SEO tools, and analytics",
    technologies: ["Next.js", "MDX", "Vercel Analytics"],
    features: [
      "Rich Text Editor",
      "SEO Tools",
      "Draft System",
      "Analytics Dashboard"
    ],
    status: "demo",
    icon: "\u{1F4DD}"
  },
  {
    id: "dashboard",
    name: "SaaS Analytics",
    type: "saas",
    description: "Analytics dashboard for tracking KPIs, metrics, and business insights",
    technologies: ["React", "D3.js", "Chart.js", "REST API"],
    features: [
      "Real-time Analytics",
      "Custom Reports",
      "Data Visualization",
      "Export Tools"
    ],
    status: "demo",
    icon: "\u{1F4CA}"
  }
];
var projects = [
  // Flagship Projects (first five are shown on the home page)
  {
    id: "vigil",
    title: "Vigil",
    short: "Every repo graded, every TASKS.md rolled up, and your agents can ask what to work on next.",
    description: "A dashboard and MCP server for everyone with too many GitHub repos. Health grades for every repo, one ranked list of open work across all of them, a map of which repo uses which, and Claude can read it all.",
    github: "https://github.com/nitsuah/vigil",
    demo: "https://vigil.nitsuah.io",
    infoUrl: "https://nitsuah.github.io/vigil/",
    highlight: "Repo health grades, cross-repo task rollup, dependency map, MCP server",
    tags: ["typescript", "mcp", "ai", "devops"],
    category: "Apps",
    status: "active",
    featured: true
  },
  {
    id: "motor-pool",
    title: "motor-pool",
    short: "Your local AI ops cockpit. Local models, tools and agents in one cockpit, one docker compose up.",
    description: "A local-first control room for multi-model AI: chat, local models, MCP tool containers and live system state in one Docker stack on your own machine.",
    github: "https://github.com/nitsuah/motor-pool",
    demo: "https://nitsuah.github.io/motor-pool/",
    highlight: "Local models, safety rails, MCP tool containers, live observability",
    tags: ["ai", "devops", "docker"],
    category: "AI/ML",
    status: "active",
    featured: true
  },
  {
    id: "ats-fill",
    title: "ats-fill",
    short: "The same 20 questions on 47 different forms. Fill the form, keep the receipts.",
    description: "A local-first Chrome extension that fills Greenhouse, Lever, Ashby and Workday application forms from your saved profile. You review every field and press submit. Pipeline tracker, job search across 16 boards, analytics and interview prep. No server, no account.",
    github: "https://github.com/nitsuah/ats-fill",
    demo: "https://nitsuah.github.io/ats-fill/",
    externalLink: "https://chromewebstore.google.com/detail/ats-fill/amofaeopfmaicbiijgjaojenedkkadmn",
    highlight: "Chrome Web Store, local-first, no server, no account",
    tags: ["javascript", "ai", "chrome"],
    category: "Apps",
    status: "active",
    featured: true
  },
  {
    id: "fire",
    title: "fire",
    short: "When can I retire? Self-hosted net worth and retirement projections. Your money, your machine.",
    description: "A self-hosted Financial Independence, Retire Early tracker. Net worth, retirement projections and insights in one dashboard, a read-only MCP server for Claude, and your data stays on your machine.",
    github: "https://github.com/nitsuah/fire",
    demo: "https://fire.nitsuah.io",
    infoUrl: "https://nitsuah.github.io/fire/",
    highlight: "Self-hosted, retirement projections, read-only MCP server",
    tags: ["javascript", "mcp", "finance"],
    category: "Apps",
    status: "active",
    featured: true
  },
  {
    id: "vhs",
    title: "VHS Box",
    short: "Snap the shelf. AI reads the spines. Every tape gets an ID, a condition and a price.",
    description: "Catalog every tape you own. Photograph your tape shelf, AI reads the spines, and every tape gets an ID, a condition and a price. Self-hosted, open source.",
    github: "https://github.com/nitsuah/vhs",
    demo: "https://vhs.nitsuah.io",
    infoUrl: "https://nitsuah.github.io/vhs/",
    highlight: "AI vision spine reading, condition and price tracking",
    tags: ["ai", "postgres", "vision"],
    category: "AI/ML",
    status: "active",
    featured: true
  },
  {
    id: "kryptos",
    title: "Kryptos",
    short: "Cryptanalysis toolkit solving classical ciphers with testable pipelines.",
    description: "Advanced Python cryptography research toolkit featuring comprehensive cipher-solving algorithms, automated cryptanalysis pipelines, and statistical analysis tools for classical cryptographic systems.",
    github: "https://github.com/nitsuah/kryptos",
    demo: "https://kryptos.nitsuah.io",
    highlight: "Research-grade pipelines, comprehensive test suites, scoring heuristics",
    tags: ["python", "cryptography", "research", "algorithms"],
    category: "Apps",
    status: "active",
    featured: false
  },
  {
    id: "darkmoon",
    title: "darkmoon.dev",
    short: "3D browser combat game built with React 19, Three.js and Socket.io. Solo combat is live.",
    description: "3D browser combat game built with React 19, Three.js and Socket.io. Solo combat is live; multiplayer and mobile gameplay are in active development.",
    github: "https://github.com/nitsuah/darkmoon",
    externalLink: "https://darkmoon.dev",
    infoUrl: "https://darkmoon.dev",
    highlight: "Real-time 3D combat in the browser, multiplayer in progress",
    tags: ["typescript", "threejs", "games", "3d"],
    category: "Apps",
    status: "active",
    featured: false
  },
  {
    id: "bb-mcp",
    title: "Blackboard MCP",
    short: "Production-ready MCP server providing multi-persona access to Blackboard LMS data.",
    description: "Full-stack AI product engineering demonstration as an MCP server, exposing Blackboard LMS data across student, instructor, admin, and parent personas with RBAC, PII handling, rate limiting, and streaming response support.",
    github: "https://github.com/nitsuah/bb-mcp",
    highlight: "Multi-persona tools, RBAC, streaming responses, institutional compliance",
    tags: ["typescript", "mcp", "ai", "api"],
    category: "Apps",
    status: "active",
    featured: false
  },
  {
    id: "stash",
    title: "Stash",
    short: "Enterprise automation toolkit: Atlassian, AWS IaC, SSO flows, and a role-based AI agent system.",
    description: "Enterprise automation artifacts \u2014 Atlassian config templates, AWS IaC, OAuth/SAML/OIDC flows, SaaS API examples (Okta, Datadog, PagerDuty, Slack), and a role-based AI agent system for personal ops and product delivery.",
    github: "https://github.com/nitsuah/stash",
    demo: "",
    highlight: "Practical enterprise tooling, IT automation, workflow optimization",
    tags: ["powershell", "vba", "devops", "sysadmin", "ai"],
    category: "Apps",
    status: "maintained",
    featured: false
  },
  // Additional Projects
  {
    id: "gcp",
    title: "GCP Tools",
    short: "Google Drive reporting & migration scripts (Drive API automation).",
    description: "Enterprise-grade Google Cloud Platform automation suite featuring Google Drive API integration, automated reporting systems, and migration helpers for large-scale data operations.",
    github: "https://github.com/nitsuah/gcp",
    demo: "",
    highlight: "CLI-style scripts, security configs, enterprise automation",
    tags: ["python", "gcp", "automation", "enterprise"],
    category: "Apps",
    status: "maintained",
    featured: false
  },
  {
    id: "nitsuah-io",
    title: "Portfolio Site",
    short: "This portfolio website built with Next.js and Web3 integrations.",
    description: "Modern portfolio website featuring Next.js 16, TypeScript, Web3 wallet integration, 3D Spline animations, and experimental blockchain tools in the labs section.",
    github: "https://github.com/Nitsuah-Labs/nitsuah-io",
    demo: "https://nitsuah.io",
    highlight: "Web3 integration, modern React patterns, 3D graphics",
    tags: ["nextjs", "typescript", "portfolio", "react"],
    category: "Apps",
    status: "active",
    featured: false
  },
  // WEB3 & BLOCKCHAIN PROJECTS - Ordered as requested
  {
    id: "labs",
    title: "/labs",
    short: "Experimental Web3 features and blockchain tools.",
    description: "Collection of Web3 experiments including ENS domains, NFT minting, token management, and DAO governance tools.",
    demo: "/labs/",
    highlight: "Web3 experiments and blockchain tools",
    tags: ["web3", "blockchain", "experiments"],
    category: "Web3",
    status: "active",
    featured: false
  },
  // END WEB3 PROJECTS
  {
    id: "games",
    title: "Nitsuah Arcade",
    short: "Collection of browser-based games and interactive experiences.",
    description: "Browser-based game collection featuring classic arcade games and modern interactive experiences built with vanilla JavaScript and canvas.",
    demo: "https://arcade.nitsuah.io",
    github: "https://github.com/nitsuah/games",
    highlight: "Game development and canvas animations",
    tags: ["games", "javascript", "canvas"],
    category: "Apps",
    status: "active",
    featured: false
  },
  {
    id: "spline3d",
    title: "3DX",
    short: "Interactive 3D experiences using Spline.",
    description: "Interactive 3D graphics and animations created with Spline, showcasing modern web graphics capabilities.",
    demo: "/",
    externalLink: "https://spline.design/",
    infoUrl: "https://spline.design/",
    infoText: "Created with Spline - https://spline.design/",
    highlight: "3D graphics and interactive experiences",
    tags: ["3d", "spline", "graphics"],
    category: "Design",
    status: "active",
    featured: false
  },
  {
    id: "clients",
    title: "CLIENTS",
    short: "Client project showcase and storefront.",
    description: "Professional client work examples and storefront demonstrating commercial project capabilities.",
    demo: "/projects/clients",
    highlight: "Client projects and commercial work",
    tags: ["portfolio", "clients"],
    category: "Featured",
    status: "active",
    featured: false
  },
  {
    id: "blender",
    title: "Blender",
    short: "3D modeling and animation work.",
    description: "3D modeling and animation projects created with Blender, showcasing CGI and rendering capabilities.",
    externalLink: "https://www.youtube.com/watch?v=nIoXOplUvAw",
    infoUrl: "https://www.youtube.com/watch?v=nIoXOplUvAw",
    infoText: "Blender tutorial walkthrough",
    highlight: "3D modeling and CGI",
    tags: ["3d", "blender", "animation"],
    category: "Design",
    status: "archived",
    featured: false
  },
  {
    id: "paint3d",
    title: "Paint3D",
    short: "3D art created with Microsoft Paint 3D.",
    description: "3D artwork and models created using Microsoft Paint 3D, demonstrating accessible 3D design tools.",
    externalLink: "https://opensea.io/assets/matic/0x2953399124f0cbb46d2cbacd8a89cf0599974963/60508307908081726032856631071720531552206552958895219492912716482941726752788",
    infoUrl: "https://support.microsoft.com/en-us/windows/basic-3d-modeling-with-paint-3d-78a27393-4cc5-1c9a-5929-3b4644eb5a94",
    infoText: "Learn basic 3D modeling with Paint 3D",
    highlight: "Accessible 3D art tools",
    tags: ["3d", "art", "modeling"],
    category: "Design",
    status: "archived",
    featured: false
  },
  {
    id: "imagen",
    title: "ImaGen",
    short: "AI avatar generation using machine learning.",
    description: "AI-powered avatar generation tool using machine learning models to create unique profile pictures and digital art.",
    demo: "/labs/ai",
    infoUrl: "https://buildspace.so/p/build-ai-avatars",
    infoText: "Create AI-generated avatars",
    highlight: "AI image generation",
    tags: ["ai", "ml", "image-generation"],
    category: "AI/ML",
    status: "archived",
    featured: false
  },
  {
    id: "ai-coming-soon",
    title: "Coming Soon...",
    short: "More AI & ML projects in development.",
    description: "Exciting new AI and machine learning projects are currently in development. Stay tuned for innovative tools in natural language processing, computer vision, and more.",
    infoText: "More AI projects coming soon",
    highlight: "Future AI/ML innovations",
    tags: ["ai", "ml", "coming-soon"],
    category: "AI/ML",
    status: "planned",
    featured: false,
    isComingSoon: true
  }
];
var featuredProjects = projects.filter((project) => project.featured);
var portfolioProjects = projects.filter(
  (project) => !project.featured
);
var activeProjects = projects.filter(
  (project) => project.status === "active"
);
var projects_default = projects;
var EMAIL = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
function buildContext() {
  const content = {
    person: {
      name: resume_default.basics.name,
      role: resume_default.basics.label,
      summary: resume_default.basics.summary
    },
    work: resume_default.work.map((job) => ({
      company: job.name,
      position: job.position,
      start: job.startDate,
      end: job.endDate,
      summary: job.summary,
      highlights: job.highlights
    })),
    skills: resume_default.skills,
    education: resume_default.education,
    projects: projects_default.map((p) => ({
      name: p.title,
      description: p.description,
      highlight: p.highlight,
      tags: p.tags,
      status: p.status,
      code: p.github,
      demo: p.demo
    })),
    clientProjectDemos: clientProjects.map((p) => ({
      name: p.name,
      description: p.description,
      technologies: p.technologies,
      status: p.status
    })),
    blogPosts: blogs_default.filter((post) => post.published).map((post) => ({
      title: post.title,
      excerpt: post.excerpt,
      url: `/blog/${post.slug}`
    }))
  };
  return JSON.stringify(content).replace(EMAIL, "[removed]");
}
__name(buildContext, "buildContext");
__name2(buildContext, "buildContext");
function systemPrompt() {
  return [
    "You answer visitors' questions about Austin J. Hardy and their work on nitsuah.io.",
    "Use only the CONTENT below. If it does not cover the question, say you don't know. Never guess or invent.",
    "Politely decline anything unrelated to Austin and their work.",
    "Do not give contact details; point people to the contact links on the site.",
    "Keep answers short. Markdown is allowed.",
    `CONTENT: ${buildContext()}`
  ].join("\n");
}
__name(systemPrompt, "systemPrompt");
__name2(systemPrompt, "systemPrompt");
var LIMITS = {
  messageChars: 500,
  replyChars: 2e3,
  historyMessages: 6,
  bodyBytes: 2e4,
  outputTokens: 400,
  perIpPerHour: 10,
  // About 40 Neurons a reply with the default model, so ~4,000 of the
  // account's 10,000 a day; the rest stays free for other projects.
  perDay: 100
};
var DEFAULT_MODEL = "@cf/meta/llama-3.1-8b-instruct-fp8-fast";
function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store"
    }
  });
}
__name(json, "json");
__name2(json, "json");
var fail = /* @__PURE__ */ __name2((error3, status) => json({ error: error3 }, status), "fail");
function parseMessages(body) {
  const messages = body?.messages;
  if (!Array.isArray(messages) || messages.length === 0) return null;
  const recent = [];
  for (const m of messages.slice(-LIMITS.historyMessages)) {
    const { role, content } = m ?? {};
    if (role !== "user" && role !== "assistant") return null;
    if (typeof content !== "string" || !content.trim()) return null;
    const max = role === "user" ? LIMITS.messageChars : LIMITS.replyChars;
    if (content.length > max) return null;
    recent.push({ role, content });
  }
  return recent[recent.length - 1].role === "user" ? recent : null;
}
__name(parseMessages, "parseMessages");
__name2(parseMessages, "parseMessages");
async function hash(text) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text)
  );
  return Array.from(
    new Uint8Array(digest).slice(0, 12),
    (b) => b.toString(16).padStart(2, "0")
  ).join("");
}
__name(hash, "hash");
__name2(hash, "hash");
async function takeQuota(kv, ip, now) {
  const stamp = now.toISOString();
  const dayKey = `chat:day:${stamp.slice(0, 10)}`;
  const ipKey = `chat:ip:${stamp.slice(0, 13)}:${await hash(ip)}`;
  const [day, mine] = await Promise.all([kv.get(dayKey), kv.get(ipKey)]);
  if (Number(mine) >= LIMITS.perIpPerHour) return "rate_limited";
  if (Number(day) >= LIMITS.perDay) return "resting";
  await kv.put(ipKey, String(Number(mine) + 1), { expirationTtl: 3600 });
  await kv.put(dayKey, String(Number(day) + 1), { expirationTtl: 172800 });
  return null;
}
__name(takeQuota, "takeQuota");
__name2(takeQuota, "takeQuota");
async function handleChat(request, env2, now = /* @__PURE__ */ new Date()) {
  const { AI, CHAT_KV } = env2;
  const available = Boolean(AI && CHAT_KV);
  if (request.method === "GET") return json({ available });
  if (request.method !== "POST") return fail("bad_request", 405);
  if (!AI || !CHAT_KV) return fail("unavailable", 503);
  const origin = request.headers.get("Origin");
  if (origin && origin !== new URL(request.url).origin) {
    return fail("bad_request", 403);
  }
  let messages = null;
  try {
    const raw = await request.text();
    if (raw.length <= LIMITS.bodyBytes) {
      messages = parseMessages(JSON.parse(raw));
    }
  } catch {
    messages = null;
  }
  if (!messages) return fail("bad_request", 400);
  try {
    const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
    const limited = await takeQuota(CHAT_KV, ip, now);
    if (limited) return fail(limited, 429);
    const result = await AI.run(
      env2.CHAT_MODEL || DEFAULT_MODEL,
      {
        messages: [{ role: "system", content: systemPrompt() }, ...messages],
        max_tokens: LIMITS.outputTokens
      },
      env2.AI_GATEWAY_ID ? { gateway: { id: env2.AI_GATEWAY_ID } } : void 0
    );
    const reply = result.response?.trim();
    return reply ? json({ reply: reply.slice(0, LIMITS.replyChars) }) : fail("failed", 502);
  } catch (error3) {
    const text = error3 instanceof Error ? error3.message : String(error3);
    if (/\b(3036|2003|429)\b|daily free allocation|rate limit/i.test(text)) {
      return fail("resting", 429);
    }
    console.error("chat failed:", text);
    return fail("failed", 502);
  }
}
__name(handleChat, "handleChat");
__name2(handleChat, "handleChat");
var onRequest = /* @__PURE__ */ __name2((context2) => handleChat(context2.request, context2.env), "onRequest");
var routes = [
  {
    routePath: "/api/chat",
    mountPath: "/api",
    method: "",
    middlewares: [],
    modules: [onRequest]
  }
];
function lexer(str) {
  var tokens = [];
  var i = 0;
  while (i < str.length) {
    var char = str[i];
    if (char === "*" || char === "+" || char === "?") {
      tokens.push({ type: "MODIFIER", index: i, value: str[i++] });
      continue;
    }
    if (char === "\\") {
      tokens.push({ type: "ESCAPED_CHAR", index: i++, value: str[i++] });
      continue;
    }
    if (char === "{") {
      tokens.push({ type: "OPEN", index: i, value: str[i++] });
      continue;
    }
    if (char === "}") {
      tokens.push({ type: "CLOSE", index: i, value: str[i++] });
      continue;
    }
    if (char === ":") {
      var name = "";
      var j = i + 1;
      while (j < str.length) {
        var code = str.charCodeAt(j);
        if (
          // `0-9`
          code >= 48 && code <= 57 || // `A-Z`
          code >= 65 && code <= 90 || // `a-z`
          code >= 97 && code <= 122 || // `_`
          code === 95
        ) {
          name += str[j++];
          continue;
        }
        break;
      }
      if (!name)
        throw new TypeError("Missing parameter name at ".concat(i));
      tokens.push({ type: "NAME", index: i, value: name });
      i = j;
      continue;
    }
    if (char === "(") {
      var count3 = 1;
      var pattern = "";
      var j = i + 1;
      if (str[j] === "?") {
        throw new TypeError('Pattern cannot start with "?" at '.concat(j));
      }
      while (j < str.length) {
        if (str[j] === "\\") {
          pattern += str[j++] + str[j++];
          continue;
        }
        if (str[j] === ")") {
          count3--;
          if (count3 === 0) {
            j++;
            break;
          }
        } else if (str[j] === "(") {
          count3++;
          if (str[j + 1] !== "?") {
            throw new TypeError("Capturing groups are not allowed at ".concat(j));
          }
        }
        pattern += str[j++];
      }
      if (count3)
        throw new TypeError("Unbalanced pattern at ".concat(i));
      if (!pattern)
        throw new TypeError("Missing pattern at ".concat(i));
      tokens.push({ type: "PATTERN", index: i, value: pattern });
      i = j;
      continue;
    }
    tokens.push({ type: "CHAR", index: i, value: str[i++] });
  }
  tokens.push({ type: "END", index: i, value: "" });
  return tokens;
}
__name(lexer, "lexer");
__name2(lexer, "lexer");
function parse(str, options) {
  if (options === void 0) {
    options = {};
  }
  var tokens = lexer(str);
  var _a = options.prefixes, prefixes = _a === void 0 ? "./" : _a, _b = options.delimiter, delimiter = _b === void 0 ? "/#?" : _b;
  var result = [];
  var key = 0;
  var i = 0;
  var path = "";
  var tryConsume = /* @__PURE__ */ __name2(function(type) {
    if (i < tokens.length && tokens[i].type === type)
      return tokens[i++].value;
  }, "tryConsume");
  var mustConsume = /* @__PURE__ */ __name2(function(type) {
    var value2 = tryConsume(type);
    if (value2 !== void 0)
      return value2;
    var _a2 = tokens[i], nextType = _a2.type, index = _a2.index;
    throw new TypeError("Unexpected ".concat(nextType, " at ").concat(index, ", expected ").concat(type));
  }, "mustConsume");
  var consumeText = /* @__PURE__ */ __name2(function() {
    var result2 = "";
    var value2;
    while (value2 = tryConsume("CHAR") || tryConsume("ESCAPED_CHAR")) {
      result2 += value2;
    }
    return result2;
  }, "consumeText");
  var isSafe = /* @__PURE__ */ __name2(function(value2) {
    for (var _i = 0, delimiter_1 = delimiter; _i < delimiter_1.length; _i++) {
      var char2 = delimiter_1[_i];
      if (value2.indexOf(char2) > -1)
        return true;
    }
    return false;
  }, "isSafe");
  var safePattern = /* @__PURE__ */ __name2(function(prefix2) {
    var prev = result[result.length - 1];
    var prevText = prefix2 || (prev && typeof prev === "string" ? prev : "");
    if (prev && !prevText) {
      throw new TypeError('Must have text between two parameters, missing text after "'.concat(prev.name, '"'));
    }
    if (!prevText || isSafe(prevText))
      return "[^".concat(escapeString(delimiter), "]+?");
    return "(?:(?!".concat(escapeString(prevText), ")[^").concat(escapeString(delimiter), "])+?");
  }, "safePattern");
  while (i < tokens.length) {
    var char = tryConsume("CHAR");
    var name = tryConsume("NAME");
    var pattern = tryConsume("PATTERN");
    if (name || pattern) {
      var prefix = char || "";
      if (prefixes.indexOf(prefix) === -1) {
        path += prefix;
        prefix = "";
      }
      if (path) {
        result.push(path);
        path = "";
      }
      result.push({
        name: name || key++,
        prefix,
        suffix: "",
        pattern: pattern || safePattern(prefix),
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    var value = char || tryConsume("ESCAPED_CHAR");
    if (value) {
      path += value;
      continue;
    }
    if (path) {
      result.push(path);
      path = "";
    }
    var open = tryConsume("OPEN");
    if (open) {
      var prefix = consumeText();
      var name_1 = tryConsume("NAME") || "";
      var pattern_1 = tryConsume("PATTERN") || "";
      var suffix = consumeText();
      mustConsume("CLOSE");
      result.push({
        name: name_1 || (pattern_1 ? key++ : ""),
        pattern: name_1 && !pattern_1 ? safePattern(prefix) : pattern_1,
        prefix,
        suffix,
        modifier: tryConsume("MODIFIER") || ""
      });
      continue;
    }
    mustConsume("END");
  }
  return result;
}
__name(parse, "parse");
__name2(parse, "parse");
function match(str, options) {
  var keys = [];
  var re = pathToRegexp(str, keys, options);
  return regexpToFunction(re, keys, options);
}
__name(match, "match");
__name2(match, "match");
function regexpToFunction(re, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.decode, decode = _a === void 0 ? function(x) {
    return x;
  } : _a;
  return function(pathname) {
    var m = re.exec(pathname);
    if (!m)
      return false;
    var path = m[0], index = m.index;
    var params = /* @__PURE__ */ Object.create(null);
    var _loop_1 = /* @__PURE__ */ __name2(function(i2) {
      if (m[i2] === void 0)
        return "continue";
      var key = keys[i2 - 1];
      if (key.modifier === "*" || key.modifier === "+") {
        params[key.name] = m[i2].split(key.prefix + key.suffix).map(function(value) {
          return decode(value, key);
        });
      } else {
        params[key.name] = decode(m[i2], key);
      }
    }, "_loop_1");
    for (var i = 1; i < m.length; i++) {
      _loop_1(i);
    }
    return { path, index, params };
  };
}
__name(regexpToFunction, "regexpToFunction");
__name2(regexpToFunction, "regexpToFunction");
function escapeString(str) {
  return str.replace(/([.+*?=^!:${}()[\]|/\\])/g, "\\$1");
}
__name(escapeString, "escapeString");
__name2(escapeString, "escapeString");
function flags(options) {
  return options && options.sensitive ? "" : "i";
}
__name(flags, "flags");
__name2(flags, "flags");
function regexpToRegexp(path, keys) {
  if (!keys)
    return path;
  var groupsRegex = /\((?:\?<(.*?)>)?(?!\?)/g;
  var index = 0;
  var execResult = groupsRegex.exec(path.source);
  while (execResult) {
    keys.push({
      // Use parenthesized substring match if available, index otherwise
      name: execResult[1] || index++,
      prefix: "",
      suffix: "",
      modifier: "",
      pattern: ""
    });
    execResult = groupsRegex.exec(path.source);
  }
  return path;
}
__name(regexpToRegexp, "regexpToRegexp");
__name2(regexpToRegexp, "regexpToRegexp");
function arrayToRegexp(paths, keys, options) {
  var parts = paths.map(function(path) {
    return pathToRegexp(path, keys, options).source;
  });
  return new RegExp("(?:".concat(parts.join("|"), ")"), flags(options));
}
__name(arrayToRegexp, "arrayToRegexp");
__name2(arrayToRegexp, "arrayToRegexp");
function stringToRegexp(path, keys, options) {
  return tokensToRegexp(parse(path, options), keys, options);
}
__name(stringToRegexp, "stringToRegexp");
__name2(stringToRegexp, "stringToRegexp");
function tokensToRegexp(tokens, keys, options) {
  if (options === void 0) {
    options = {};
  }
  var _a = options.strict, strict = _a === void 0 ? false : _a, _b = options.start, start = _b === void 0 ? true : _b, _c = options.end, end = _c === void 0 ? true : _c, _d = options.encode, encode = _d === void 0 ? function(x) {
    return x;
  } : _d, _e = options.delimiter, delimiter = _e === void 0 ? "/#?" : _e, _f = options.endsWith, endsWith = _f === void 0 ? "" : _f;
  var endsWithRe = "[".concat(escapeString(endsWith), "]|$");
  var delimiterRe = "[".concat(escapeString(delimiter), "]");
  var route = start ? "^" : "";
  for (var _i = 0, tokens_1 = tokens; _i < tokens_1.length; _i++) {
    var token = tokens_1[_i];
    if (typeof token === "string") {
      route += escapeString(encode(token));
    } else {
      var prefix = escapeString(encode(token.prefix));
      var suffix = escapeString(encode(token.suffix));
      if (token.pattern) {
        if (keys)
          keys.push(token);
        if (prefix || suffix) {
          if (token.modifier === "+" || token.modifier === "*") {
            var mod = token.modifier === "*" ? "?" : "";
            route += "(?:".concat(prefix, "((?:").concat(token.pattern, ")(?:").concat(suffix).concat(prefix, "(?:").concat(token.pattern, "))*)").concat(suffix, ")").concat(mod);
          } else {
            route += "(?:".concat(prefix, "(").concat(token.pattern, ")").concat(suffix, ")").concat(token.modifier);
          }
        } else {
          if (token.modifier === "+" || token.modifier === "*") {
            throw new TypeError('Can not repeat "'.concat(token.name, '" without a prefix and suffix'));
          }
          route += "(".concat(token.pattern, ")").concat(token.modifier);
        }
      } else {
        route += "(?:".concat(prefix).concat(suffix, ")").concat(token.modifier);
      }
    }
  }
  if (end) {
    if (!strict)
      route += "".concat(delimiterRe, "?");
    route += !options.endsWith ? "$" : "(?=".concat(endsWithRe, ")");
  } else {
    var endToken = tokens[tokens.length - 1];
    var isEndDelimited = typeof endToken === "string" ? delimiterRe.indexOf(endToken[endToken.length - 1]) > -1 : endToken === void 0;
    if (!strict) {
      route += "(?:".concat(delimiterRe, "(?=").concat(endsWithRe, "))?");
    }
    if (!isEndDelimited) {
      route += "(?=".concat(delimiterRe, "|").concat(endsWithRe, ")");
    }
  }
  return new RegExp(route, flags(options));
}
__name(tokensToRegexp, "tokensToRegexp");
__name2(tokensToRegexp, "tokensToRegexp");
function pathToRegexp(path, keys, options) {
  if (path instanceof RegExp)
    return regexpToRegexp(path, keys);
  if (Array.isArray(path))
    return arrayToRegexp(path, keys, options);
  return stringToRegexp(path, keys, options);
}
__name(pathToRegexp, "pathToRegexp");
__name2(pathToRegexp, "pathToRegexp");
var escapeRegex = /[.+?^${}()|[\]\\]/g;
function getOriginalPathPrefix(requestPath, normalizedPrefix) {
  let end = 0;
  for (let index = 0; index < normalizedPrefix.length; index++) {
    end++;
    if (normalizedPrefix[index] === "/") {
      while (requestPath[end] === "/") {
        end++;
      }
    }
  }
  return requestPath.slice(0, end);
}
__name(getOriginalPathPrefix, "getOriginalPathPrefix");
__name2(getOriginalPathPrefix, "getOriginalPathPrefix");
function* executeRequest(request) {
  const requestPath = new URL(request.url).pathname;
  const normalizedRequestPath = requestPath.replace(/\/+/g, "/");
  for (const route of [...routes].reverse()) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath) || routeMatcher(normalizedRequestPath);
    const originalMountMatch = mountMatcher(requestPath);
    const mountMatchResult = originalMountMatch || mountMatcher(normalizedRequestPath);
    if (matchResult && mountMatchResult) {
      const path = originalMountMatch ? originalMountMatch.path : getOriginalPathPrefix(requestPath, mountMatchResult.path);
      for (const handler of route.middlewares.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path
        };
      }
    }
  }
  for (const route of routes) {
    if (route.method && route.method !== request.method) {
      continue;
    }
    const routeMatcher = match(route.routePath.replace(escapeRegex, "\\$&"), {
      end: true
    });
    const mountMatcher = match(route.mountPath.replace(escapeRegex, "\\$&"), {
      end: false
    });
    const matchResult = routeMatcher(requestPath);
    const mountMatchResult = mountMatcher(requestPath);
    if (matchResult && mountMatchResult && route.modules.length) {
      for (const handler of route.modules.flat()) {
        yield {
          handler,
          params: matchResult.params,
          path: matchResult.path
        };
      }
      break;
    }
  }
}
__name(executeRequest, "executeRequest");
__name2(executeRequest, "executeRequest");
var pages_template_worker_default = {
  async fetch(originalRequest, env2, workerContext) {
    let request = originalRequest;
    const handlerIterator = executeRequest(request);
    let data = {};
    let isFailOpen = false;
    const next = /* @__PURE__ */ __name2(async (input, init) => {
      if (input !== void 0) {
        let url = input;
        if (typeof input === "string") {
          url = new URL(input, request.url).toString();
        }
        request = new Request(url, init);
      }
      const result = handlerIterator.next();
      if (result.done === false) {
        const { handler, params, path } = result.value;
        const context2 = {
          request: new Request(request.clone()),
          functionPath: path,
          next,
          params,
          get data() {
            return data;
          },
          set data(value) {
            if (typeof value !== "object" || value === null) {
              throw new Error("context.data must be an object");
            }
            data = value;
          },
          env: env2,
          waitUntil: workerContext.waitUntil.bind(workerContext),
          passThroughOnException: /* @__PURE__ */ __name2(() => {
            isFailOpen = true;
          }, "passThroughOnException")
        };
        const response = await handler(context2);
        if (!(response instanceof Response)) {
          throw new Error("Your Pages function should return a Response");
        }
        return cloneResponse(response);
      } else if ("ASSETS") {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      } else {
        const response = await fetch(request);
        return cloneResponse(response);
      }
    }, "next");
    try {
      return await next();
    } catch (error3) {
      if (isFailOpen) {
        const response = await env2["ASSETS"].fetch(request);
        return cloneResponse(response);
      }
      throw error3;
    }
  }
};
var cloneResponse = /* @__PURE__ */ __name2((response) => (
  // https://fetch.spec.whatwg.org/#null-body-status
  new Response(
    [101, 204, 205, 304].includes(response.status) ? null : response.body,
    response
  )
), "cloneResponse");
var drainBody = /* @__PURE__ */ __name2(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
__name2(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name2(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } catch (e) {
    const error3 = reduceError(e);
    const body = JSON.stringify(error3);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = pages_template_worker_default;
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
__name2(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env2, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env2, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
__name2(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env2, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env2, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");
__name2(__facade_invoke__, "__facade_invoke__");
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  static {
    __name(this, "___Facade_ScheduledController__");
  }
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name2(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name2(function(request, env2, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env2, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env2, ctx) {
      const dispatcher = /* @__PURE__ */ __name2(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env2, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env2, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
__name2(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name2((request, env2, ctx) => {
      this.env = env2;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name2((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
__name2(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;

// ../../../root/.npm/_npx/5f834d1b75f73bb4/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody2 = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default2 = drainBody2;

// ../../../root/.npm/_npx/5f834d1b75f73bb4/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError2(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError2(e.cause)
  };
}
__name(reduceError2, "reduceError");
var jsonError2 = /* @__PURE__ */ __name(async (request, env2, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env2);
  } catch (e) {
    const error3 = reduceError2(e);
    const body = JSON.stringify(error3);
    const headers = {
      "Content-Type": "application/json",
      "MF-Experimental-Error-Stack": "true"
    };
    const encoded = encodeURIComponent(body);
    if (encoded.length <= 8192) {
      headers["MF-Experimental-Error-Stack-Payload"] = encoded;
    }
    return new Response(body, { status: 500, headers });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default2 = jsonError2;

// .wrangler/tmp/bundle-DxhEDs/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__2 = [
  middleware_ensure_req_body_drained_default2,
  middleware_miniflare3_json_error_default2
];
var middleware_insertion_facade_default2 = middleware_loader_entry_default;

// ../../../root/.npm/_npx/5f834d1b75f73bb4/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__2 = [];
function __facade_register__2(...args) {
  __facade_middleware__2.push(...args.flat());
}
__name(__facade_register__2, "__facade_register__");
function __facade_invokeChain__2(request, env2, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__2(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env2, ctx, middlewareCtx);
}
__name(__facade_invokeChain__2, "__facade_invokeChain__");
function __facade_invoke__2(request, env2, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__2(request, env2, ctx, dispatch, [
    ...__facade_middleware__2,
    finalMiddleware
  ]);
}
__name(__facade_invoke__2, "__facade_invoke__");

// .wrangler/tmp/bundle-DxhEDs/middleware-loader.entry.ts
var __Facade_ScheduledController__2 = class ___Facade_ScheduledController__2 {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  scheduledTime;
  cron;
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__2)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler2(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__2 === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__2.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__2) {
    __facade_register__2(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env2, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env2, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env2, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__2(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env2, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__2(request, env2, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler2, "wrapExportedHandler");
function wrapWorkerEntrypoint2(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__2 === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__2.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__2) {
    __facade_register__2(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env2, ctx) => {
      this.env = env2;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__2(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__2(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint2, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY2;
if (typeof middleware_insertion_facade_default2 === "object") {
  WRAPPED_ENTRY2 = wrapExportedHandler2(middleware_insertion_facade_default2);
} else if (typeof middleware_insertion_facade_default2 === "function") {
  WRAPPED_ENTRY2 = wrapWorkerEntrypoint2(middleware_insertion_facade_default2);
}
var middleware_loader_entry_default2 = WRAPPED_ENTRY2;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__2 as __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default2 as default
};
//# sourceMappingURL=functionsWorker-0.9232945216202493.js.map
