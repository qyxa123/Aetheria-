import DreamForm from "@/components/DreamForm";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-500/10 via-black to-black px-6 py-12 font-sans md:px-12">
      <main className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="col-span-12 rounded-3xl border border-white/10 bg-black/40 p-8 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <h1 className="font-serif text-4xl tracking-tight text-white">
                Dream & Life Path Visualizer
              </h1>
              <Image
                src="/next.svg"
                alt="Next.js"
                width={88}
                height={24}
                className="opacity-60 invert"
              />
            </div>
            <p className="mt-3 max-w-2xl text-sm text-white/70">
              Write your dream or goal. Aetheria extracts deep psychology, symbolism, a cinematic art style, and generates a vivid visual.
            </p>
          </div>

          <div className="col-span-12 md:col-span-9">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
              <DreamForm />
            </div>
          </div>
          <div className="col-span-12 md:col-span-3">
            <div className="grid grid-cols-1 gap-6">
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-violet-500/10 to-cyan-500/10 p-6 text-white backdrop-blur-xl">
                <h3 className="font-serif text-2xl">Bento Grid</h3>
                <p className="mt-2 text-sm text-white/80">
                  Glassmorphic cards, responsive for iPhone 17 Pro and 4K displays.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-black/40 p-6 text-white backdrop-blur-xl">
                <h3 className="font-serif text-2xl">Palette</h3>
                <p className="mt-2 text-sm text-white/80">
                  Deep Charcoal, Violet Glow, Electric Cyan.
                </p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-black/40 p-6 text-white backdrop-blur-xl">
                <h3 className="font-serif text-2xl">Engine</h3>
                <p className="mt-2 text-sm text-white/80">
                  Configured via Settings (localStorage)
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
