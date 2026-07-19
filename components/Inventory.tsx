const items = [
  { icon: "💎", name: "다이아몬드 블록", color: "#2fd8e8" },
  { icon: "🟩", name: "잔디 블록", color: "#3f8f3f" },
  { icon: "🧨", name: "TNT", color: "#c23b3b" },
  { icon: "🕷️", name: "크리퍼 조심!", color: "#2fae4a" },
  { icon: "⛏️", name: "곡괭이", color: "#8a8f99" },
  { icon: "🗡️", name: "다이아몬드 검", color: "#3ea1c9" },
  { icon: "🏹", name: "활", color: "#8a5a2b" },
  { icon: "🌑", name: "엔더 진주", color: "#2b2f52" },
  { icon: "🧱", name: "네더라이트", color: "#4a3b3b" },
  { icon: "🐷", name: "친구 몹", color: "#c98a9a" },
  { icon: "🏰", name: "내가 지은 성", color: "#3b5fc4" },
  { icon: "🎮", name: "로블록스", color: "#1d4ed8" },
];

export default function Inventory() {
  return (
    <section className="px-4 py-10 sm:py-14">
      <h2 className="mb-6 text-center font-game-kr text-2xl text-accent-light sm:text-3xl">
        🎒 좋아하는 것 인벤토리
      </h2>
      <p className="mx-auto mb-6 max-w-xl text-center text-base font-bold text-foreground/80 sm:text-lg">
        마인크래프트랑 로블록스 아이템으로 가득 찬 내 인벤토리!
      </p>

      <div className="mc-panel mx-auto grid max-w-3xl grid-cols-3 gap-2 p-4 sm:grid-cols-4 sm:gap-3 sm:p-6">
        {items.map((item) => (
          <div
            key={item.name}
            className="mc-slot group relative flex aspect-square flex-col items-center justify-center gap-1 p-2"
          >
            <span
              className="flex h-10 w-10 items-center justify-center rounded-sm text-2xl sm:h-12 sm:w-12 sm:text-3xl"
              style={{ backgroundColor: item.color }}
            >
              {item.icon}
            </span>
            <span className="text-center text-[11px] font-bold leading-tight text-foreground sm:text-xs">
              {item.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
