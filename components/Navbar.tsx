import Link from "next/link";

const navItems = ["இலங்கை", "தமிழகம்", "உலகம்", "வணிகம்", "விளையாட்டு", "கலை"];

export function Navbar() {
  return (
    <header>
      <div className="mx-auto flex max-w-7xl flex-col gap-1 bg-neutral-950 px-4 py-2 text-xs text-white sm:flex-row sm:items-center sm:justify-between lg:px-6">
        <span>தமிழ் செய்திகளின் தெளிவான குரல்</span>
        <span>Colombo | Chennai | Global Tamil</span>
      </div>
      <nav
        className="mx-auto flex max-w-7xl flex-col gap-4 border-b border-neutral-200 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between"
        aria-label="முதன்மை வழிசெலுத்தல்"
      >
        <Link
          className="flex items-baseline gap-1 font-serif text-4xl font-black leading-none sm:text-5xl"
          href="/"
        >
          <span className="text-red-700">Tamilaa</span>
          <strong className="text-neutral-950">News</strong>
        </Link>
        <div className="flex flex-wrap gap-1">
          {navItems.map((item) => (
            <a
              className="border-b-[3px] border-transparent px-3 py-2 text-sm font-extrabold text-neutral-700 transition hover:border-red-700 hover:text-red-700"
              href={`/#${item}`}
              key={item}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
