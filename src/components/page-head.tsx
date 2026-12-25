/** Heading block shared by the inner pages. */
export function PageHead({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-linear-to-b from-[#c3e2fa] to-white">
      <div className="wrap pb-12 pt-16 sm:pt-24">
        <h1 className="h-page max-w-[17ch]">{title}</h1>
        <p className="mt-6 max-w-[56ch] text-xl sm:text-2xl sm:leading-normal">{children}</p>
      </div>
    </div>
  );
}
