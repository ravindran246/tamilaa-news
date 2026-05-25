import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto min-h-[46vh] max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="mb-3 text-4xl font-black leading-tight text-neutral-950 sm:text-5xl">
        செய்தி கிடைக்கவில்லை
      </h1>
      <p className="mb-5 leading-8 text-neutral-700">
        நீங்கள் தேடிய பக்கம் மாற்றப்பட்டிருக்கலாம் அல்லது நீக்கப்பட்டிருக்கலாம்.
      </p>
      <Link className="font-black text-red-700 hover:text-red-900" href="/">
        முகப்புக்கு திரும்புக
      </Link>
    </main>
  );
}
