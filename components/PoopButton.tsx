"use client";

import { useRef, useState } from "react";

type FloatingPoop = {
  id: number;
  offset: number;
};

function playPoopSound(audioCtxRef: React.RefObject<AudioContext | null>) {
  if (!audioCtxRef.current) {
    audioCtxRef.current = new AudioContext();
  }
  const ctx = audioCtxRef.current;
  if (ctx.state === "suspended") ctx.resume();

  const now = ctx.currentTime;

  // "boing" pitch-drop tone
  const osc = ctx.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(320, now);
  osc.frequency.exponentialRampToValueAtTime(60, now + 0.22);

  const oscGain = ctx.createGain();
  oscGain.gain.setValueAtTime(0.25, now);
  oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

  osc.connect(oscGain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.25);

  // "splat" noise burst
  const bufferSize = ctx.sampleRate * 0.15;
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = "lowpass";
  noiseFilter.frequency.setValueAtTime(700, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0.3, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

  noise.connect(noiseFilter).connect(noiseGain).connect(ctx.destination);
  noise.start(now);
}

export default function PoopButton() {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [power, setPower] = useState(0);
  const [popping, setPopping] = useState(false);
  const [floaters, setFloaters] = useState<FloatingPoop[]>([]);
  const nextId = useRef(0);

  const handleClick = () => {
    setPower((p) => p + 1);
    playPoopSound(audioCtxRef);

    setPopping(true);
    setTimeout(() => setPopping(false), 400);

    const id = nextId.current++;
    const offset = Math.random() * 60 - 30;
    setFloaters((f) => [...f, { id, offset }]);
    setTimeout(() => {
      setFloaters((f) => f.filter((item) => item.id !== id));
    }, 900);
  };

  return (
    <section className="px-4 py-10 sm:py-14">
      <h2 className="mb-6 text-center font-game-kr text-2xl text-accent-light sm:text-3xl">
        ⚡ 특별 기능 테스트
      </h2>

      <div className="mc-panel mx-auto flex max-w-md flex-col items-center gap-6 p-6 sm:p-8">
        <p className="text-center text-base font-bold text-foreground/80 sm:text-lg">
          버튼을 누르면 똥 효과음이 나요! 💩
        </p>

        <div className="relative">
          {floaters.map((f) => (
            <span
              key={f.id}
              className="animate-float-up pointer-events-none absolute left-1/2 top-0 text-3xl"
              style={{ marginLeft: f.offset }}
            >
              💩
            </span>
          ))}

          <button
            type="button"
            onClick={handleClick}
            className={`mc-button font-pixel px-8 py-5 text-xl text-white sm:px-10 sm:py-6 sm:text-2xl ${
              popping ? "animate-pop-bounce" : ""
            }`}
          >
            💩
          </button>
        </div>

        <div className="mc-slot px-5 py-3">
          <span className="font-pixel text-[10px] text-accent-glow sm:text-xs">
            똥 파워 x {power}
          </span>
        </div>
      </div>
    </section>
  );
}
