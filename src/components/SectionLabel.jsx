export default function SectionLabel({ index, title, descriptor }) {
  return (
    <div className="mb-12 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(241,238,232,0.16)] pt-5 md:mb-16">
      <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[1.6px] text-[#e5cbb0]">
        <span className="inline-block h-2 w-2 bg-[#ff8c59]" aria-hidden="true" />
        <span>
          {index} / {title}
        </span>
      </div>
      <span className="font-mono text-[10px] uppercase tracking-[1.6px] text-[#9d9d9d] sm:text-[11px]">
        {descriptor}
      </span>
    </div>
  );
}
