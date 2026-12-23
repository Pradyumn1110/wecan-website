import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Prabhupada and Gurudeva | Hare Krishna WECAN",
  description: "Our guiding acaryas: His Divine Grace A.C. Bhaktivedanta Swami Prabhupada and His Holiness Mahavishnu Goswami Mahārāja.",
};

export default function AcaryasPage() {
  return (
    <main className="min-h-screen bg-[#f7f3eb] text-[#30251f]">
      <header className="sticky top-0 z-50 border-b border-[#4b2e24]/10 bg-[#f7f3eb]/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
          <Link href="/" className="flex items-center" aria-label="Hare Krishna WECAN home">
            <img src="/We%20can%20Logo.png" alt="Hare Krishna WECAN" className="h-12 w-auto object-contain sm:h-16" />
          </Link>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Acaryas navigation">
            <Link href="/" className="text-sm font-medium text-[#6f4939] transition hover:text-[#a66a35]">Home</Link>
            <a href="#prabhupada" className="text-sm font-medium text-[#6f4939] transition hover:text-[#a66a35]">Prabhupada</a>
            <a href="#gurudeva" className="text-sm font-medium text-[#6f4939] transition hover:text-[#a66a35]">Gurudeva</a>
            <Link href="/calendar" className="text-sm font-medium text-[#6f4939] transition hover:text-[#a66a35]">Calendar</Link>
          </nav>

          <Link href="/" className="rounded-full border border-[#6f4939]/20 px-4 py-2.5 text-sm font-semibold text-[#6f4939] md:hidden">
            Home
          </Link>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-[#4b2e24]/10 bg-[#fffdf9]">
        <div className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#c58b55]/12 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-8 lg:px-12 lg:py-24">
          <Link href="/" className="text-xs font-semibold uppercase tracking-[0.22em] text-[#a66a35]">← Back to home</Link>
          <div className="mt-6 max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a66a35]">Our guiding acaryas</p>
            <h1 className="mt-5 text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-[#392820] sm:text-6xl lg:text-7xl">
              Prabhupada and Gurudeva
            </h1>
            <div className="mt-8 h-px w-20 bg-[#c58b55]" />
          </div>
        </div>
      </section>

      <section id="prabhupada" className="scroll-mt-28">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 lg:px-12 lg:py-24">
          <article className="overflow-hidden rounded-[2.25rem] border border-[#4b2e24]/10 bg-[#fffdf9] shadow-[0_24px_70px_rgba(74,44,30,0.07)]">
            <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
              <div className="min-h-[300px] overflow-hidden bg-[#eee2d4] sm:min-h-[460px] lg:min-h-[620px]">
                <img src="/prabhupada.jpg" alt="His Divine Grace A.C. Bhaktivedanta Swami Prabhupada" className="h-full w-full object-cover object-top" />
              </div>
              <div className="flex flex-col justify-center p-5 sm:p-12 lg:p-16">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a66a35]">Prabhupada</p>
                <h2 className="mt-5 text-3xl font-medium leading-tight tracking-[-0.03em] text-[#392820] sm:text-5xl">
                  His Divine Grace A.C. Bhaktivedanta Swami Prabhupada
                </h2>
                <p className="mt-6 text-base font-semibold text-[#8b6854]">Founder Acharya, ISKCON</p>
                <div className="mt-8 space-y-5 text-base leading-8 text-[#654d40]">
                  <p>
                    HE CAME WITH THE MESSAGE OF THE ABSOLUTE WORLD… His Divine Grace A.C. Bhaktivedanta Swami Prabhupada appeared in this world in 1896 in Calcutta, India. His spiritual master, Srila Bhaktisiddhanta Sarasvati, a prominent religious scholar and the founder of sixty-four Gaudiya Matha’s (Vedic institutes), liked this educated young man and convinced him to dedicate his life to teaching Vedic knowledge.
                  </p>
                  <p>
                    At their first meeting, Srila Bhaktisiddhanta Sarasvati Thakura requested Srila Prabhupada to broadcast Vedic knowledge through the English language. In 1944 Srila Prabhupada started <em>Back to Godhead</em>, an English fortnightly magazine. He retired from married life in 1950 and accepted the renounced order of life (sannyasa) in 1959.
                  </p>
                  <p>
                    At Sri Sri Radha-Damodara Temple, Srila Prabhupada began work on his life’s masterpiece: a multi-volume translation of and commentary on the eighteen-thousand-verse <em>Srimad-Bhagavatam</em>. In 1965 he came to the United States to fulfil the mission of his spiritual master and subsequently founded the International Society for Krsna Consciousness.
                  </p>
                </div>
                <ul className="mt-9 grid gap-3 text-sm sm:grid-cols-2">
                  <li className="rounded-xl bg-[#f7f3eb] px-4 py-4">Established 108 Krsna temples on six continents</li>
                  <li className="rounded-xl bg-[#f7f3eb] px-4 py-4">Wrote approximately seventy books</li>
                  <li className="rounded-xl bg-[#f7f3eb] px-4 py-4">Circled the globe fourteen times</li>
                  <li className="rounded-xl bg-[#f7f3eb] px-4 py-4">Established the Bhaktivedanta Book Trust</li>
                </ul>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section id="gurudeva" className="scroll-mt-28 border-y border-[#4b2e24]/10 bg-[#eee4d7]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-8 lg:px-12 lg:py-24">
          <article className="overflow-hidden rounded-[2.25rem] border border-[#4b2e24]/10 bg-[#f7f3eb] shadow-[0_24px_70px_rgba(74,44,30,0.07)]">
            <div className="grid lg:grid-cols-[1.18fr_0.82fr]">
              <div className="order-2 flex flex-col justify-center p-5 sm:p-12 lg:order-1 lg:p-16">
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a66a35]">Gurudeva</p>
                <h2 className="mt-5 text-3xl font-medium leading-tight tracking-[-0.03em] text-[#392820] sm:text-5xl">
                  His Holiness Mahavishnu Goswami Mahārāja
                </h2>
                <p className="mt-6 text-base font-semibold text-[#8b6854]">A brief profile</p>
                <div className="mt-8 space-y-5 text-base leading-8 text-[#654d40]">
                  <p>
                    Maharaj was born in the outskirts of Mumbai in 1920 on the auspicious day of Dattatreya Purnima in the month of Marga Sirsha. He appeared in a family of Vaishnavas since 8 generations. Maharaj performed His disappearance pastime on 25<sup>th</sup> January 2010 in Mumbai, India at the age of 91.
                  </p>
                  <p>
                    Highly educated, with M.A degrees in both English and Sanskrit, Maharaj was effectively multilingual in Marathi, Hindi, Gujarati, Urdu, Sanskrit and English. Despite all his family commitments, Maharaj remained absorbed in reading and chanting Bhagavad Gita and Srimad Bhagavatam.
                  </p>
                  <p>
                    Maharaj first took darshan of Srila Prabhupada in 1973. Prabhupada instructed him to take sannyasa and preach Krishna Consciousness for the benefit of mankind. Maharaj accepted the renounced order in 1991 and became known as H.H Mahavishnu Gosvami Tridandi Sannyasi.
                  </p>
                  <p>
                    He travelled and preached tirelessly, completing 12 world tours and inspiring the lives of thousands of devotees around the world. In 1996 he arrived in Dwaraka to establish Srila Prabhupada’s missionary activities there, later guiding the construction of the temple and ashram projects in Dwaraka and Rajkot.
                  </p>
                </div>
              </div>

              <div className="order-1 min-h-[300px] overflow-hidden bg-[#e4d3c1] sm:min-h-[460px] lg:order-2 lg:min-h-[620px]">
                <img src="/gurudeva.jpg" alt="His Holiness Mahavishnu Goswami Maharaj" className="h-full w-full object-cover object-top" />
              </div>
            </div>
          </article>
        </div>
      </section>

      <footer className="bg-[#30251f]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <img src="/We%20can%20Logo.png" alt="Hare Krishna WECAN" className="h-14 w-auto brightness-0 invert" />
          <p className="text-sm leading-7 text-white/65">Please Chant - "Hare Krishna Hare Krishna Krishna Krishna Hare Hare Hare Rama Hare Rama Rama Rama Hare Hare" - and be happy.</p>
        </div>
      </footer>
    </main>
  );
}
