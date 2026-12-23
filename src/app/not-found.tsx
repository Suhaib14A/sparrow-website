import Link from "next/link";
import { BookButton } from "@/components/Actions";

export const metadata = {
  title: "Page not found | Sparrow Clinic",
  description: "This page does not exist or has moved.",
  // Replaces the site-wide setting, which would ask search engines to list this page.
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="wrap flex flex-col items-start gap-6 py-24">
      <h1 className="text-5xl tracking-tight">Page not found</h1>
      <p>This page does not exist or has moved.</p>
      <div className="flex flex-wrap gap-3">
        <BookButton />
        <Link href="/" className="btn btn-light">Go to the home page</Link>
      </div>
    </div>
  );
}
