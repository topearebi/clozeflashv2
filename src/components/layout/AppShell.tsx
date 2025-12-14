import { Link } from '@tanstack/react-router';
import { Home, Book, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AppShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex min-h-screen flex-col bg-background text-foreground md:flex-row">
            {/* Desktop Sidebar (Visible on md+) */}
            <aside className="hidden w-64 flex-col border-r bg-card md:flex">
                <div className="flex h-16 items-center border-b px-6">
                    <span className="text-xl font-bold text-primary">Clozeflash</span>
                </div>
                <nav className="flex-1 space-y-1 p-4">
                    <NavLinks />
                </nav>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 pb-20 pt-safe md:pb-0">
                {children}
            </main>

            {/* Mobile Bottom Navigation (Visible on small screens) */}
            <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center justify-around border-t bg-card pb-safe md:hidden">
                <NavLinks mobile />
            </nav>
        </div>
    );
}

function NavLinks({ mobile = false }: { mobile?: boolean }) {
    const links = [
        { to: '/', label: 'Home', icon: Home },
        { to: '/storyblocks', label: 'Storyblocks', icon: Book }, // Placeholder route for now
        { to: '/settings', label: 'Settings', icon: Settings },
    ];

    return (
        <>
            {links.map(({ to, label, icon: Icon }) => (
                <Link
                    key={to}
                    to={to}
                    activeProps={{
                        className: mobile ? 'text-primary' : 'bg-primary/10 text-primary',
                    }}
                    inactiveProps={{
                        className: 'text-muted-foreground hover:text-foreground',
                    }}
                    className={cn(
                        'flex items-center transition-colors',
                        mobile
                            ? 'flex-col justify-center space-y-1 p-2 text-xs font-medium'
                            : 'gap-3 rounded-md px-3 py-2 text-sm font-medium'
                    )}
                >
                    <Icon className={cn('h-5 w-5', mobile && 'h-6 w-6')} />
                    <span>{label}</span>
                </Link>
            ))}
        </>
    );
}
