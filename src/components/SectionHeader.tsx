type Props = {
  label: string;
  title?: string;
};

export function SectionHeader({ label, title }: Props) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          {label}
        </p>
        {title ? (
          <h2 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-foreground sm:text-2xl">
            {title}
          </h2>
        ) : null}
      </div>
    </div>
  );
}
