"use client";

import Link from "next/link";
import { Home, Flame, Heart, Library, Upload } from "lucide-react";

const navigation = [
  { name: "Home", href: "/browse", icon: Home },
  { name: "Trending", href: "/trending", icon: Flame },
  { name: "Liked Videos", href: "/liked", icon: Heart },
  { name: "Library", href: "/library", icon: Library },
];

export default function Sidebar() {
  return (
    <aside className="fixed bottom-0 left-0 top-16 w-60 border-r border-[#27272A] bg-[#09090B] px-3 py-5">
      <nav className="space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-[#A1A1AA] transition hover:bg-[#18181B] hover:text-white"
            >
              <Icon size={19} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="my-5 border-t border-[#27272A]" />

      <Link
        href="/upload"
        className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-[#A1A1AA] transition hover:bg-[#18181B] hover:text-white"
      >
        <Upload size={19} />
        Upload Video
      </Link>
    </aside>
  );
}
