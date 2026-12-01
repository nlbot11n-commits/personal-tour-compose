// =====================================================
// PERSONAL TOUR COMPOSER
// CLOUDFLARE WORKER + STATIC WEBSITE
// =====================================================

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // ---------------------------------------------------
    // API HEALTH CHECK
    // ---------------------------------------------------
    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        project: "Personal Tour Composer",
        stage: "Day 1-7 foundation"
      });
    }

    // ---------------------------------------------------
    // API PLACEHOLDER
    // D1/R2/authentication will be connected later.
    // ---------------------------------------------------
    if (url.pathname.startsWith("/api/")) {
      return Response.json({
        ok: true,
        message: "Personal Tour Composer API is running.",
        next: "Connect D1, R2 and authentication."
      });
    }

    // ---------------------------------------------------
    // WEBSITE FILES
    // Cloudflare serves index.html and the other files
    // from the project directory through the ASSETS binding.
    // ---------------------------------------------------
    return env.ASSETS.fetch(request);
  }
};
