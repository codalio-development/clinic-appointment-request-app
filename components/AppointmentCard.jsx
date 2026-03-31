
        import React from "react";
import { Card, CardHeader, CardBody, CardFooter, Badge, Button } from "@heroui/react";
import { CalendarIcon, ClockIcon } from "@heroicons/react/24/outline";
        export default function AppointmentCard({ appointment }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl hover:shadow-[var(--color-primary)]/20 transition-shadow">
    <CardHeader className="flex items-center justify-between p-4">
    <div className="flex items-center gap-2">
    <CalendarIcon className="w-5 h-5 text-[var(--color-text)]" />
    <h4 className="text-[var(--color-text)] font-semibold text-base">{appointment.doctor || 'General Practitioner'}</h4>
    </div>
    <Badge color={appointment.status === 'approved' ? 'success' : appointment.status === 'pending' ? 'warning' : 'default'}>
    <span className="text-[var(--color-text)] text-xs capitalize">{appointment.status || 'pending'}</span>
    </Badge>
    </CardHeader>
    <CardBody className="p-4 pt-0">
    <div className="flex items-center gap-2 text-sm">
    <ClockIcon className="w-4 h-4 text-[var(--color-text)]" />
    <p className="text-[var(--color-text)]">{appointment.date || '2026-03-10'} at {appointment.time || '10:30 AM'}</p>
    </div>
    {appointment.reason && (
    <p className="text-[var(--color-text)] text-sm mt-2">Reason: {appointment.reason}</p>
    )}
    </CardBody>
    <CardFooter className="p-4 pt-0">
    <Button size="sm" variant="bordered" className="rounded-full border-[var(--color-border)] text-[var(--color-text)]">View</Button>
    </CardFooter>
    </Card>
        );
        }
