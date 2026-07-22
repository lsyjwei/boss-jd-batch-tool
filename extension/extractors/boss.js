/**
 * BOSS 直聘 (zhipin.com) job detail extractor.
 */
(function (global) {
  const C = global.JdExtractorCommon;
  const FIELD_RE = /(job_name|job_salary|company|job_id)\s*:\s*['"]([^'"]*)['"]/g;
  const PLATFORM = "boss";

  function parseJobInfoFromScripts() {
    const info = {};
    for (const script of document.querySelectorAll("script")) {
      const text = script.textContent || "";
      if (!text.includes("_jobInfo")) continue;
      const block = text.match(/var\s+_jobInfo\s*=\s*\{([^}]+)\}/);
      if (!block) continue;
      let m;
      const re = new RegExp(FIELD_RE.source, "g");
      while ((m = re.exec(block[1])) !== null) {
        info[m[1]] = m[2];
      }
      if (info.job_name) break;
    }
    return info;
  }

  function extractJdBody() {
    for (const section of document.querySelectorAll(".job-detail-section")) {
      if (
        section.querySelector(".job-detail-company, .more-job-section, .security-box")
      ) {
        continue;
      }
      const el = section.querySelector(".job-sec-text");
      if (!el) continue;
      const clone = el.cloneNode(true);
      clone.querySelectorAll("br").forEach((br) => br.replaceWith("\n"));
      const t = clone.textContent.replace(/\n{3,}/g, "\n\n").trim();
      if (t.includes("职位描述") || t.length > 80) return t;
    }
    return "";
  }

  function match(url) {
    return /zhipin\.com\/job_detail\//i.test(url || location.href);
  }

  function extract() {
    try {
      const info = parseJobInfoFromScripts();
      const title =
        info.job_name ||
        C.textFrom(document.querySelector(".name h1")) ||
        document.querySelector(".name h1")?.getAttribute("title") ||
        "";
      const salary =
        info.job_salary ||
        C.textFrom(document.querySelector(".name .salary, span.salary"));
      const company =
        info.company ||
        document.querySelector(".sider-company a[title]")?.getAttribute("title") ||
        C.textFrom(document.querySelector(".detail-op .info")).split("\n")[0] ||
        "";
      const city = C.textFrom(document.querySelector(".text-city"));
      const experience = C.textFrom(
        document.querySelector(".text-experiece, .text-experience")
      );
      const degree = C.textFrom(document.querySelector(".text-degree"));
      const canonical =
        document.querySelector('link[rel="canonical"]')?.href || "";
      const source_url = canonical || window.location.href.split("?")[0];

      return C.normalizeJob(
        {
          job_id: info.job_id || "",
          title,
          company,
          salary,
          jd_body: extractJdBody(),
          source_url,
          location: city,
          experience,
          degree,
        },
        PLATFORM
      );
    } catch (_) {
      return C.normalizeJob(C.fallbackExtract(PLATFORM), PLATFORM);
    }
  }

  global.JdExtractors = global.JdExtractors || {};
  global.JdExtractors.boss = { platform: PLATFORM, match, extract };
})(typeof window !== "undefined" ? window : globalThis);
