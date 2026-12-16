const { test } = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
for (const key of ['SUPABASE_URL','SUPABASE_SERVICE_ROLE_KEY','OMNIROUTE_API_KEY','GEMINI_API_KEY','SLACK_WEBHOOK_URL']) delete process.env[key];
test('health and invalid API request', async () => {
  const app = require('../server');
  const server = app.listen(0, '127.0.0.1');
  try {
    await once(server, 'listening');
    const base = 'http://127.0.0.1:' + server.address().port;
    const health = await fetch(base + '/api/health');
    assert.equal(health.status, 200);
    assert.equal(health.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(health.headers.get('cache-control'), 'no-store');
    assert.equal(health.headers.get('x-powered-by'), null);

    const info = await health.json();
    assert.equal(info.ok, true);
    assert.equal(info.ai, false);
    const post = (body) => fetch(base + '/api/extract', {method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
    const invalid = await post({});
    assert.equal(invalid.status,400);
    assert.ok((await invalid.json()).error);
    const invalidUrl=await post({url:'not-a-video-url'}); assert.equal(invalidUrl.status,400);
    const vtt = 'WEBVTT\n\n00:00:01.250 --> 00:00:04.750\nSynthetic launch test captions.\n';
    const provided = await post({ url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', captionsVtt: vtt });
    assert.equal(provided.status, 200);
    const output = await provided.json();
    assert.equal(output.transcriptVia, 'uploaded-webvtt');
    assert.equal(output.segments[0].text, 'Synthetic launch test captions.');
    assert.equal(output.ai, false);
    assert.equal(output.segments[0].start, 1.25);
    assert.equal(output.segments[0].dur, 3.5);
    const invalidVtt = await post({ url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', captionsVtt: 'plain text' });
    assert.equal(invalidVtt.status, 422);
    assert.match(output.moments[0].vtt, /WEBVTT/);
    assert.match(output.moments[0].srt, /Synthetic launch test captions/);
  } finally { server.closeAllConnections(); await new Promise(resolve => server.close(resolve)); }
});
