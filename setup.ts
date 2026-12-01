// setup.ts — shared test bootstrap, loaded via bunfig [test] preload before the
// suite. Loads env defaults + registers fixtures; the build-info cache warm-up
// (env/toolchain metadata, CI identity fingerprint, .build-cache write +
// publish) lives in test-utils/build-info.ts so this shim stays minimal.
// Best-effort: any failure is swallowed so the test suite never breaks.
import "./test-utils/build-info";
export {};
