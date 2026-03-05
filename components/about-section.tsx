export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 py-12">
      <h2 className="text-2xl font-bold text-foreground">NAGってどんなサークル?</h2>
      <div className="mt-1 h-1 w-12 rounded-full bg-primary" />
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <p className="text-sm leading-relaxed text-foreground/80">
            NAGは九州大学と福岡女子大学の学生が集まるバスケットボールサークルです。
            「楽しく、仲良く、上手くなる」をモットーに、バスケ好きな女子が
            ワイワイ活動しています。
          </p>
          <p className="text-sm leading-relaxed text-foreground/80">
            バスケ未経験でも全然OK! 先輩が優しく教えてくれるので、
            入ってからバスケを始めたメンバーもたくさんいます。
            練習だけでなく、BBQや旅行などのイベントも盛りだくさんで、
            大学生活を全力で楽しめるサークルです。
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["初心者歓迎", "女子限定", "週1活動", "イベント多数"].map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="overflow-hidden rounded-xl">
          <img
            src="/images/group-pivole.jpg"
            alt="Pivoleでの集合写真"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
