"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { site } from "@/lib/site";

type Props = { products: { slug: string; name: string }[] };

function compose(data: FormData) {
  const v = (k: string) => String(data.get(k) ?? "").trim();
  const lines = [
    ["Name", v("name")],
    ["Company", v("company")],
    ["Product", v("product")],
    ["Quantity", v("quantity")],
    ["Destination", v("country")],
  ].filter(([, value]) => value).map(([k, value]) => `${k}: ${value}`);
  return { subject: `Quote request: ${v("product")}`, body: `${lines.join("\n")}\n\n${v("message")}`.trim() };
}

export function EnquiryForm({ products }: Props) {
  const slug = useSearchParams().get("product");
  const selected = products.find((p) => p.slug === slug)?.name ?? "";
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const { subject, body } = compose(new FormData(e.currentTarget));
    setDraft(`${subject}\n\n${body}`);
    setCopied(false);
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  const label = "mb-1.5 block font-bold text-navy";
  return (
    <form onSubmit={onSubmit} className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={label}>Your name</label>
        <input id="name" name="name" required autoComplete="name" className="field" />
      </div>
      <div>
        <label htmlFor="company" className={label}>Company (optional)</label>
        <input id="company" name="company" autoComplete="organization" className="field" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="product" className={label}>Product</label>
        <select id="product" name="product" required key={selected} defaultValue={selected} className="field">
          <option value="" disabled>Choose a product</option>
          {products.map((p) => <option key={p.slug}>{p.name}</option>)}
          <option>Several products</option>
          <option>Private-label packaging</option>
        </select>
      </div>
      <div>
        <label htmlFor="quantity" className={label}>Quantity (optional)</label>
        <input id="quantity" name="quantity" className="field" />
      </div>
      <div>
        <label htmlFor="country" className={label}>Destination country</label>
        <input id="country" name="country" required autoComplete="country-name" className="field" />
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>Details</label>
        <textarea id="message" name="message" required rows={5} maxLength={1500} aria-describedby="message-hint" className="field" />
        <p id="message-hint" className="mt-1.5 text-base">Grain or piece size, packaging, and anything else we should know.</p>
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn">Write the email</button>
        <p className="mt-3 text-base">This opens your email app with the message filled in, ready to send.</p>
      </div>
      <div role="status" className="sm:col-span-2">
        {draft && (
          <div className="rounded-lg bg-sky p-6">
            <p>
              If your email app didn’t open, copy the message and send it to <a className="link" href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
            <pre className="my-4 whitespace-pre-wrap break-words font-sans text-base text-navy">{draft}</pre>
            <button type="button" onClick={copy} className="link cursor-pointer">{copied ? "Copied" : "Copy message"}</button>
          </div>
        )}
      </div>
    </form>
  );
}
