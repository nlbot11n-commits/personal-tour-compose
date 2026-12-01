// =====================================================
// PERSONAL TOUR COMPOSER
// CLOUDFLARE WORKER + D1 + STATIC WEBSITE
// =====================================================


// =====================================================
// DEFAULT TOUR
// =====================================================

const DEFAULT_TOUR = {
  title: "My Tour",
  destination: "",
  description: "",
  price: "",
  date: "",
  phone: ""
};


// =====================================================
// JSON RESPONSE
// =====================================================

function json(data, status = 200) {
  return Response.json(data, {
    status,
    headers: {
      "Content-Type": "application/json"
    }
  });
}


// =====================================================
// GET CURRENT TOUR
// =====================================================

async function getTour(env) {

  const result = await env.DB
    .prepare(`
      SELECT
        id,
        title,
        destination,
        description,
        price,
        date,
        phone,
        is_current,
        created_at,
        updated_at
      FROM tours
      WHERE is_current = 1
      ORDER BY id DESC
      LIMIT 1
    `)
    .first();


  // ---------------------------------------------------
  // CREATE DEFAULT TOUR IF DATABASE IS EMPTY
  // ---------------------------------------------------

  if (!result) {

    const created = await env.DB
      .prepare(`
        INSERT INTO tours
        (
          title,
          destination,
          description,
          price,
          date,
          phone,
          is_current
        )
        VALUES (?, ?, ?, ?, ?, ?, 1)
      `)
      .bind(
        DEFAULT_TOUR.title,
        DEFAULT_TOUR.destination,
        DEFAULT_TOUR.description,
        DEFAULT_TOUR.price,
        DEFAULT_TOUR.date,
        DEFAULT_TOUR.phone
      )
      .run();


    const newTour = await env.DB
      .prepare(`
        SELECT
          id,
          title,
          destination,
          description,
          price,
          date,
          phone,
          is_current,
          created_at,
          updated_at
        FROM tours
        WHERE id = ?
      `)
      .bind(created.meta.last_row_id)
      .first();


    return newTour;
  }


  return result;
}


// =====================================================
// SAVE TOUR
// =====================================================

async function saveTour(request, env) {

  let data;

  try {
    data = await request.json();
  } catch {
    return json(
      {
        ok: false,
        error: "Invalid JSON data."
      },
      400
    );
  }


  const title =
    String(data.title || "").trim();

  const destination =
    String(data.destination || "").trim();

  const description =
    String(data.description || "").trim();

  const price =
    String(data.price || "").trim();

  const date =
    String(data.date || "").trim();

  const phone =
    String(data.phone || "").trim();


  if (!title) {
    return json(
      {
        ok: false,
        error: "Tour name is required."
      },
      400
    );
  }


  // ---------------------------------------------------
  // FIND CURRENT TOUR
  // ---------------------------------------------------

  const current = await env.DB
    .prepare(`
      SELECT id
      FROM tours
      WHERE is_current = 1
      ORDER BY id DESC
      LIMIT 1
    `)
    .first();


  // ---------------------------------------------------
  // UPDATE EXISTING TOUR
  // ---------------------------------------------------

  if (current) {

    await env.DB
      .prepare(`
        UPDATE tours
        SET
          title = ?,
          destination = ?,
          description = ?,
          price = ?,
          date = ?,
          phone = ?,
          updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `)
      .bind(
        title,
        destination,
        description,
        price,
        date,
        phone,
        current.id
      )
      .run();


  } else {

    // -------------------------------------------------
    // CREATE FIRST TOUR
    // -------------------------------------------------

    await env.DB
      .prepare(`
        INSERT INTO tours
        (
          title,
          destination,
          description,
          price,
          date,
          phone,
          is_current
        )
        VALUES (?, ?, ?, ?, ?, ?, 1)
      `)
      .bind(
        title,
        destination,
        description,
        price,
        date,
        phone
      )
      .run();
  }


  const saved = await getTour(env);


  return json({
    ok: true,
    message: "Tour saved successfully.",
    tour: saved
  });
}


// =====================================================
// API ROUTER
// =====================================================

async function handleAPI(request, env) {

  const url = new URL(request.url);


  // ---------------------------------------------------
  // HEALTH
  // ---------------------------------------------------

  if (
    url.pathname === "/api/health" &&
    request.method === "GET"
  ) {

    return json({
      ok: true,
      project: "Personal Tour Composer",
      database: !!env.DB,
      stage: "Day 2 - D1 connected"
    });
  }


  // ---------------------------------------------------
  // GET TOUR
  // ---------------------------------------------------

  if (
    url.pathname === "/api/tour" &&
    request.method === "GET"
  ) {

    try {

      const tour = await getTour(env);

      return json({
        ok: true,
        tour
      });

    } catch (error) {

      return json(
        {
          ok: false,
          error: error.message
        },
        500
      );
    }
  }


  // ---------------------------------------------------
  // SAVE TOUR
  // ---------------------------------------------------

  if (
    url.pathname === "/api/tour" &&
    (
      request.method === "POST" ||
      request.method === "PUT"
    )
  ) {

    try {

      return await saveTour(request, env);

    } catch (error) {

      return json(
        {
          ok: false,
          error: error.message
        },
        500
      );
    }
  }


  // ---------------------------------------------------
  // UNKNOWN API
  // ---------------------------------------------------

  return json(
    {
      ok: false,
      error: "API endpoint not found."
    },
    404
  );
}


// =====================================================
// MAIN WORKER
// =====================================================

export default {

  async fetch(request, env) {

    const url = new URL(request.url);


    // -------------------------------------------------
    // API REQUESTS
    // -------------------------------------------------

    if (url.pathname.startsWith("/api/")) {

      return handleAPI(request, env);
    }


    // -------------------------------------------------
    // STATIC WEBSITE
    // -------------------------------------------------

    return env.ASSETS.fetch(request);
  }
};
