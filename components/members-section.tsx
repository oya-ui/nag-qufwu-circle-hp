const members = [
  { name: "田中 美咲", role: "代表", university: "九州大学", year: "3年", message: "みんなで楽しくバスケしよう!" },
  { name: "山本 さくら", role: "副代表", university: "福岡女子大学", year: "3年", message: "初心者も大歓迎です!" },
  { name: "佐藤 あおい", role: "会計", university: "九州大学", year: "2年", message: "イベント企画も頑張ってます!" },
  { name: "鈴木 ひなた", role: "マネージャー", university: "福岡女子大学", year: "2年", message: "楽しい仲間に出会えるよ!" },
  { name: "高橋 ゆい", role: "メンバー", university: "九州大学", year: "1年", message: "大学からバスケ始めました!" },
  { name: "中村 りこ", role: "メンバー", university: "福岡女子大学", year: "1年", message: "毎週の練習が楽しみ!" },
]

const stats = [
  { label: "部員数", value: "約25名" },
  { label: "設立", value: "2018年" },
  { label: "所属大学", value: "九大・福女" },
  { label: "初心者率", value: "約40%" },
]

export function MembersSection() {
  return (
    <section id="members" className="scroll-mt-20 py-12">
      <h2 className="text-2xl font-bold text-foreground">メンバー紹介</h2>
      <div className="mt-1 h-1 w-12 rounded-full bg-primary" />

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl bg-secondary p-4 text-center">
            <p className="text-xl font-bold text-primary">{stat.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <div
            key={member.name}
            className="flex items-start gap-4 rounded-xl border border-border bg-card p-4"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-lg font-bold text-accent-foreground">
              {member.name.charAt(0)}
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-card-foreground">{member.name}</span>
                <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
                  {member.role}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                {member.university} / {member.year}
              </p>
              <p className="mt-1 text-sm text-foreground/70">
                {'"'}{member.message}{'"'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
