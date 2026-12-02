import Link from "next/link";
import { SplitFlap } from "@/components/split-flap";
import { ArrowUpRight } from "@/components/icons";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[calc(100dvh-80px)] flex-col justify-center py-16">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-4">
        <p className="label !text-ink">Error 404</p>
        <p className="status text-[#d92d20]">Not found</p>
      </div>

      <h1 className="hero-name mt-10">
        <span className="sr-only">Page not found</span>
        <SplitFlap text="Page not found" startDelay={200} stagger={50} steps={9} />
      </h1>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <p className="lede lg:col-span-6">
          This page doesn&rsquo;t exist, or it has moved. Check the address,
          or head back to the homepage.
        </p>
        <div className="flex flex-wrap items-start gap-3 lg:col-span-6 lg:justify-end">
          <Link href="/" className="btn btn--accent">
            Back home
            <ArrowUpRight />
          </Link>
          <Link href="/#work" className="btn btn--ghost">
            See the work
          </Link>
        </div>
      </div>
    </section>
  );
}
