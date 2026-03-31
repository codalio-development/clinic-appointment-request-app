import AuthForm from "../components/AuthForm";
import { CheckIcon } from "@heroicons/react/24/outline";
import { Button, Card, CardBody, Image } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  return (
    <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-10">
          <section className="w-full max-w-4xl mx-auto">
      <AuthForm mode="signup" />
      </section>
  <section className="w-full">
      <Card className="overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2">
      <Image removeWrapper src="https://picsum.photos/seed/health/640/480" alt="How appointments work" className="h-full w-full object-cover" />
      <CardBody className="p-6 space-y-4">
      <h3 className="text-[var(--color-text)] text-xl font-semibold">How appointments work</h3>
      <ul className="space-y-3">
      <li className="flex items-start gap-2">
      <CheckIcon className="w-5 h-5 mt-0.5 text-[var(--color-primary)]" />
      <p className="text-[var(--color-text)] text-sm">Submit your request with your preferred date, time, and reason.</p>
      </li>
      <li className="flex items-start gap-2">
      <CheckIcon className="w-5 h-5 mt-0.5 text-[var(--color-primary)]" />
      <p className="text-[var(--color-text)] text-sm">Our staff reviews it and confirms availability.</p>
      </li>
      <li className="flex items-start gap-2">
      <CheckIcon className="w-5 h-5 mt-0.5 text-[var(--color-primary)]" />
      <p className="text-[var(--color-text)] text-sm">You receive a confirmation via email or SMS.</p>
      </li>
      </ul>
      <Link to="/appointment" className="inline-block pt-2">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Request an appointment</Button>
      </Link>
      </CardBody>
      </div>
      </Card>
      </section>
      </div>
    </div>
  );
}
