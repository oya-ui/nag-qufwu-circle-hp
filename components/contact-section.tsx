export function ContactSection() {
  return (
    <section id="join" className="scroll-mt-20 py-12">
      <div className="overflow-hidden rounded-2xl bg-primary p-8 text-center md:p-12">
        <h2 className="text-2xl font-bold text-primary-foreground md:text-3xl">
          一緒にバスケしよう!
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-primary-foreground/85">
          NAGでは随時メンバーを募集しています。
          見学や体験参加も大歓迎! まずは気軽にDMしてください。
        </p>
        <div className="mx-auto mt-8 flex max-w-sm flex-col gap-4">
          <a
            href="https://x.com/nag_qufwu"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl bg-primary-foreground/15 px-5 py-3 transition-colors hover:bg-primary-foreground/25"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="shrink-0 text-primary-foreground">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <span className="text-sm text-primary-foreground">@nag_qufwu</span>
          </a>
          <a
            href="https://www.instagram.com/nag_qufwu/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl bg-primary-foreground/15 px-5 py-3 transition-colors hover:bg-primary-foreground/25"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-primary-foreground">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            <span className="text-sm text-primary-foreground">@nag_qufwu</span>
          </a>
        </div>
      </div>
    </section>
  )
}
