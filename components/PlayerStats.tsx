const stats = [
  { icon: "🧑‍🎨", label: "이름", value: "예준" },
  { icon: "🎂", label: "나이 / 학년", value: "10살 · 초등학교 4학년" },
  { icon: "📍", label: "사는 곳", value: "김포" },
  { icon: "🎨", label: "장래희망", value: "화가" },
];

export default function PlayerStats() {
  return (
    <section className="px-4 py-10 sm:py-14">
      <h2 className="mb-6 text-center font-game-kr text-2xl text-accent-light sm:text-3xl">
        📋 플레이어 정보
      </h2>
      <div className="mc-panel mx-auto grid max-w-3xl grid-cols-1 gap-3 p-4 sm:grid-cols-2 sm:p-6">
        {stats.map((stat) => (
          <div key={stat.label} className="mc-slot flex items-center gap-4 p-4">
            <span className="text-3xl sm:text-4xl">{stat.icon}</span>
            <div className="flex flex-col text-left">
              <span className="font-pixel text-[9px] text-accent-glow/80 sm:text-[10px]">
                {stat.label}
              </span>
              <span className="text-lg font-bold text-foreground sm:text-xl">
                {stat.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
