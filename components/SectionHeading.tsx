// Section title with a thin line trailing after it, e.g. "experience ————"
export function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="flex flex-1 items-center gap-4 font-display text-3xl font-bold sm:text-4xl">
      {children}
      <span aria-hidden className="h-px max-w-xs flex-1 bg-line" />
    </h2>
  );
}
