/**
 * 智联招聘 (zhaopin.com) — minimal selectors + robust fallback.
 */
(function (global) {
  const C = global.JdExtractorCommon;
  const PLATFORM = "zhilian";

  function match(url) {
    const u = url || location.href;
    return (
      /zhaopin\.com\/jobdetail\//i.test(u) ||
      /jobs\.zhaopin\.com\//i.test(u) ||
      /m\.zhaopin\.com\/jobs?\//i.test(u)
    );
  }

  function extract() {
    const job_id = C.idFromUrl([
      /\/jobdetail\/([^/?#.]+)/i,
      /\/jobs?\/([^/?#.]+)/i,
    ]);

    const title = C.firstText([
      ".job-summary__title",
      ".summary-plane__title",
      "[class*='job-name']",
      "[class*='jobName']",
      "h1",
    ]);
    const company = C.firstText([
      ".company__title",
      ".summary-plane__company",
      "[class*='company-name']",
      "[class*='companyName'] a",
      "[class*='companyName']",
      "a[href*='company']",
    ]);
    const salary = C.firstText([
      ".summary-plane__salary",
      "[class*='job-salary']",
      "[class*='salary']",
    ]);
    const city = C.firstText([
      ".summary-plane__info span",
      "[class*='job-address']",
      "[class*='workCity']",
    ]);

    let jd_body = "";
    const desc = document.querySelector(
      ".describtion__detail-content, .description__detail-content, [class*='describtion'], [class*='job-detail'], [class*='jobDetail']"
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
  global.JdExtractors.zhilian = { platform: PLATFORM, match, extract };
})(typeof window !== "undefined" ? window : globalThis);
