import AuthForm from "../components/AuthForm";
import { CalendarIcon, ChatBubbleLeftIcon, CheckIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10">
          <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-secondary)] p-8 md:p-12 shadow-primary">
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{background: 'radial-gradient(800px 400px at 10% 10%, rgba(255,255,255,0.15), transparent), radial-gradient(800px 400px at 90% 90%, rgba(255,255,255,0.15), transparent)'}} />
      <div className="relative z-10 max-w-4xl">
      <h1 className="text-[var(--color-text)] text-4xl md:text-5xl font-extrabold tracking-tight">Book clinic appointments the simple way</h1>
      <p className="text-[var(--color-text)]/90 text-base md:text-lg mt-4 max-w-2xl">Request an appointment in under a minute and we’ll confirm by email or SMS. No phone calls, no waiting on hold.</p>
      <div className="flex flex-col sm:flex-row gap-3 mt-8">
      <Link to="/appointment" className="inline-block">
      <Button size="md" className="rounded-full bg-[var(--color-background)] text-[var(--color-primary)] font-semibold px-8 hover:bg-[var(--color-surface)] transition-all duration-200 hover:scale-105 active:scale-95">Request appointment</Button>
      </Link>
      <Link to="/signup" className="inline-block">
      <Button size="md" variant="bordered" className="rounded-full border-[var(--color-text)] text-[var(--color-text)] font-semibold px-8 hover:bg-[var(--color-background)]/10 transition-all duration-200 hover:scale-105 active:scale-95">Create account</Button>
      </Link>
      </div>
      </div>
      </section>

  <section className="w-full max-w-4xl mx-auto">
      <AuthForm mode="login" />
      </section>
  <section className="w-full">
      <h2 className="text-[var(--color-text)] text-2xl md:text-3xl font-bold text-center mb-6">Why it’s fast and simple</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 space-y-3">
      <CalendarIcon className="w-7 h-7 text-[var(--color-accent)]" />
      <h3 className="text-[var(--color-text)] font-semibold">Request in seconds</h3>
      <p className="text-[var(--color-text)] text-sm opacity-80">Pick a time that works for you, tell us the reason, and hit send.</p>
      </CardBody>
      </Card>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 space-y-3">
      <ChatBubbleLeftIcon className="w-7 h-7 text-[var(--color-secondary)]" />
      <h3 className="text-[var(--color-text)] font-semibold">We confirm for you</h3>
      <p className="text-[var(--color-text)] text-sm opacity-80">We’ll reach out by email or SMS with a quick confirmation.</p>
      </CardBody>
      </Card>
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardBody className="p-6 space-y-3">
      <CheckIcon className="w-7 h-7 text-[var(--color-primary)]" />
      <h3 className="text-[var(--color-text)] font-semibold">Built for clarity</h3>
      <p className="text-[var(--color-text)] text-sm opacity-80">No phone trees or long forms. Just what we need to help you.</p>
      </CardBody>
      </Card>
      </div>
      </section>

      </div>
    </div>
  );
}
