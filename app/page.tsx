import { Phone } from "@/components/phone";

const features = [
  {
    title: "Chats that wait for you",
    text: "Text someone directly. If you are offline, the message stays on your phone and sends when you reconnect.",
  },
  {
    title: "Groups",
    text: "Keep a family, a class, or a small team in one conversation instead of a chain of forwards.",
  },
  {
    title: "Photos and voice notes",
    text: "Send a picture or talk when typing is too slow. Voice notes sit in the thread like any other message.",
  },
  {
    title: "Voice and video calls",
    text: "Move from a chat to a voice or video call without leaving the conversation.",
  },
  {
    title: "Status for a day",
    text: "Share a short update. People you talk to can see it for 24 hours, then it is gone.",
  },
  {
    title: "A profile that is yours",
    text: "Set the name people see, a short about line, and a photo. Your phone number stays the account.",
  },
];

const steps = [
  {
    n: "01",
    title: "Enter your number",
    text: "HeyZup uses your mobile number as your account. No separate username to remember.",
  },
  {
    n: "02",
    title: "Confirm the code",
    text: "We send a one-time code by SMS. Type it in and the account is yours.",
  },
  {
    n: "03",
    title: "Start talking",
    text: "Open a chat, make a call, or post a status. People find you by the number they already have.",
  },
];

export default function Home() {
  return (
    <main>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary/15 blur-3xl orb" />
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
          <div>
            <p className="reveal text-sm font-medium uppercase tracking-[0.18em] text-primary">
              Phone-number messaging
            </p>
            <h1 className="reveal reveal-late mt-4 font-display text-5xl leading-[1.05] text-ink sm:text-6xl">
              Say hey.
              <span className="block text-primary">Stay in the conversation.</span>
            </h1>
            <p className="reveal mt-6 max-w-xl text-lg leading-8 text-foreground/80" style={{ animationDelay: "0.22s" }}>
              HeyZup is a messaging app for the number already saved in your contacts. Chat one-to-one
              or in a group, send photos and voice notes, jump on a voice or video call, and leave a
              status that disappears after a day.
            </p>
            <div className="reveal mt-8 flex flex-wrap gap-3" style={{ animationDelay: "0.32s" }}>
              <a
                href="#start"
                className="rounded-full bg-primary px-5 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                How signup works
              </a>
              <a
                href="#features"
                className="rounded-full border border-line bg-paper px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-primary"
              >
                What you can do
              </a>
            </div>
          </div>
          <Phone />
        </div>
      </section>

      <section id="features" className="border-y border-line bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">The app</p>
            <h2 className="mt-3 font-display text-4xl text-ink">Everything a conversation needs.</h2>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, index) => (
              <article
                key={feature.title}
                className="reveal rounded-3xl border border-line bg-background p-6 transition-transform hover:-translate-y-1"
                style={{ animationDelay: `${index * 0.08}s` }}
              >
                <span className="mb-5 grid h-10 w-10 place-items-center rounded-2xl bg-secondary/25 font-display text-ink">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-2xl text-ink">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-foreground/75">{feature.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="start" className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">Signup</p>
          <h2 className="mt-3 font-display text-4xl text-ink">Your number is the account.</h2>
          <p className="mt-4 text-foreground/75">
            HeyZup sends a verification code by SMS so we know the number belongs to you. That code
            is only for signing in.
          </p>
        </div>
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step.n}
              className="reveal relative rounded-3xl bg-primary p-6 text-paper"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <span className="font-display text-3xl text-secondary">{step.n}</span>
              <h3 className="mt-6 font-display text-2xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-6 text-paper/80">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="calls" className="bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-secondary">Calls and status</p>
            <h2 className="mt-3 font-display text-4xl">From a message to a face, in one tap.</h2>
            <p className="mt-4 max-w-md leading-7 text-paper/75">
              A chat can become a voice call or a video call. When you only want a glimpse of the
              day, post a status. It stays up for 24 hours.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="reveal rounded-3xl bg-paper p-5 text-ink">
              <p className="text-xs uppercase tracking-wide text-primary">Voice</p>
              <p className="mt-3 font-display text-3xl">Ada</p>
              <p className="text-sm text-foreground/60">Calling…</p>
              <div className="mt-6 flex gap-2">
                <span className="h-2 flex-1 animate-pulse rounded-full bg-primary/30" />
                <span className="h-2 flex-1 animate-pulse rounded-full bg-primary/50 [animation-delay:0.15s]" />
                <span className="h-2 flex-1 animate-pulse rounded-full bg-secondary [animation-delay:0.3s]" />
              </div>
            </div>
            <div className="reveal rounded-3xl border border-white/10 p-5" style={{ animationDelay: "0.15s" }}>
              <p className="text-xs uppercase tracking-wide text-secondary">Status</p>
              <p className="mt-3 font-display text-3xl">Seen today</p>
              <p className="mt-2 text-sm text-paper/70">A photo or a line of text. Gone after 24 hours.</p>
              <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-2/3 rounded-full bg-secondary" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
