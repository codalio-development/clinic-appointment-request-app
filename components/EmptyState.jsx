
        import React from "react";
import { Card, CardBody, Button, Image } from "@heroui/react";
import { Link } from "react-router-dom";
        export default function EmptyState({ title, subtitle, imageUrl }) {
        return (
            <Card className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <CardBody className="p-8 text-center space-y-4">
    <Image removeWrapper src={imageUrl || "https://picsum.photos/seed/clinic/640/360"} alt="Empty" className="mx-auto rounded-xl h-40 w-full object-cover" />
    <h3 className="text-[var(--color-text)] text-lg font-semibold">{title || 'Nothing here yet'}</h3>
    <p className="text-[var(--color-text)] text-sm opacity-80">{subtitle || 'Start by creating your first appointment request.'}</p>
    <Link to="/appointment" className="inline-block">
    <Button className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)]">Request appointment</Button>
    </Link>
    </CardBody>
    </Card>
        );
        }
