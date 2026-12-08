const threads = [
  { name: "Mum", text: "Dinner is at 7. Don't be late.", time: "18:02", delay: "0.35s" },
  { name: "Ada", text: "Voice note · 0:12", time: "18:06", delay: "0.8s" },
  { name: "Sunday team", text: "Standup moved to 10.", time: "18:11", delay: "1.25s" },
];

export function Phone() {
  return (
    <div className="phone-float relative mx-auto w-[280px]">
      <div className="absolute -left-10 top-16 -z-10 h-40 w-40 rounded-full bg-secondary/50 blur-2xl orb" />
      <div className="absolute -right-8 bottom-16 -z-10 h-36 w-36 rounded-full bg-primary/30 blur-2xl orb" />
      <div className="rounded-[2.4rem] border-[10px] border-ink bg-ink shadow-[0_30px_60px_-30px_color-mix(in_srgb,var(--ink)_70%,transparent)]">
        <div className="overflow-hidden rounded-[1.7rem] bg-paper">
          <div className="flex items-center justify-between px-5 pb-2 pt-4 text-[11px] text-ink/70">
            <span>18:14</span>
            <span className="h-4 w-16 rounded-full bg-ink" />
            <span>5G</span>
          </div>
          <div className="px-4 pb-3">
            <p className="font-display text-2xl text-ink">Chats</p>
            <p className="text-xs text-foreground/60">HeyZup</p>
          </div>
          <ul className="space-y-2 px-3">
            {threads.map((thread) => (
              <li
                key={thread.name}
                className="bubble flex items-center gap-3 rounded-2xl bg-white px-3 py-2.5 shadow-sm"
                style={{ animationDelay: thread.delay }}
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-sm font-medium text-white">
                  {thread.name[0]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-ink">{thread.name}</span>
                    <span className="text-[10px] text-foreground/50">{thread.time}</span>
                  </span>
                  <span className="block truncate text-xs text-foreground/70">{thread.text}</span>
                </span>
              </li>
            ))}
          </ul>
          <div
            className="bubble mx-3 mt-3 flex items-center justify-between rounded-2xl bg-primary px-3 py-3 text-white"
            style={{ animationDelay: "1.8s" }}
          >
            <div>
              <p className="text-[10px] uppercase tracking-wide text-white/70">Incoming</p>
              <p className="text-sm font-medium">Ada · video call</p>
            </div>
            <span className="call-pulse grid h-9 w-9 place-items-center rounded-full bg-secondary text-ink">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 7a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.6 1 1 0 0 1-.25 1L6.6 10.8z" />
              </svg>
            </span>
          </div>
          <div className="mt-4 flex items-center gap-2 px-4 pb-5">
            <div className="flex h-9 flex-1 items-center rounded-full bg-white px-3 text-xs text-foreground/40">
              Message
              <span className="ml-1 flex gap-0.5">
                <i className="dot inline-block h-1 w-1 rounded-full bg-primary" />
                <i className="dot inline-block h-1 w-1 rounded-full bg-primary [animation-delay:0.15s]" />
                <i className="dot inline-block h-1 w-1 rounded-full bg-primary [animation-delay:0.3s]" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
