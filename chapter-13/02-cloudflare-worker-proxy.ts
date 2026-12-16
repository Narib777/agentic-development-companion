// Chapter 13: Infrastructure Development
// Cloudflare Worker - API Proxy with Rate Limiting and CORS
//
// This Worker acts as an edge proxy in front of a backend API.
// Features: per-IP rate limiting via KV, CORS headers, and
// environment-based backend URL routing.

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Rate limiting check
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const rateLimitKey = `rate:${ip}`;
    const requestCount = await env.RATE_LIMIT.get(rateLimitKey);

    if (requestCount && parseInt(requestCount) > 100) {
      return new Response('Rate limit exceeded', { status: 429 });
    }

    // Increment rate limit counter
    await env.RATE_LIMIT.put(rateLimitKey,
      String((parseInt(requestCount || '0') + 1)),
      { expirationTtl: 60 }
    );

    // Proxy to backend
    const backendUrl = `${env.BACKEND_URL}${url.pathname}${url.search}`;
    const response = await fetch(backendUrl, {
      method: request.method,
      headers: request.headers,
      body: request.body,
    });

    // Add CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    };

    return new Response(response.body, {
      status: response.status,
      headers: { ...Object.fromEntries(response.headers), ...corsHeaders },
    });
  },
};
