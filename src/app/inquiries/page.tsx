import Header from "@/components/header/header";

export default function Inquiries() {
  return (
    <main className="min-h-screen bg-white">
      <div className="sticky top-0 z-50 flex min-h-[100px] items-center border-b border-neutral-200 bg-white">
        <Header title="Inquiries" light />
      </div>
      <section className="mx-auto flex min-h-[calc(100svh-100px)] max-w-[1400px] flex-col items-center justify-center px-5 py-16 text-center sm:px-8">
        <p className="mb-6 leading-relaxed text-neutral-600">
          Ready to book a session?
        </p>
        <a
          href="https://unscriptedphotographers.com/zoerizzo"
          target="_blank"
          rel="noopener noreferrer"
          className="border border-neutral-900 px-7 py-3 text-xs font-medium uppercase tracking-[0.14em] text-neutral-900 transition-colors hover:bg-neutral-900 hover:text-white"
        >
          Book a session
        </a>
      </section>
    </main>
  );
}
