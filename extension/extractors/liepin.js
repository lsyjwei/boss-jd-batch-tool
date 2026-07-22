/**
 * 猎聘 (liepin.com) — minimal selectors + robust fallback.
 */
(function (global) {
  const C = global.JdExtractorCommon;
  const PLATFORM = "liepin";

  function match(url) {
    const u = url || location.href;
    return /liepin\.com\/job\//i.test(u);
  }

  function extract() {
    const job_id = C.idFromUrl([/\/job\/(\d+)/i]);

    const title = C.firstText([
      ".job-title",
      ".job-apply-content .name",
      "[class*='job-title']",
      "[class*='jobTitle']",
      "h1",
    ]);
    const company = C.firstText([
      ".company-name",
      ".company-info-name",
      "[class*='company-name']",
      "[class*='companyName']",
      "a[href*='/company/']",
    ]);
    const salary = C.firstText([
      ".job-salary",
      ".salary",
      "[class*='job-salary']",
      "[class*='salary']",
    ]);
    const city = C.firstText([
      ".job-address",
      "[class*='job-address']",
      "[class*='workCity']",
      ".ellipsis-1",
    ]);

    let jd_body = "";
    const desc = document.querySelector(
      ".job-intro-container, .job-description, [class*='job-intro'], [class*='jobIntro'], [class*='job-detail'], [class*='jobDetail']"
    );
    if (desc) {
      const clone = desc.cloneNode(true);
      clone.querySelectorAll("br").forEach((br) => br.replaceWith("\n"));
      jd_body = (clone.textContent || "").replace(/\n{3,}/g, "\n\n").trim();
    }

    return C.normalizeJob(
      {
        job_id,
        title,
        company,
        salary,
        jd_body,
        source_url: window.location.href,
        location: city,
      },
      PLATFORM
    );
  }

  global.JdExtractors = global.JdExtractors || {};
  global.JdExtractors.liepin = { platform: PLATFORM, match, extract };
})(typeof window !== "undefined" ? window : globalThis);
