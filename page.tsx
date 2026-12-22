"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

type Question = { a: number; b: number; op: "+" | "-" | "×"; answer: number };

function makeQuestion(): Question {
  const op = (["+", "-", "×"] as const)[Math.floor(Math.random() * 3)];
  const a = Math.floor(Math.random() * 12) + 1;
  const b = Math.floor(Math.random() * 12) + 1;
  if (op === "+") return { a, b, op, answer: a + b };
  if (op === "-") return { a: Math.max(a,b), b: Math.min(a,b), op, answer: Math.abs(a-b) };
  return { a, b, op, answer: a*b };
}

export default function Home() {
  const [nickname] = useState(() => `Player${Math.floor(1000 + Math.random()*9000)}`);
  const [question, setQuestion] = useState<Question>(makeQuestion);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [seconds, setSeconds] = useState(120);
  const [playing, setPlaying] = useState(false);
  const [roomCode, setRoomCode] = useState("");
  const [message, setMessage] = useState("Choose practice to try the maths challenge.");

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setSeconds(s => {
      if (s <= 1) { window.clearInterval(timer); setPlaying(false); return 0; }
      return s - 1;
    }), 1000);
    return () => window.clearInterval(timer);
  }, [playing]);

  async function startPractice() {
    setScore(0); setSeconds(120); setQuestion(makeQuestion()); setAnswer("");
    setPlaying(true); setMessage("Practice round started — answer as many as you can!");
    if (supabase) {
      const { error } = await supabase.auth.signInAnonymously();
      if (error) setMessage("Practice is ready. Online features need Supabase anonymous sign-in enabled.");
    }
  }

  function submitAnswer(e: React.FormEvent) {
    e.preventDefault();
    if (Number(answer) === question.answer && answer.trim() !== "") setScore(s => s + 1);
    setQuestion(makeQuestion()); setAnswer("");
  }

  async function createRoom() {
    if (!supabase) { setMessage("Add your Supabase URL and publishable key to enable room setup."); return; }
    const { error } = await supabase.auth.signInAnonymously();
    if (error) { setMessage("Could not sign in anonymously. Enable Anonymous Sign-Ins in Supabase Authentication settings."); return; }
    setMessage("Supabase is connected. The live multiplayer room engine still needs to be configured.");
  }

  return <main className="wrap">
    <header><div className="logo">＋</div><div><h1>Math Battle</h1><p>Think fast. Score higher. Have fun.</p></div><span className="pill">2 MIN</span></header>
    <section className="hero">
      <p className="eyebrow">WELCOME, {nickname.toUpperCase()}</p>
      <h2>Ready for a<br/><span>math battle?</span></h2>
      <p className="muted">Sharpen your skills with a quick maths challenge.</p>
      <div className="stats"><div><strong>{score}</strong><small>YOUR SCORE</small></div><div><strong>{String(Math.floor(seconds/60)).padStart(2,"0")}:{String(seconds%60).padStart(2,"0")}</strong><small>TIME LEFT</small></div></div>
      {!playing ? <button className="primary" onClick={startPractice}>Start practice</button> :
        <form onSubmit={submitAnswer} className="question"><div className="sum">{question.a} {question.op} {question.b} = ?</div><input autoFocus inputMode="numeric" value={answer} onChange={e=>setAnswer(e.target.value)} placeholder="Your answer" aria-label="Your answer"/><button className="primary">Submit answer</button></form>}
      {seconds === 0 && <p className="notice">Round finished! Your score: {score}</p>}
    </section>
    <section className="rooms">
      <h3>Play with others</h3>
      <p className="muted">Create a private room or join a friend using a code.</p>
      <button className="secondary" onClick={createRoom}>Create private room</button>
      <div className="join"><input value={roomCode} onChange={e=>setRoomCode(e.target.value.toUpperCase())} placeholder="Enter room code" maxLength={8}/><button className="secondary" onClick={()=>setMessage("Room joining will be available when the multiplayer engine is completed.")}>Join room</button></div>
      <p className="status">{message}</p>
    </section>
    <footer>Math Battle · Built for curious minds</footer>
  </main>;
}
