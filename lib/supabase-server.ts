import dns from 'node:dns';
import https from 'node:https';
import zlib from 'node:zlib';
import { createServerClient } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import { cookies } from 'next/headers';

if (typeof dns?.setDefaultResultOrder === 'function') {
  dns.setDefaultResultOrder('ipv4first');
}

function normalizeHeaders(headers?: HeadersInit): Record<string, string> {
  const out: Record<string, string> = {};
  if (!headers) return out;
  if (headers instanceof Headers) {
    headers.forEach((v, k) => {
      out[k] = v;
    });
  } else if (Array.isArray(headers)) {
    for (const [k, v] of headers) {
      out[k] = v;
    }
  } else {
    Object.assign(out, headers);
  }
  return out;
}

/**
 * Custom fetch using node:https with a 30s timeout and gzip/br support
 * to avoid Node undici's hardcoded 10s connect timeout on slower networks.
 */
async function nodeHttpsFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  // Fall back to global fetch for FormData / streaming bodies (e.g. file uploads)
  if (init?.body instanceof FormData || (init?.body && typeof (init.body as any).getReader === 'function')) {
    return globalThis.fetch(input, init);
  }

  const url = typeof input === 'string' ? input : input instanceof URL ? input.toString() : input.url;
  const method = init?.method || (input instanceof Request ? input.method : 'GET');
  const headers = normalizeHeaders(init?.headers || (input instanceof Request ? input.headers : undefined));

  if (!headers['accept-encoding'] && !headers['Accept-Encoding']) {
    headers['Accept-Encoding'] = 'gzip, deflate, br';
  }

  let bodyBuf: Buffer | undefined;
  if (init?.body != null) {
    if (typeof init.body === 'string') {
      bodyBuf = Buffer.from(init.body, 'utf8');
    } else if (Buffer.isBuffer(init.body)) {
      bodyBuf = init.body;
    } else if (init.body instanceof ArrayBuffer) {
      bodyBuf = Buffer.from(init.body);
    } else if (ArrayBuffer.isView(init.body)) {
      bodyBuf = Buffer.from(init.body.buffer, init.body.byteOffset, init.body.byteLength);
    } else {
      return globalThis.fetch(input, init);
    }
  }

  return new Promise<Response>((resolve, reject) => {
    const req = https.request(url, { method, headers, timeout: 30000 }, (res) => {
      const chunks: Buffer[] = [];
      res.on('data', (chunk: Buffer) => chunks.push(chunk));
      res.on('end', () => {
        try {
          let raw = Buffer.concat(chunks);
          const encoding = (res.headers['content-encoding'] || '').toLowerCase();
          if (encoding === 'gzip') raw = zlib.gunzipSync(raw);
          else if (encoding === 'deflate') raw = zlib.inflateSync(raw);
          else if (encoding === 'br') raw = zlib.brotliDecompressSync(raw);

          const resHeaders = new Headers();
          for (const [k, v] of Object.entries(res.headers)) {
            if (v == null || k.toLowerCase() === 'content-encoding' || k.toLowerCase() === 'content-length') continue;
            if (Array.isArray(v)) v.forEach((item) => resHeaders.append(k, item));
            else resHeaders.set(k, v);
          }

          const status = res.statusCode || 200;
          const noBody = status === 204 || status === 205 || status === 304;
          resolve(new Response(noBody ? null : new Uint8Array(raw), {
            status,
            statusText: res.statusMessage || '',
            headers: resHeaders,
          }));
        } catch (err) {
          reject(err);
        }
      });
    });

    req.on('timeout', () => {
      req.destroy(new Error(`Request to ${url} timed out after 30000ms`));
    });
    req.on('error', reject);

    if (init?.signal) {
      if (init.signal.aborted) {
        req.destroy(new Error('Aborted'));
        return;
      }
      init.signal.addEventListener('abort', () => req.destroy(new Error('Aborted')), { once: true });
    }

    if (bodyBuf) req.write(bodyBuf);
    req.end();
  });
}

export function createPublicServerSupabase() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return null;
  }

  return createClient(supabaseUrl, supabaseKey, {
    global: {
      fetch: nodeHttpsFetch,
    },
  });
}

export async function createServerSupabase() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '',
    {
      global: {
        fetch: nodeHttpsFetch,
      },
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Ignored when called from a Server Component where cookies cannot be mutated.
          }
        },
      },
    }
  );
}
