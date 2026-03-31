import { CheckIcon } from "@heroicons/react/24/outline";
import { Badge, Button, Card, CardBody, CardFooter, CardHeader, Switch } from "@heroui/react";
import React from "react";
import { Link } from "react-router-dom";

export default function Confirmation() {
    const [emailUpdates, setEmailUpdates] = React.useState(true);
    const [smsUpdates, setSmsUpdates] = React.useState(false);
    const [pushUpdates, setPushUpdates] = React.useState(false);
    function handleSave() {
      console.log({ emailUpdates, smsUpdates, pushUpdates });
    }
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl overflow-hidden">
      <CardHeader className="p-6 flex items-center gap-3">
      <div className="w-10 h-10 rounded-full bg-[var(--color-primary)]/20 flex items-center justify-center">
      <CheckIcon className="w-6 h-6 text-[var(--color-primary)]" />
      </div>
      <div>
      <h2 className="text-[var(--color-text)] text-xl font-semibold">Request sent</h2>
      <p className="text-[var(--color-text)]/80 text-sm">We’ll confirm your appointment shortly.</p>
      </div>
      <div className="ml-auto">
      <Badge color="success"><span className="text-[var(--color-text)] text-xs">Sent</span></Badge>
      </div>
      </CardHeader>
      <CardBody className="p-6 pt-0">
      <p className="text-[var(--color-text)] text-sm">Thanks for your request. You’ll receive an email or SMS with details once we confirm availability. You can update your notification preferences below.</p>
      </CardBody>
      <CardFooter className="p-6 pt-0">
      <Link to="/" className="inline-block ml-auto">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Back to home</Button>
      </Link>
      </CardFooter>
      </Card>
      </section>

  <section className="w-full">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6">
      <h3 className="text-[var(--color-text)] text-lg font-semibold">Notification preferences</h3>
      </CardHeader>
      <CardBody className="p-6 pt-0 space-y-4">
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Email updates</span>
      <Switch isSelected={emailUpdates} onValueChange={setEmailUpdates} />
      </div>
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">SMS updates</span>
      <Switch isSelected={smsUpdates} onValueChange={setSmsUpdates} />
      </div>
      <div className="flex items-center justify-between">
      <span className="text-[var(--color-text)] text-sm">Push notifications</span>
      <Switch isSelected={pushUpdates} onValueChange={setPushUpdates} />
      </div>
      </CardBody>
      <CardFooter className="p-6 pt-0 flex justify-end">
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onClick={handleSave}>Save preferences</Button>
      </CardFooter>
      </Card>
      </section>
      </div>
    </div>
  );
}
