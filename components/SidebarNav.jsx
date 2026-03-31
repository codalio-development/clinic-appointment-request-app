
        import React from "react";
import { Card, Button, Avatar, Link as HeroLink } from "@heroui/react";
import { NavLink } from "react-router-dom";
import { HomeIcon, UserCircleIcon, CalendarIcon, CheckIcon } from "@heroicons/react/24/outline";
        export default function SidebarNav({ projectName, routes }) {
        return (
            <aside className="h-full w-full bg-[var(--color-background)] p-4">
    <div className="flex items-center gap-3 mb-6 px-2">
    <Avatar name="CA" className="w-9 h-9 text-[var(--color-text)]" />
    <span className="text-lg font-semibold text-[var(--color-text)]">{projectName}</span>
    </div>

    <nav className="flex flex-col gap-1">
    {routes && routes.map((item) => (
    <NavLink
    key={item.to}
    to={item.to}
    className="group"
    activeClassName="bg-[var(--color-primary)]/10 text-[var(--color-primary)]"
    >
    <div className="flex items-center gap-3 rounded-xl px-3 py-2 transition-colors duration-200 hover:bg-[var(--color-primary)]/10">
    {item.icon && <item.icon className="w-5 h-5 text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]" />}
    <span className="text-sm text-[var(--color-text)] group-[.active]:text-[var(--color-primary)]">{item.label}</span>
    </div>
    </NavLink>
    ))}
    </nav>

    <Card className="mt-6 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl">
    <div className="p-4 space-y-2">
    <p className="text-sm font-semibold text-[var(--color-text)]">Need help?</p>
    <p className="text-xs text-[var(--color-text)]/80">Request an appointment in seconds.</p>
    <HeroLink href="/appointment" className="inline-block">
    <Button size="sm" className="rounded-full bg-[var(--color-primary)] text-[var(--color-text)] hover:opacity-90 transition-colors">New Request</Button>
    </HeroLink>
    </div>
    </Card>
    </aside>
        );
        }
