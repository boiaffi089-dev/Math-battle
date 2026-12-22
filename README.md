# Math Battle

A beginner-friendly Next.js starter for a responsive maths quiz website.

## What is included now
- Responsive landing page and visual design
- Random player nickname
- 120-second local practice round with scoring
- Supabase client placeholder and anonymous sign-in attempt
- Early private-room interface placeholder

## Important: multiplayer is not finished
This starter is **not yet a working real-time multiplayer game**. It does not yet synchronize questions, timers, answers, scores, matchmaking, or room state between players. Those features require a server-authoritative game engine, database policies, and realtime subscriptions before public launch.

## Setup
1. Install Node.js on a computer or use a supported cloud development environment.
2. Copy `.env.example` to `.env.local`.
3. Add your Supabase project URL and publishable key.
4. In Supabase, enable Anonymous Sign-Ins under Authentication > Sign In / Providers.
5. Install dependencies with `npm install`, then run `npm run dev`.

Never put a Supabase secret/service-role key in browser code.
