'use client';

import { useState } from 'react';
import { Sidebar } from './sidebar';
import { Header } from './header';

interface AppLayoutProps {
    children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-background">
            <Sidebar
                mobileOpen={mobileSidebarOpen}
                onMobileClose={() => setMobileSidebarOpen(false)}
            />
            {/* Content: no left padding on mobile, pl-64 on desktop */}
            <div className="lg:pl-64">
                <Header onMobileMenuClick={() => setMobileSidebarOpen(true)} />
                <main className="p-4 sm:p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}