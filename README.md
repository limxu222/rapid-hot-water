# Speed to Lead — demo landing page

A fictional Melbourne plumbing business. Fill in the form and, about 45 seconds
later, a human-sounding reply lands in the inbox you gave it — written from what
you actually typed, not a canned template.

It exists to be shown on a sales call: the prospect fills it in themselves, sees
an ordinary confirmation, and then the email arrives unannounced.

## What's here

```
index.html      the landing page — no build step, no framework
api/lead.js     one serverless function: form POST -> Trigger.dev run
```

The automation itself (the 45-second wait, the model call, the send gate, the
Gmail send) lives in a separate private repo. This repo is only the front door.

## Deploying to Vercel

Import the repo — no build command, no output directory, the defaults are right.
Vercel serves `index.html` statically and turns `api/lead.js` into a function
automatically.

Then **set one environment variable**, or the page will collect leads and never
answer them:

| Variable | Where to get it |
|---|---|
| `TRIGGER_SECRET_KEY` | cloud.trigger.dev → your project → API keys |

**Use the production key, not the dev one.** A `tr_dev_` key routes to the dev
environment, which only executes while `npm run dev` is running on a laptop. A
public site needs the prod key *and* the task deployed to prod
(`npx trigger.dev deploy` from the automation repo). Miss either and the form
accepts leads that nothing ever picks up.

## It never shows an error to a visitor

The confirmation renders whether or not the trigger succeeds. If the key is
missing, the task isn't deployed, or Trigger.dev is having a bad day, the
failure goes to the browser console and the visitor sees a normal thank-you.

That is deliberate. On a page a prospect is looking at, a red error is worse
than a lead you follow up manually — and every submission is independently
captured by Formspree regardless, so nothing is actually lost.

## Two things worth knowing

**The form posts to two places.** `/api/lead` fires the automation; Formspree
keeps a durable record and emails it through. The Formspree call is never
awaited, so it can't delay or break the confirmation. Formspree cannot trigger
the automation itself — that needs a server holding the secret key.

**Formspree's free tier is 50 submissions/month.** Demo runs consume it. Blank
the `FORMSPREE` constant near the top of the page script to switch it off.

## Reskinning it per prospect

Change the trade, the suburb, the business name and the hero line to match who
you're pitching, and it stops reading as a generic demo. The form field names
don't matter — the automation normalises the naming conventions of every major
form builder plus the obvious variants, so rename them freely.
