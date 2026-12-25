/** Heading block shared by the inner pages. */
export function PageHead({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="wrap pb-12 pt-14 sm:pt-20">
      <h1 className="h-page max-w-[20ch]">{title}</h1>
      {children && <p className="mt-5 max-w-[60ch] text-lg">{children}</p>}
    </div>
  );
}
