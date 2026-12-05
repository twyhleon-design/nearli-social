import {test} from 'vitest';
import health from '../api/health.js';
import config from '../api/config.js';
import staffConfig from '../api/staff-config.js';
import dbCheck from '../api/db-check.js';
import accountDelete from '../api/account-delete.js';

// Minimal stand-in for the Vercel Node.js response object.
function response() {
  return {
    statusCode: 0,
    headers: {},
    body: undefined,
    setHeader(name, value) {
      this.headers[name] = value;
    },
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(value) {
      this.body = JSON.stringify(value);
      return this;
    },
  };
}

const get = {method: 'GET', headers: {host: 'nearli-social.vercel.app'}};

// Supabase is replaced by a local stub so only the handler code is measured.
const realFetch = globalThis.fetch;
function supabaseStub(url) {
  if (url.endsWith('/auth/v1/settings')) return Promise.resolve(new Response('{}', {status: 200}));
  if (url.endsWith('/rpc/nearli_delete_own_account')) return Promise.resolve(new Response('true', {status: 200}));
  return Promise.resolve(new Response('{}', {status: 401}));
}

const deleteRequest = {
  method: 'POST',
  headers: {
    host: 'nearli-social.vercel.app',
    origin: 'https://nearli-social.vercel.app',
    authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJiZW5jaCJ9.c2lnbmF0dXJl',
  },
  body: {confirm: 'DELETE'},
};
const badOrigin = {...deleteRequest, headers: {...deleteRequest.headers, origin: 'https://evil.example'}};

test('api handlers', async ({bench}) => {
  globalThis.fetch = supabaseStub;
  try {
    await bench('GET /api/health, /api/config, /api/staff-config', () => {
      for (let i = 0; i < 100; i++) {
        health(get, response());
        config(get, response());
        staffConfig(get, response());
      }
    }).run();

    await bench('GET /api/db-check (stubbed Supabase)', async () => {
      for (let i = 0; i < 20; i++) await dbCheck(get, response());
    }).run();

    await bench('POST /api/account-delete (stubbed Supabase)', async () => {
      for (let i = 0; i < 20; i++) {
        await accountDelete(deleteRequest, response());
        await accountDelete(badOrigin, response());
      }
    }).run();
  } finally {
    globalThis.fetch = realFetch;
  }
});
