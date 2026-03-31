import AppointmentCard from "../components/AppointmentCard";
import EmptyState from "../components/EmptyState";
import { Button, Card, CardBody, CardFooter, CardHeader, Input, Select, SelectItem, Textarea } from "@heroui/react";
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Appointment() {
    const navigate = useNavigate();
    const [fullName, setFullName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [phone, setPhone] = React.useState("");
    const [department, setDepartment] = React.useState("");
    const [date, setDate] = React.useState("");
    const [time, setTime] = React.useState("");
    const [reason, setReason] = React.useState("");
    function handleReset() {
      setFullName(""); setEmail(""); setPhone(""); setDepartment(""); setDate(""); setTime(""); setReason("");
    }
    function handleSubmit() {
      // Simulate submit
      navigate('/confirmation');
    }
    const sampleRequests = [
      { id: 1, doctor: 'Dr. Lopez', date: '2026-03-10', time: '10:30 AM', status: 'pending', reason: 'Annual checkup' },
      { id: 2, doctor: 'Dermatology', date: '2026-03-12', time: '02:00 PM', status: 'approved', reason: 'Skin rash' },
      { id: 3, doctor: 'Pediatrics', date: '2026-03-15', time: '09:00 AM', status: 'pending', reason: 'Child fever' }
    ];
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
          <section className="w-full">
      <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
      <CardHeader className="p-6">
      <h2 className="text-[var(--color-text)] text-xl font-semibold">Request an appointment</h2>
      </CardHeader>
      <CardBody className="p-6 pt-0 grid grid-cols-1 md:grid-cols-2 gap-4">
      <Input label="Full name" labelPlacement="outside-top" value={fullName} onValueChange={setFullName} placeholder="Jane Doe" classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70", label: "text-[var(--color-text)]" }} />
      <Input label="Email" labelPlacement="outside-top" type="email" value={email} onValueChange={setEmail} placeholder="you@example.com" classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70", label: "text-[var(--color-text)]" }} />
      <Input label="Phone" labelPlacement="outside-top" value={phone} onValueChange={setPhone} placeholder="(555) 000-0000" classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70", label: "text-[var(--color-text)]" }} />
      <Select label="Department" selectedKeys={department ? [department] : []} onSelectionChange={(keys) => setDepartment(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="general">General</SelectItem>
      <SelectItem key="pediatrics">Pediatrics</SelectItem>
      <SelectItem key="dermatology">Dermatology</SelectItem>
      </Select>
      <Input label="Preferred date" labelPlacement="outside-top" type="date" value={date} onValueChange={setDate} classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)]", label: "text-[var(--color-text)]" }} />
      <Select label="Preferred time" selectedKeys={time ? [time] : []} onSelectionChange={(keys) => setTime(Array.from(keys)[0] || "")} classNames={{ trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12", popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl", label: "text-[var(--color-text)]" }}>
      <SelectItem key="09:00 AM">09:00 AM</SelectItem>
      <SelectItem key="10:30 AM">10:30 AM</SelectItem>
      <SelectItem key="02:00 PM">02:00 PM</SelectItem>
      </Select>
      <div className="md:col-span-2">
      <Textarea label="Reason for visit" labelPlacement="outside-top" value={reason} onValueChange={setReason} placeholder="Describe your symptoms or reason for appointment" classNames={{ inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl", input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70", label: "text-[var(--color-text)]" }} />
      </div>
      </CardBody>
      <CardFooter className="p-6 pt-0 flex items-center justify-end gap-3">
      <Button variant="bordered" className="rounded-full border-[var(--color-border)] text-[var(--color-text)]" onClick={handleReset}>Reset</Button>
      <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]" onClick={handleSubmit}>Submit request</Button>
      </CardFooter>
      </Card>
      </section>
  <section className="w-full">
      <h3 className="text-[var(--color-text)] text-lg font-semibold mb-2">Recent requests</h3>
      {sampleRequests.length === 0 ? (
      <EmptyState title="No requests yet" subtitle="After you submit, your requests will appear here." />
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {sampleRequests.map((req) => (
      <AppointmentCard key={req.id} appointment={req} />
      ))}
      </div>
      )}
      </section>
      </div>
    </div>
  );
}
