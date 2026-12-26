export type Credit = { author: string; source: string; license: string; licenseUrl: string };

/** Credit the photo's licence asks for, behind a small icon. Place inside a `relative` box around the photo. */
export function PhotoCredit({ credit }: { credit: Credit }) {
  const a = "underline underline-offset-2";
  return (
    <details className="absolute bottom-0 right-0 text-[0.8rem] leading-snug text-white">
      <summary aria-label="Photo information" className="grid size-11 cursor-pointer list-none place-items-center [&::-webkit-details-marker]:hidden">
        <span aria-hidden className="grid size-5 place-items-center rounded-full bg-black/40 text-xs font-semibold">i</span>
      </summary>
      <p className="absolute bottom-11 right-2 w-max max-w-64 rounded-[4px] bg-deep px-3 py-2">
        Photo: <a className={a} href={credit.source}>{credit.author}</a>, <a className={a} href={credit.licenseUrl}>{credit.license}</a>, edited
      </p>
    </details>
  );
}
