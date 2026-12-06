import Image from "next/image";

export default function Home() {
  return (
    <div className="relative z-10 max-w-2xl mx-auto text-center py-64">
      <div className="flex flex-col gap-4 mb-8">
        <h1 className="text-6xl font-semibold text-on-bg">Lakrits</h1>
        <p className="text-on-bg-variant text-xl">React UI Component Library</p>
      </div>
      <div className="flex flex-row items-center justify-center gap-4 text-base font-medium">
        <a href="https://github.com/paullarkiin/lakrits" target="_blank">
          <button
            type="button"
            className="flex flex-row gap-2 bg-foreground text-white rounded-full px-4 py-2 font-medium hover:cursor-pointer hover:bg-foreground/80"
          >
            <Image
              src="/github.svg"
              alt="GitHub"
              width={16}
              height={16}
              className="invert"
            />
            Github
          </button>
        </a>
        <p className="font-medium">Coming soon</p>
      </div>
    </div>
  );
}
