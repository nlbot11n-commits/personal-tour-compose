// =====================================================
// PERSONAL TOUR COMPOSER
// CLOUDFLARE WORKER
// =====================================================
//
// Day 2-7 backend foundation.
// This worker is intentionally safe to deploy before
// D1/R2/authentication are connected.
//
// Later stages will add:
// - D1 database
// - R2 image storage
// - Admin authentication
// - Tour API
// - Banner API
// =====================================================

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({
        ok: true,
        project: "Personal Tour Composer",
        stage: "Day 1-7 foundation"
      });
    }

    return Response.json({
      ok: true,
      message: "Personal Tour Composer API is running.",
      next: "Connect D1, R2 and authentication."
    });
  }
};
