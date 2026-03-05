export function HeroSection() {
  return (
    <section className="relative py-12 md:py-20">
      <div className="overflow-hidden rounded-2xl">
        <div className="relative aspect-[16/7] w-full">
          <img
            src="/images/group-gym.jpg"
            alt="NAGメンバーの集合写真"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/40" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
            <h1 className="text-balance text-4xl font-bold tracking-tight text-primary-foreground md:text-6xl">
              NAG
            </h1>
            <p className="text-lg font-medium text-primary-foreground/90 md:text-xl">
              九州大学 / 福岡女子大学 バスケサークル
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-primary-foreground/80 md:text-base">
              バスケを楽しみたい女子、全員集合!
              <br />
              初心者も経験者もみんなで楽しく活動しています
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
