"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Compass,
  Menu,
  X,
  User,
  ClipboardCheck,
  Sparkles,
  BookOpen,
  Map,
  Bookmark,
  SlidersHorizontal,
  LogOut,
} from "lucide-react";
import { useApp } from "@/context/AppContext";

const WORKSPACE_LINKS = [
  { href: "/profile", label: "Profile", icon: User },
  { href: "/assessment", label: "Assessment", icon: ClipboardCheck },
  { href: "/recommendations", label: "Matches", icon: Sparkles },
  { href: "/careers", label: "Careers", icon: BookOpen },
  { href: "/roadmap", label: "Roadmap", icon: Map },
  { href: "/saved", label: "Saved", icon: Bookmark },
  { href: "/admin", label: "Admin", icon: SlidersHorizontal },
];

export default function AppShell({ children }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useApp();
  const firstName = user?.name ? user.name.split(" ")[0] : "";

  const isLanding = pathname === "/";

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6EE] text-[#2E3A2F]">
      {!isLanding && (
        <header className="sticky top-0 z-40 bg-[#F8F6EE]/95 backdrop-blur-none">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
            <Link
              href="/"
              className="flex items-center gap-2.5 group shrink-0"
            >
              <span className="w-9 h-9 rounded-2xl bg-[#2E3A2F] text-[#F8F6EE] flex items-center justify-center">
                <Compass className="w-4 h-4" />
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-2xl tracking-tight text-[#2E3A2F]">
                  Wayfinder
                </span>
                <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.2em] text-[#6B7F66]">
                  Workspace
                </span>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1.5 bg-[#FFFFFF] px-2 py-1.5 rounded-full tile-shadow">
              {WORKSPACE_LINKS.map((item) => {
                const active =
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href + "/"));
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      active
                        ? "bg-[#2E3A2F] text-[#F8F6EE]"
                        : "text-[#2E3A2F]/75 hover:bg-[#D9C9B2]/45 hover:text-[#2E3A2F]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center gap-2 shrink-0">
              {user ? (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D9C9B2] text-[#2E3A2F] text-xs font-medium">
                  <span>{firstName}</span>
                  <button
                    type="button"
                    onClick={logout}
                    aria-label="Log out"
                    title="Log out"
                    className="p-1 rounded-full hover:bg-[#2E3A2F]/10 transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <Link
                  href={`/login?redirect=${encodeURIComponent(pathname || "/profile")}`}
                  className="px-4 py-2 rounded-full bg-[#D9C9B2] text-[#2E3A2F] text-xs font-medium hover:bg-[#D9C9B2]/80 transition-colors"
                >
                  Log In
                </Link>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle workspace navigation"
              className="lg:hidden p-2.5 rounded-2xl bg-[#FFFFFF] text-[#2E3A2F] tile-shadow"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden px-4 pb-4">
              <div className="bg-[#FFFFFF] rounded-3xl p-3 tile-shadow grid grid-cols-2 gap-2">
                {WORKSPACE_LINKS.map((item) => {
                  const active =
                    pathname === item.href ||
                    (item.href !== "/" && pathname.startsWith(item.href + "/"));
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center gap-2 px-3.5 py-2.5 rounded-2xl text-sm font-medium ${
                        active
                          ? "bg-[#2E3A2F] text-[#F8F6EE]"
                          : "bg-[#F8F6EE] text-[#2E3A2F]"
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </header>
      )}

      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex-1 flex flex-col"
        >
          {children}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}
