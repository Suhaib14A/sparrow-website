import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbSchema, type Crumb } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

/** Pale teal band with breadcrumbs and the page's only H1. */
export function PageHero({ crumbs, title, intro, className = "" }: { crumbs: Crumb[]; title: string; intro: ReactNode; className?: string }) {
  const trail = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="bg-mist relative overflow-hidden">
      <JsonLd data={breadcrumbSchema(trail)} />
      <div aria-hidden="true" className="border-line-deep absolute -top-64 -right-32 size-[560px] rounded-full border" />
      <div aria-hidden="true" className="bg-mist-deep absolute right-52 -bottom-56 hidden size-80 rounded-full lg:block" />
      <div className={`wrap relative flex flex-col gap-4 pt-8 pb-14 lg:pb-[72px] ${className}`}>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap gap-x-2 text-base">
            {trail.map((crumb, i) =>
              i < trail.length - 1 ? (
                <li key={crumb.path} className="flex gap-2">
                  <Link href={crumb.path} prefetch={false} className="text-teal underline underline-offset-4">{crumb.name}</Link>
                  <span aria-hidden="true">/</span>
                </li>
              ) : (
                <li key={crumb.path} aria-current="page">{crumb.name}</li>
              ),
            )}
          </ol>
        </nav>
        <h1 className="max-w-[18ch] text-[40px] leading-[1.06] tracking-tight sm:text-6xl">{title}</h1>
        <p className="max-w-[46ch] text-xl sm:text-[22px]">{intro}</p>
      </div>
    </section>
  );
}
