/**
 * POST /api/lead — turns a form submission into a Trigger.dev run.
 *
 * This function exists because Trigger.dev has no public webhook URL. Tasks are
 * triggered from your own backend using TRIGGER_SECRET_KEY, and that key can
 * never go in browser JavaScript — anyone viewing source could run your tasks
 * and spend your Anthropic credit. So the browser posts here, and only this
 * function holds the key.
 *
 * Required env var (set in Vercel → Project → Settings → Environment Variables):
 *   TRIGGER_SECRET_KEY   from cloud.trigger.dev → your project → API keys
 *
 * Use the PROD key, not the dev one. A dev key routes to the dev environment,
 * which only executes while `npm run dev` is running on a laptop somewhere.
 */

import { tasks } from '@trigger.dev/sdk';

const TASK_ID = 'speed-to-lead-responder';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'method not allowed' });
  }

  // Answer 200 rather than 500 when unconfigured. The page treats any non-ok
  // response as "log it and carry on", and a 500 in the console during a live
  // demo looks worse than a plain explanation.
  if (!process.env.TRIGGER_SECRET_KEY) {
    return res.status(200).json({ ok: false, error: 'TRIGGER_SECRET_KEY is not set' });
  }

  try {
    const form = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body ?? {});

    const handle = await tasks.trigger(TASK_ID, {
      form,
      source: 'vercel demo site',
    });

    return res.status(200).json({ ok: true, runId: handle.id });
  } catch (err) {
    console.error('[lead] trigger failed:', err);
    return res.status(200).json({ ok: false, error: String(err) });
  }
}
