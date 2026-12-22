# Supabase setup notes

The browser client uses the project URL and publishable key only. Enable Anonymous Sign-Ins in Authentication settings to test anonymous identity.

Before adding public tables or deploying multiplayer, define explicit Row Level Security policies and validate all game actions on trusted server-side code. Do not expose secret/service-role keys in the browser.

The current starter does not create production multiplayer tables or claim synchronized gameplay is implemented.
