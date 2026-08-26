import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import VideoCard from "@/components/video/VideoCard";

export default function DesignSystemPage() {
  return (
    <main className="min-h-screen bg-[#09090B] p-10 text-white">
      {/* Title */}
      <h1 className="mb-2 text-3xl font-bold">Streamify Design System</h1>

      <p className="mb-10 text-[#A1A1AA]">
        Shared UI components for the Streamify application.
      </p>

      {/* COLORS */}
      <section className="mb-12">
        <h2 className="mb-5 text-xl font-semibold">Colors</h2>

        <div className="flex gap-4">
          <div>
            <div className="h-20 w-32 rounded-lg bg-[#8B5CF6]" />
            <p className="mt-2 text-sm">Primary</p>
          </div>

          <div>
            <div className="h-20 w-32 rounded-lg bg-[#18181B] border border-[#27272A]" />
            <p className="mt-2 text-sm">Surface</p>
          </div>

          <div>
            <div className="h-20 w-32 rounded-lg bg-[#27272A]" />
            <p className="mt-2 text-sm">Elevated</p>
          </div>
        </div>
      </section>

      {/* BUTTONS */}
      <section className="mb-12">
        <h2 className="mb-5 text-xl font-semibold">Buttons</h2>

        <div className="flex gap-4">
          <Button>Primary Button</Button>

          <Button variant="secondary">Secondary Button</Button>

          <Button variant="ghost">Ghost Button</Button>

          <Button variant="danger">Delete</Button>
        </div>
      </section>

      {/* INPUT */}
      <section className="mb-12 max-w-md">
        <h2 className="mb-5 text-xl font-semibold">Input</h2>

        <Input label="Search" placeholder="Search videos..." />
      </section>

      {/* VIDEO CARD */}
      <section>
        <h2 className="mb-5 text-xl font-semibold">Video Card</h2>

        <div className="max-w-sm">
          <VideoCard
            title="Learn System Design in 30 Minutes"
            creator="Streamify Academy"
            views="1.2M"
            duration="12:45"
            thumbnail="https://images.unsplash.com/photo-1499750310107-5fef28a66643"
          />
        </div>
      </section>
    </main>
  );
}
