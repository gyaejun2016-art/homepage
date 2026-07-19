export default function Hero() {
  return (
    <section className="relative flex flex-col items-center gap-6 px-4 py-16 text-center sm:py-24">
      <div className="mc-panel px-5 py-2">
        <span className="font-pixel text-[10px] text-accent-glow sm:text-xs">
          PLAYER JOINED THE GAME
        </span>
      </div>

      <h1 className="font-game-kr text-4xl leading-tight text-accent-light drop-shadow-[0_0_18px_rgba(59,130,246,0.55)] sm:text-6xl">
        🕹️ 예준의 비밀기지
      </h1>

      <p className="max-w-xl text-lg font-bold text-foreground sm:text-xl">
        예준이 좋아하는 것들을 모아놓은{" "}
        <span className="text-accent-light">나만의 비밀기지</span>예요!
      </p>

      <p className="font-pixel text-[10px] text-accent-glow/80 sm:text-xs">
        LEVEL UP YOUR ADVENTURE ⛏️
      </p>
    </section>
  );
}
