"use client";

import { Search, Bell, Upload } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 h-16 border-b border-[#27272A] bg-[#09090B]/95 backdrop-blur">
      <div className="flex h-full items-center gap-6 px-6">
        <Link href="/browse" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#8B5CF6]">
            <span className="font-bold text-white">S</span>
          </div>

          <span className="text-xl font-bold text-white">Streamify</span>
        </Link>

        <div className="mx-auto flex w-full max-w-xl items-center rounded-lg border border-[#27272A] bg-[#18181B] px-4">
          <Search size={18} className="text-[#71717A]" />

          <input
            type="text"
            placeholder="Search videos..."
            className="w-full bg-transparent px-3 py-2.5 text-sm text-white outline-none placeholder:text-[#71717A]"
          />
        </div>

        <Link href="/upload">
          <Upload
            size={20}
            className="text-[#A1A1AA] transition hover:text-white"
          />
        </Link>

        <Bell
          size={20}
          className="text-[#A1A1AA] transition hover:text-white"
        />

        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#8B5CF6] font-semibold text-white">
          A
        </div>
      </div>
    </header>
  );
}
