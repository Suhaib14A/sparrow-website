import { links } from "@/config/clinic";
import { testimonials } from "@/data/testimonials";
import { Icon } from "./Icon";

export function Testimonials() {
  const empty = testimonials.length === 0;
  const columns = testimonials.length === 1 ? "" : testimonials.length % 3 === 0 ? "md:grid-cols-2 lg:grid-cols-3" : "md:grid-cols-2";
  return (
    <section aria-labelledby="testimonials-heading" className="bg-mist">
      <div className="wrap flex flex-col gap-10 py-20 lg:py-26">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="eyebrow mb-2">Testimonials</p>
            <h2 id="testimonials-heading" className="h-section">What patients say</h2>
            {empty && <p className="mt-4 text-xl">Patients share their experience of the clinic on Google. Read every review there, in their own words.</p>}
          </div>
          <a href={links.reviews} className="btn btn-main">
            Read our Google reviews <Icon name="arrow" size={18} />
          </a>
        </div>
        {!empty && (
          <ul className={`grid gap-4 ${columns}`}>
            {testimonials.map((quote) => (
              <li key={quote}>
                <figure className="card flex h-full flex-col gap-5 p-7">
                  <blockquote className="text-ink">“{quote}”</blockquote>
                  <figcaption className="text-teal mt-auto font-bold">Google reviewer</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
