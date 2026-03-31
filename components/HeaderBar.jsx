
        import React, { useEffect, useState } from "react";
import { Input, Switch, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Avatar, Badge, Button } from "@heroui/react";
import { MagnifyingGlassIcon, BellIcon, SunIcon, MoonIcon } from "@heroicons/react/24/outline";
        export default function HeaderBar({ onSearch, onToggleTheme, notificationsCount }) {
  const [search, setSearch] = useState("");
  const [isLight, setIsLight] = useState(typeof document !== 'undefined' ? (document.documentElement.getAttribute('data-theme') === 'light') : false);

  useEffect(() => {
  const handle = globalThis.setTimeout(() => {
  if (onSearch) onSearch(search);
  }, 300);
  return () => globalThis.clearTimeout(handle);
  }, [search]);
        return (
            <header className="w-full bg-[var(--color-background)]/80 backdrop-blur-md border-b border-[var(--color-border)]">
    <div className="flex items-center justify-between gap-3 px-4 py-3">
    <div className="flex-1 max-w-xl">
    <Input
    aria-label="Search"
    label="Search"
    labelPlacement="outside-top"
    value={search}
    onValueChange={setSearch}
    classNames={{
    base: "w-full",
    inputWrapper: "input-focus-primary bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl",
    input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
    label: "text-[var(--color-text)]"
    }}
    startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)] pointer-events-none" />}
    placeholder="Search appointments, doctors..."
    />
    </div>

    <div className="flex items-center gap-3">
    <Switch
    aria-label="Toggle theme"
    isSelected={isLight}
    onValueChange={(v) => { setIsLight(v); onToggleTheme && onToggleTheme(v ? 'light' : 'dark'); }}
    size="md"
    className="text-[var(--color-text)]"
    thumbIcon={({isSelected, className}) => isSelected ? <SunIcon className={`${className} text-[var(--color-text)]`} /> : <MoonIcon className={`${className} text-[var(--color-text)]`} />}
    />

    <Dropdown>
    <DropdownTrigger>
    <Badge content={notificationsCount > 0 ? String(notificationsCount) : undefined} color="danger">
    <Button isIconOnly className="rounded-full bg-[var(--color-surface)] border border-[var(--color-border)]">
    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
    </Button>
    </Badge>
    </DropdownTrigger>
    <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[240px]" }}>
    <DropdownItem key="none" className="text-[var(--color-text)]">No new notifications</DropdownItem>
    </DropdownMenu>
    </Dropdown>

    <Dropdown>
    <DropdownTrigger>
    <Button className="rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] px-2">
    <div className="flex items-center gap-2">
    <Avatar name="U" size="sm" className="text-[var(--color-text)]" />
    <span className="hidden md:inline text-sm text-[var(--color-text)]">Account</span>
    </div>
    </Button>
    </DropdownTrigger>
    <DropdownMenu aria-label="User actions" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[200px]" }}>
    <DropdownItem key="profile" className="text-[var(--color-text)]">Profile</DropdownItem>
    <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
    <DropdownItem key="logout" color="danger" className="text-[var(--color-text)]">Logout</DropdownItem>
    </DropdownMenu>
    </Dropdown>
    </div>
    </div>
    </header>
        );
        }
