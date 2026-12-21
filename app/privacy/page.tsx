import { Metadata } from "next";
import Link from "next/link";
import React from "react";

export const metadata: Metadata = {
  title: "Privacy Policy | Talkitive",
  description: "How Talkitive collects, uses and stores your data",
};

type SectionProps = {
  title: string;
  children: React.ReactNode;
};

const Section = ({ title, children }: SectionProps) => (
  <section className="mt-8">
    <h2 className="font-display text-lg font-semibold">{title}</h2>
    <div className="mt-2 space-y-3 text-sm leading-6 text-muted">
      {children}
    </div>
  </section>
);

const page = () => {
  return (
    <main className="min-h-dvh bg-canvas px-4 py-12">
      <div className="mx-auto max-w-2xl bg-surface px-6 py-8 sm:rounded-3xl sm:border sm:border-line sm:px-10">
        <h1 className="font-display text-3xl font-semibold tracking-tight">
          Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-muted">
          Last updated: 21 December 2026
        </p>

        <Section title="What we collect">
          <p>
            <strong>Account details:</strong> your name, email address and
            profile picture. If you register with a password, we store a hashed
            version of it, not the password itself.
          </p>
          <p>
            <strong>Google or GitHub sign-in:</strong> your name, email address,
            profile picture and account ID from that provider, plus the sign-in
            tokens it issues. We do not ask for access to your Gmail, Drive,
            contacts or repositories.
          </p>
          <p>
            <strong>Chat content:</strong> the messages and images you send, the
            conversations you are in, and which messages you have seen.
          </p>
        </Section>

        <Section title="How we use it">
          <p>
            We use this data to sign you in, show your profile, deliver
            messages, and show read receipts and online status. We do not sell
            your data or use it for advertising.
          </p>
        </Section>

        <Section title="What other users can see">
          <p>
            Other signed-in users can see your name, profile picture, email
            address, join date and online status. Messages are intended for the
            people in the conversation. They are not end-to-end encrypted.
          </p>
        </Section>

        <Section title="Services we rely on">
          <p>
            Your data is processed by the services that run Talkitive: Vercel
            (hosting), MongoDB (database), Pusher (real-time delivery) and
            Cloudinary (image storage). Google and GitHub handle sign-in if you
            choose them.
          </p>
        </Section>

        <Section title="Cookies">
          <p>
            We use cookies that are needed to sign you in and keep you signed
            in. We do not use advertising cookies.
          </p>
        </Section>

        <Section title="Keeping and deleting your data">
          <p>
            We keep your data while your account exists. Anyone in a
            conversation can delete it, which removes it for everyone in it. To
            have your account and data deleted, contact us. You can also remove
            Talkitive&apos;s access at any time in your Google or GitHub account
            settings.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            For privacy questions or deletion requests, use the support email
            shown for Talkitive on Google&apos;s sign-in screen.
          </p>
        </Section>

        <Link
          href="/"
          className="mt-10 inline-block text-sm font-semibold text-accent hover:underline"
        >
          Back to Talkitive
        </Link>
      </div>
    </main>
  );
};

export default page;
