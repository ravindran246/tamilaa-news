export function Footer() {
  return (
    <footer className="mx-auto mt-10 flex max-w-7xl flex-col justify-between gap-6 bg-neutral-950 px-4 py-8 text-white sm:px-6 lg:flex-row lg:items-start">
      <div>
        <h2 className="mb-2 font-serif text-3xl font-black leading-none text-amber-400">
          Tamilaa News
        </h2>
        <p className="max-w-2xl text-sm leading-7 text-neutral-300 sm:text-base">
          இலங்கை, தமிழகம் மற்றும் உலகத் தமிழர்களுக்கான நம்பகமான செய்தி மேடை.
        </p>
      </div>
      <div className="grid gap-2 text-sm font-bold lg:text-right">
        <a className="transition hover:text-amber-300" href="mailto:editor@tamilaa.news">
          editor@tamilaa.news
        </a>
        <a className="transition hover:text-amber-300" href="/api/news">
          Mock News API
        </a>
      </div>
    </footer>
  );
}
