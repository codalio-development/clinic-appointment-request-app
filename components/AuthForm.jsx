
        import React, { useState } from "react";
import { Card, CardHeader, CardBody, CardFooter, Input, Button, Checkbox, Link as HeroLink } from "@heroui/react";
import { Link } from "react-router-dom";
        export default function AuthForm({ mode }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);

  function handleSubmit() {
  // simple demo handler
  console.log({ mode, name, email, remember });
  }

        return (
            <Card className="max-w-md mx-auto bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardHeader className="p-6">
    <h3 className="text-[var(--color-text)] text-xl font-semibold">{mode === 'signup' ? 'Create your account' : 'Welcome back'}</h3>
    </CardHeader>
    <CardBody className="p-6 pt-0 space-y-4">
    {mode === 'signup' && (
    <Input
    label="Full name"
    labelPlacement="outside-top"
    value={name}
    onValueChange={setName}
    classNames={{
    inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
    label: "text-[var(--color-text)]"
    }}
    placeholder="Jane Doe"
    />
    )}
    <Input
    label="Email"
    labelPlacement="outside-top"
    type="email"
    value={email}
    onValueChange={setEmail}
    classNames={{
    inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
    label: "text-[var(--color-text)]"
    }}
    placeholder="you@example.com"
    />
    <Input
    label="Password"
    labelPlacement="outside-top"
    type="password"
    value={password}
    onValueChange={setPassword}
    classNames={{
    inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
    label: "text-[var(--color-text)]"
    }}
    placeholder="••••••••"
    />
    <div className="flex items-center justify-between">
    <Checkbox isSelected={remember} onValueChange={setRemember} className="text-[var(--color-text)]">Remember me</Checkbox>
    <HeroLink href="#" className="text-[var(--color-primary)] text-sm">Forgot password?</HeroLink>
    </div>
    </CardBody>
    <CardFooter className="p-6 pt-0 flex flex-col gap-3">
    <Button onClick={handleSubmit} className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] w-full">{mode === 'signup' ? 'Create account' : 'Log in'}</Button>
    {mode === 'signup' ? (
    <p className="text-[var(--color-text)] text-sm text-center">Already have an account? <Link to="/" className="text-[var(--color-primary)]">Log in</Link></p>
    ) : (
    <p className="text-[var(--color-text)] text-sm text-center">New here? <Link to="/signup" className="text-[var(--color-primary)]">Create an account</Link></p>
    )}
    </CardFooter>
    </Card>
        );
        }
