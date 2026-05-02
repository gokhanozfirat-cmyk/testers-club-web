type VideoCardProps = {
  title: string;
  videoId: string;
};

export function VideoCard({ title, videoId }: VideoCardProps) {
  return (
    <article className="glass-card rounded-[24px] p-4 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40">
      <div className="aspect-video overflow-hidden rounded-[18px] bg-slate-950">
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${videoId}?rel=0`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
    </article>
  );
}
