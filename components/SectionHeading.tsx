type SectionHeadingProps = {
  kicker?: string;
  title: string;
};

export function SectionHeading({ kicker, title }: SectionHeadingProps) {
  return (
    <div className="mb-5 flex items-end justify-between gap-3 border-b-[3px] border-neutral-950 pb-2">
      {kicker ? (
        <span className="text-xs font-black uppercase tracking-normal text-red-700 sm:text-sm">
          {kicker}
        </span>
      ) : null}
      <h2 className="text-right text-2xl font-black leading-snug text-neutral-950 sm:text-3xl">
        {title}
      </h2>
    </div>
  );
}
