export default {
  async fetch(request, env, ctx) {
    const FALLBACK_URL = "https://insti-maintenance.pages.dev/";

    try {
      const response = await fetch(request, {
        cf: { connectTimeoutMs: 5000 }  // note: it's milliseconds, not seconds
      });

      if (response.status >= 500) {
        return fetchFallback(FALLBACK_URL);
      }

      return response;

    } catch (error) {
      return fetchFallback(FALLBACK_URL);
    }
  }
};

async function fetchFallback(url) {
  const fallback = await fetch(url);
  // Return with 503 so search engines don't index the maintenance page
  return new Response(fallback.body, {
    status: 503,
    headers: {
      "Content-Type": "text/html;charset=UTF-8",
      "Retry-After": "120",  // hint to crawlers to try again in 2 mins
      "Cache-Control": "no-store",
    },
  });
}
