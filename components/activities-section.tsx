const activities = [
  {
    title: "通常練習",
    description:
      "毎週水曜日の18:00~20:00に九大の体育館で練習しています。基礎練習からゲーム形式まで、レベルに合わせて楽しくプレーしています。",
    image: "/images/practice-real.jpg",
  },
  {
    title: "交流試合・大会",
    description:
      "他大学のサークルとの交流戦や、年に数回の大会に参加しています。試合を通じて他大の友達もたくさんできます!",
    image: "/images/match-real.jpg",
  },
  {
    title: "イベント・飲み会",
    description:
      "BBQ、花見、クリスマス会、合宿など、季節ごとのイベントが盛りだくさん! オフコートでも仲良く過ごしています。",
    image: "/images/event-beach.jpg",
  },
]

export function ActivitiesSection() {
  return (
    <section id="activities" className="scroll-mt-20 py-12">
      <h2 className="text-2xl font-bold text-foreground">活動内容</h2>
      <div className="mt-1 h-1 w-12 rounded-full bg-primary" />
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {activities.map((activity) => (
          <div
            key={activity.title}
            className="overflow-hidden rounded-xl border border-border bg-card"
          >
            <div className="relative aspect-[4/3]">
              <img
                src={activity.image}
                alt={activity.title}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="p-5">
              <h3 className="font-bold text-card-foreground">{activity.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {activity.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
