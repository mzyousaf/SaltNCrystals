/** Heading block shared by the inner pages. */
export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="wrap pb-8 pt-9 sm:pb-12 sm:pt-20">
      <h1 className="h-page max-w-[20ch]">{title}</h1>
      {children && <p className="mt-4 max-w-[60ch] text-lg">{children}</p>}
    </div>
  );
}
