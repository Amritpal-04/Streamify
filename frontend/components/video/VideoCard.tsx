interface VideoCardProps {
  title: string;
  creator: string;
  views: string;
  duration: string;
  thumbnail: string;
}

export default function VideoCard({
  title,
  creator,
  views,
  duration,
  thumbnail,
}: VideoCardProps) {
  return (
    <article className="group cursor-pointer">
      <div className="relative aspect-video overflow-hidden rounded-xl bg-[#18181B]">
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />

        <span className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs text-white">
          {duration}
        </span>
      </div>

      <div className="mt-3 flex gap-3">
        <div className="h-9 w-9 shrink-0 rounded-full bg-[#8B5CF6]" />

        <div className="min-w-0">
          <h3 className="line-clamp-2 text-sm font-semibold text-white">
            {title}
          </h3>

          <p className="mt-1 text-xs text-[#A1A1AA]">{creator}</p>

          <p className="text-xs text-[#71717A]">{views} views</p>
        </div>
      </div>
    </article>
  );
}
