const bosses = [
  { icon: "🏫", name: "학교 보스" },
  { icon: "📚", name: "공부 몬스터" },
];

const blocked = [
  { icon: "🌸", name: "분홍색 / 보라색" },
  { icon: "💐", name: "꽃 그림" },
  { icon: "🔎", name: "너무 작은 글씨" },
];

export default function DangerZone() {
  return (
    <section className="px-4 py-10 sm:py-14">
      <h2 className="mb-6 text-center font-game-kr text-2xl text-danger sm:text-3xl">
        ⚠️ 접근 금지 구역
      </h2>

      <div className="mx-auto grid max-w-3xl gap-6 sm:grid-cols-2">
        <div className="mc-panel p-5 sm:p-6">
          <p className="mb-4 font-pixel text-[10px] text-danger sm:text-xs">
            DANGER · BOSS ZONE
          </p>
          <div className="flex flex-col gap-3">
            {bosses.map((b) => (
              <div key={b.name} className="mc-slot flex items-center gap-3 p-3">
                <span className="text-2xl">{b.icon}</span>
                <span className="text-base font-bold sm:text-lg">{b.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mc-panel p-5 sm:p-6">
          <p className="mb-4 font-pixel text-[10px] text-danger sm:text-xs">
            BLOCKED ITEMS
          </p>
          <div className="flex flex-col gap-3">
            {blocked.map((b) => (
              <div
                key={b.name}
                className="mc-slot flex items-center justify-between gap-3 p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl grayscale">{b.icon}</span>
                  <span className="text-base font-bold sm:text-lg">{b.name}</span>
                </div>
                <span className="font-pixel text-[10px] text-danger">X</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
