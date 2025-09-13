import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { GraduationCap, Menu, X } from 'lucide-react';
import { Button } from './ui/Button';
import { cn } from '../lib/utils';

export function AppShell({ children, variant = 'default' }) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const navigation = [
    { name: 'Learn', href: '#learn', icon: GraduationCap },
    { name: 'Practice', href: '#practice', icon: GraduationCap },
    { name: 'Analyze', href: '#analyze', icon: GraduationCap },
    { name: 'Audit', href: '#audit', icon: GraduationCap },
  ];

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/60">
        <div className="container flex h-16 items-center justify-between px-4 mx-auto max-w-7xl">
          <div className="flex items-center gap-4">
            {variant === 'sidebar' && (
              <Button
                variant="icon"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="md:hidden"
              >
                {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            )}
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">CoinGuide.ai</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <ConnectButton />
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        {variant === 'sidebar' && (
          <>
            {/* Mobile backdrop */}
            {sidebarOpen && (
              <div 
                className="fixed inset-0 z-40 bg-black/50 md:hidden" 
                onClick={() => setSidebarOpen(false)}
              />
            )}
            
            {/* Sidebar */}
            <aside className={cn(
              'fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 bg-surface border-r border-border transition-transform md:relative md:translate-x-0',
              sidebarOpen ? 'translate-x-0' : '-translate-x-full'
            )}>
              <nav className="p-4 space-y-2">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                    onClick={() => setSidebarOpen(false)}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.name}
                  </a>
                ))}
              </nav>
            </aside>
          </>
        )}

        {/* Main content */}
        <main className={cn(
          'flex-1 min-h-[calc(100vh-4rem)]',
          variant === 'sidebar' && 'md:ml-0'
        )}>
          {children}
        </main>
      </div>
    </div>
  );
}