export type Credit = { author: string; source: string; license: string; licenseUrl: string };

/** The Creative Commons licences on these photos require this line. Remove it only with the photo. */
export function PhotoCredit({ credit }: { credit: Credit }) {
  const a = "underline underline-offset-2 hover:text-navy";
  return (
    <span className="text-xs">
      Photo: <a className={a} href={credit.source}>{credit.author}</a>, <a className={a} href={credit.licenseUrl}>{credit.license}</a>, edited
    </span>
  );
}
