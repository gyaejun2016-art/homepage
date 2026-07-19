export default function MessageBoard() {
  return (
    <section className="px-4 py-10 sm:py-14">
      <h2 className="mb-6 text-center font-game-kr text-2xl text-accent-light sm:text-3xl">
        💬 예준's MESSAGE
      </h2>
      <div className="mc-panel mx-auto max-w-2xl p-6 sm:p-8">
        <div className="mc-slot p-5 sm:p-6">
          <p className="text-lg font-bold leading-relaxed text-foreground sm:text-xl">
            저는 게임을 엄청 좋아해요! 홈페이지가{" "}
            <span className="text-accent-light">게임 화면</span>처럼 멋있으면
            좋겠어요. GAME ON! 🎮
          </p>
        </div>
      </div>
    </section>
  );
}
