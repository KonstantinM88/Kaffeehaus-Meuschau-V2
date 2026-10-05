import Link from "next/link";

export function BrandMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link className={`brand-mark${inverse ? " brand-mark--inverse" : ""}`} href="/">
      <span className="brand-mark__main">Kaffeehaus</span>
      <span className="brand-mark__script">Meuschau</span>
    </Link>
  );
}
