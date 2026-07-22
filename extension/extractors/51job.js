/**
 * 前程无忧 (51job.com) — minimal selectors + robust fallback.
 */
(function (global) {
  const C = global.JdExtractorCommon;
  const PLATFORM = "51job";

  function match(url) {
    const u = url || location.href;
    return (
      /jobs\.51job\.com\//i.test(u) ||
      /51job\.com\/.*\.html/i.test(u) ||
      /51job\.com\/job/i.test(u) ||
      /[?&]jobid=/i.test(u)
    );
  }

  function extract() {
    const job_id = C.idFromUrl([
      /\/(\d+)\.html/i,
      /[?&]jobid=(\d+)/i,
      /[?&]jobId=(\d+)/i,
    ]);

    const title = C.firstText([
      ".cn h1",
      ".tHeader h1",
      "[class*='job-name']",
      "[class*='jobName']",
      "h1",
    ]);
    const company = C.firstText([
      ".cname a",
      ".com_name",
      "[class*='company-name']",
      "[class*='companyName']",
      ".tHeader .cname",
    ]);
    const salary = C.firstText([
      ".cn strong",
      ".tHeader strong",
      "[class*='salary']",
    ]);
    const city = C.firstText([
      ".ltype",
      ".msg.ltype",
      "[class*='job-address']",
      "[class*='workCity']",
    ]);

    let jd_body = "";
    const desc = document.querySelector(
      ".bmsg.job_msg, .job_msg, [class*='job-detail'], [class*='jobDetail'], [class*='job-sec']"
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
  global.JdExtractors["51job"] = { platform: PLATFORM, match, extract };
})(typeof window !== "undefined" ? window : globalThis);
