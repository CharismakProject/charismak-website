import Link from "next/link";

export default function NotFound() {
  return (
    <main className="st pt-20">
      <section className="st-top min-h-[55vh]">
        <h1>That page isn’t here</h1>
        <p className="st-p">It may have been moved or taken down. Try one of these instead.</p>
        <p className="mt-8 flex flex-wrap gap-x-8 gap-y-4 text-lg">
          <Link href="/" className="st-a">Homepage</Link>
          <Link href="/projects" className="st-a">Projects</Link>
          <Link href="/prices" className="st-a">Material prices</Link>
          <Link href="/contact" className="st-a">Contact</Link>
        </p>
      </section>
    </main>
  );
}
