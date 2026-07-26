export default function GameEmbed() {
  return (
    <section className="px-4 py-10 sm:py-14">
      <h2 className="mb-2 text-center font-game-kr text-2xl text-accent-light sm:text-3xl">
        🎮 포세이큰 점프맵 플레이!
      </h2>
      <p className="mx-auto mb-6 max-w-xl text-center text-base font-bold text-foreground/80 sm:text-lg">
        뉴비 생존 점프맵! WASD / 방향키로 이동, 스페이스바로 점프(더블점프
        가능)해요.
      </p>

      <div className="mc-panel mx-auto max-w-4xl p-3 sm:p-4">
        <div className="mc-slot overflow-hidden">
          <iframe
            src="https://3d-rho-cyan.vercel.app/"
            title="포세이큰 점프맵 게임"
            className="h-[500px] w-full sm:h-[650px]"
            loading="lazy"
            allow="fullscreen; autoplay"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
