import Link from "next/link";
import React from "react";
import Logo from "../components/Logo";
import AuthForm from "./components/AuthForm";

const SAMPLE = [
  { text: "are we still on for tonight?", own: false },
  { text: "yes! 7:30, the noodle place", own: true },
  { text: "perfect, I'll grab us a table", own: false },
];

const Home = () => {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <section className="hidden flex-col justify-between bg-raised p-12 lg:flex">
        <div className="flex items-center gap-3">
          <Logo />
          <span className="font-display text-xl font-semibold">Talkitive</span>
        </div>
        <div className="max-w-md space-y-2.5" aria-hidden="true">
          {SAMPLE.map(({ text, own }) => (
            <p
              key={text}
              className={
                own
                  ? "ml-auto w-fit rounded-3xl rounded-br-md bg-bubble px-5 py-3 text-lg text-bubble-ink"
                  : "w-fit rounded-3xl rounded-bl-md bg-surface px-5 py-3 text-lg"
              }
            >
              {text}
            </p>
          ))}
        </div>
        <p className="max-w-md font-display text-4xl font-semibold leading-tight tracking-tight">
          Keep the conversation going.
        </p>
      </section>

      <section className="flex flex-col items-center justify-center bg-surface px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-10 flex items-center gap-3 lg:hidden">
            <Logo />
            <span className="font-display text-xl font-semibold">
              Talkitive
            </span>
          </div>
          <AuthForm />
          <p className="mt-10 text-center text-sm text-muted">
            <Link href="/privacy" className="hover:underline">
              Privacy Policy
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
};

export default Home;
