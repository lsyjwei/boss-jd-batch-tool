/**
 * Shell: detect platform → dispatch to site extractor → unified job JSON.
 * Exposes BossJdExtractor for backward compatibility with content.js.
 */
(function (global) {
  const C = global.JdExtractorCommon;
  const registry = global.JdExtractors || {};

  const ORDER = ["boss", "zhilian", "51job", "liepin"];

  function detectPlatform(url) {
    const href = url || location.href;
    for (const key of ORDER) {
      const ext = registry[key];
      if (ext && ext.match(href)) return key;
    }
    return null;
  }

  function extractJobFromPage() {
    const platform = detectPlatform();
    if (!platform) {
      throw new Error(
        "未识别站点。请打开 BOSS / 智联 / 前程无忧 / 猎聘 的职位详情页"
      );
    }
    const ext = registry[platform];
    const job = ext.extract();
    if (!job.platform) job.platform = platform;
    return job;
  }

  function isSupportedDetailPage(url) {
    return detectPlatform(url || location.href) != null;
  }

  const api = {
    extractJobFromPage,
    jobKey: C.jobKey,
    detectPlatform,
    isSupportedDetailPage,
  };

  global.JdCollector = api;
  /** @deprecated use JdCollector — kept for content.js compatibility */
  global.BossJdExtractor = api;
})(typeof window !== "undefined" ? window : globalThis);
