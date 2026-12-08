import type { Metadata } from "next";

import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy notice — HeyZup",
  description: "How HeyZup uses your phone number and messages.",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16">
      <p className="text-sm font-medium uppercase tracking-[0.18em] text-primary">Privacy</p>
      <h1 className="mt-3 font-display text-4xl text-ink">A plain-language notice.</h1>
      <div className="mt-8 space-y-6 text-base leading-7 text-foreground/85">
        <p>
          HeyZup is a messaging app. This page explains what we use your information for. It is
          written for people using the product, not as a substitute for legal advice.
        </p>
        <h2 className="font-display text-2xl text-ink">Your phone number</h2>
        <p>
          Your mobile number is your HeyZup account. When you sign up, we send a one-time code by
          SMS so we can confirm the number is yours. We use that number to recognize you when you
          come back, and so other people can find the account they already know.
        </p>
        <h2 className="font-display text-2xl text-ink">Messages, calls, and status</h2>
        <p>
          Chats, photos, voice notes, and status updates are stored so they can be delivered to the
          people in the conversation. A status is removed after 24 hours. Call audio and video are
          used to connect the call while it is happening.
        </p>
        <h2 className="font-display text-2xl text-ink">Profile</h2>
        <p>
          The name, about line, and photo you add are shown to people you talk to. You can change
          them in the app.
        </p>
        <h2 className="font-display text-2xl text-ink">Questions</h2>
        <p>
          Write to{" "}
          <a className="text-primary underline" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          .
        </p>
      </div>
    </main>
  );
}
