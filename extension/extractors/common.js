/**
 * Shared helpers for platform extractors.
 * Fallback when site-specific selectors fail: title + meta + body text + URL.
 */
(function (global) {
  function textFrom(el) {
    return el ? (el.textContent || "").trim() : "";
  }

  function firstText(selectors) {
    for (const sel of selectors) {
      const el = document.querySelector(sel);
      const t = textFrom(el);
      if (t) return t;
    }
    return "";
  }

  function metaContent(names) {
    for (const name of names) {
      const el =
        document.querySelector(`meta[property="${name}"]`) ||
        document.querySelector(`meta[name="${name}"]`);
      const c = el?.getAttribute("content")?.trim();
      if (c) return c;
    }
    return "";
  }

  function cleanUrl(url) {
    try {
      const u = new URL(url || location.href);
      u.hash = "";
      return u.toString().replace(/\?$/, "");
    } catch (_) {
      return (url || location.href).split("#")[0];
    }
  }

  function bodyTextBlock(minLen) {
    minLen = minLen || 80;
    const candidates = [
      "article",
      "[class*='job-detail']",
      "[class*='jobDetail']",
      "[class*='job-desc']",
      "[class*='jobDesc']",
      "[class*='description']",
      "[class*='job-sec']",
      "main",
      "#root",
    ];
    for (const sel of candidates) {
      for (const el of document.querySelectorAll(sel)) {
        const clone = el.cloneNode(true);
        clone
          .querySelectorAll("script,style,nav,footer,header,noscript")
          .forEach((n) => n.remove());
        clone.querySelectorAll("br").forEach((br) => br.replaceWith("\n"));
        const t = (clone.textContent || "")
          .replace(/\n{3,}/g, "\n\n")
          .replace(/[ \t]+\n/g, "\n")
          .trim();
        if (t.length >= minLen) return t.slice(0, 20000);
      }
    }
    const body = document.body?.innerText?.trim() || "";
    return body.slice(0, 20000);
  }

  /**
   * Robust fallback when DOM selectors are unknown or page is SPA-hydrated oddly.
   */
  function fallbackExtract(platform) {
    const ogTitle = metaContent(["og:title", "twitter:title"]);
    const docTitle = (document.title || "").replace(
      /\s*[-_|·].*(智联|前程|猎聘|BOSS|直聘|招聘).*$/i,
      ""
    ).trim();
    const title = ogTitle || docTitle || firstText(["h1", "h2"]);
    const description =
      metaContent(["og:description", "description", "twitter:description"]) ||
      bodyTextBlock(40);
    const canonical =
      document.querySelector('link[rel="canonical"]')?.href || location.href;

    return {
      platform,
      job_id: "",
      title: title || "未命名岗位",
      company: "",
      salary: "",
      jd_body: description,
      source_url: cleanUrl(canonical),
      location: "",
      collected_at: new Date().toISOString(),
    };
  }

  function normalizeJob(partial, platform) {
    const fb = fallbackExtract(platform);
    const job = {
      platform,
      job_id: partial.job_id || fb.job_id || "",
      title: (partial.title || fb.title || "").trim(),
      company: (partial.company || fb.company || "").trim(),
      salary: (partial.salary || fb.salary || "").trim(),
      jd_body: (partial.jd_body || fb.jd_body || "").trim(),
      source_url: cleanUrl(partial.source_url || fb.source_url),
      location: (partial.location || fb.location || "").trim(),
      collected_at: partial.collected_at || new Date().toISOString(),
    };
    if (partial.experience) job.experience = partial.experience;
    if (partial.degree) job.degree = partial.degree;
    if (!job.title) {
      throw new Error("未识别到岗位标题，请确认已打开职位详情页");
    }
    return job;
  }

  function jobKey(job) {
    return (
      (job.platform ? job.platform + ":" : "") +
      (job.job_id || job.source_url || `${job.title}|${job.company}`)
    );
  }

  function idFromUrl(patterns) {
    const href = location.href;
    for (const re of patterns) {
      const m = href.match(re);
      if (m && m[1]) return m[1];
    }
    return "";
  }

  global.JdExtractorCommon = {
    textFrom,
    firstText,
    metaContent,
    cleanUrl,
    bodyTextBlock,
    fallbackExtract,
    normalizeJob,
    jobKey,
    idFromUrl,
  };
})(typeof window !== "undefined" ? window : globalThis);
