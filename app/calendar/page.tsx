"use client";

import { useState } from "react";

type CalendarDay = {
  date: number;
  weekday: string;
  tithi: string;
  paksa: "G" | "K";
  naksatra: string;
  fast: boolean;
  events: string[];
  breakFast?: string;
};

const january2027: CalendarDay[] = [
  { date: 1, weekday: "Friday", tithi: "Navami", paksa: "K", naksatra: "Citra", fast: false, events: [] },
  { date: 2, weekday: "Saturday", tithi: "Dasami", paksa: "K", naksatra: "Swati", fast: false, events: [] },
  { date: 3, weekday: "Sunday", tithi: "Ekadasi (suitable for fasting)", paksa: "K", naksatra: "Visakha", fast: true, events: ["Fasting for Saphala Ekadasi", "Sri Devananda Pandita -- Disappearance"] },
  { date: 4, weekday: "Monday", tithi: "Dvadasi", paksa: "K", naksatra: "Anuradha", fast: false, events: [], breakFast: "07:12 (sunrise) - 10:53 (1/3 of daylight) LT" },
  { date: 5, weekday: "Tuesday", tithi: "Trayodasi", paksa: "K", naksatra: "Jyestha", fast: false, events: ["Sri Mahesa Pandita -- Disappearance", "Sri Uddharana Datta Thakura -- Disappearance"] },
  { date: 6, weekday: "Wednesday", tithi: "Caturdasi", paksa: "K", naksatra: "Mula", fast: false, events: [] },
  { date: 7, weekday: "Thursday", tithi: "Amavasya", paksa: "K", naksatra: "Purva-asadha", fast: false, events: [] },
  { date: 8, weekday: "Friday", tithi: "Pratipat", paksa: "G", naksatra: "Purva-asadha", fast: false, events: ["Sri Locana Dasa Thakura -- Appearance"] },
  { date: 9, weekday: "Saturday", tithi: "Dvitiya", paksa: "G", naksatra: "Uttara-asadha", fast: false, events: [] },
  { date: 10, weekday: "Sunday", tithi: "Tritiya", paksa: "G", naksatra: "Sravana", fast: false, events: ["Srila Jiva Gosvami -- Disappearance", "Sri Jagadisa Pandita -- Disappearance"] },
  { date: 11, weekday: "Monday", tithi: "Tritiya", paksa: "G", naksatra: "Dhanista", fast: false, events: [] },
  { date: 12, weekday: "Tuesday", tithi: "Caturthi", paksa: "G", naksatra: "Satabhisa", fast: false, events: [] },
  { date: 13, weekday: "Wednesday", tithi: "Pancami", paksa: "G", naksatra: "Purva-bhadra", fast: false, events: [] },
  { date: 14, weekday: "Thursday", tithi: "Sasti", paksa: "G", naksatra: "Uttara-bhadra", fast: false, events: ["Makara Sankranti (Sun enters Capricorn on 14 Jan, 21:02 LT)"] },
  { date: 15, weekday: "Friday", tithi: "Saptami", paksa: "G", naksatra: "Revati", fast: false, events: ["Ganga Sagara Mela"] },
  { date: 16, weekday: "Saturday", tithi: "Astami", paksa: "G", naksatra: "Asvini", fast: false, events: [] },
  { date: 17, weekday: "Sunday", tithi: "Navami", paksa: "G", naksatra: "Bharani", fast: false, events: [] },
  { date: 18, weekday: "Monday", tithi: "Dasami", paksa: "G", naksatra: "Krittika", fast: false, events: [] },
  { date: 19, weekday: "Tuesday", tithi: "Ekadasi (suitable for fasting)", paksa: "G", naksatra: "Rohini", fast: true, events: ["Trisprsa Mahadvadasi", "Fasting for Putrada Ekadasi"] },
  { date: 20, weekday: "Wednesday", tithi: "Trayodasi", paksa: "G", naksatra: "Mrigasira", fast: false, events: ["Break fast 07:14 (sunrise) - 10:58 (1/3 of daylight) LT", "Sri Jagadisa Pandita -- Appearance"] },
  { date: 21, weekday: "Thursday", tithi: "Caturdasi", paksa: "G", naksatra: "Ardra", fast: false, events: [] },
  { date: 22, weekday: "Friday", tithi: "Purnima", paksa: "G", naksatra: "Punarvasu", fast: false, events: ["Sri Krsna Pusya Abhiseka"] },
  { date: 23, weekday: "Saturday", tithi: "Pratipat", paksa: "K", naksatra: "Pusyami", fast: false, events: [] },
  { date: 24, weekday: "Sunday", tithi: "Dvitiya", paksa: "K", naksatra: "Magha", fast: false, events: [] },
  { date: 25, weekday: "Monday", tithi: "Tritiya", paksa: "K", naksatra: "Purva-phalguni", fast: false, events: [] },
  { date: 26, weekday: "Tuesday", tithi: "Pancami", paksa: "K", naksatra: "Uttara-phalguni", fast: false, events: ["Sri Ramacandra Kaviraja -- Disappearance", "Srila Gopala Bhatta Gosvami -- Appearance"] },
  { date: 27, weekday: "Wednesday", tithi: "Sasti", paksa: "K", naksatra: "Hasta", fast: false, events: ["Sri Jayadeva Gosvami -- Disappearance"] },
  { date: 28, weekday: "Thursday", tithi: "Saptami", paksa: "K", naksatra: "Citra", fast: false, events: ["Sri Locana Dasa Thakura -- Disappearance"] },
  { date: 29, weekday: "Friday", tithi: "Astami", paksa: "K", naksatra: "Swati", fast: false, events: [] },
  { date: 30, weekday: "Saturday", tithi: "Navami", paksa: "K", naksatra: "Visakha", fast: false, events: [] },
  { date: 31, weekday: "Sunday", tithi: "Dasami", paksa: "K", naksatra: "Anuradha", fast: false, events: [] },
];

const weekdays = [
  { short: "SUN", full: "Sunday" },
  { short: "MON", full: "Monday" },
  { short: "TUE", full: "Tuesday" },
  { short: "WED", full: "Wednesday" },
  { short: "THU", full: "Thursday" },
  { short: "FRI", full: "Friday" },
  { short: "SAT", full: "Saturday" },
];

const transcendentalMellows = [
  "Just be sincere in your day to day life. Remember Krishna sincerely. Just remember Him. Does it take so much effort to remember? It is not a show. In your own time just remember Him. Where is the difficulty?",
  "To satisfy Krishna means, try to follow the tenets prescribed by Him in the Bhagavad Gita, and recommended by Him in the Srimad Bhagavatam. This is the way.",
  "Never make anything related to Krishna, a ritual. Never... Every day is a new day. Every day we have to put our hands together and every day we should be prepared to be grateful to Krishna.",
  "We do anything and everything but we don't plan for our death. We don't even think about it. For death, this maturity must be there.",
  "na bhaved grāhyam indriyaiḥ. By our senses we cannot grāhya (grasp).",
  "So there must be transcendental senses. And transcendental senses means the maturity to understand. The senses have got to be purified by continuous chanting Bhagavad Gita and Srimad Bhagavatam.",
  "We don't expect any respect, we should not expect even any praise from others. We completely mind our own sadhana.",
  "We should have genuine attitude. But what we do is, we try to pose as a devotee, but detachment is not there. The thing is, we should be satisfied with minimum and we should 'decrease the minimum'.",
  "Your seriousness in Krishna consciousness is tested by how long you can spend with Srimad Bhagavatam.",
  "We never learn our lessons until and unless we come to Krishna. And that is why million births have gone by and hopefully million births will not go by so that we learn our lesson that nothing is in our hands and everything is in His hands.",
  "If we want to do uninterrupted devotional service (bhakti), Srimad Bhagavatam gives us the secret, that you should become unmotivated.",
  "THERE IS NO ALTERNATIVE TO 'SINCERITY'. UNLESS YOU ARE SINCERE, YOU CANNOT BE 'SERIOUS'.",
  "The Gopis glorify Krishna by singing 'Jayati te 'dhikam janmana vraja' — By Krishna's appearance even the land is glorified. When even a land is glorified by Krishna's appearance, will you not be glorified if you chant His names (sincerely)?",
  "But, real festival is when the mind remembers Krishna. That is the real festival. Daily we can do. We don't have to make it known to others, but we can be intense in our remembrance.",
  "The sun may set on the body of a Vaishnava, but it never sets on his teachings and instructions. As long as we are in the platform of Srimad Bhagavatam, we will never lose the connection to the acharyas and spiritual masters.",
  "To counteract 'envy' we must completely forget our 'sense gratification'.",
  "Krishna consciousness, whatever it may do to us, one thing it definitely does is it improves our health.",
  "Forgiving doesn't demand that you maintain a close relationship with the person. But forgiving always brings you closer to Krishna. We practice forgiveness because we value our relationship with Krsna more than we desire to see our enemy punished.",
  "Unfavorable activities cannot be performed if you roast the seeds of our ideas by devotional service.",
  "Heart should be full of Krishna. Don't take things to heart.",
  "Be reasonable with all the living entities. We are not dealing with dead-bodies.",
  "With the sword of knowledge, it is time now to become even more fixed in the fact that our approach to devotional service should not have any material motivation. 'Material motivation binds us even as devotees'.",
  "We may not be pure, but we must try to change ourselves. The sincere attempt will attract Krishna.",
  "These increasing necessities are putting us in the vicious circle of birth, death, old age and disease. If you decrease our necessities, then you win.",
  "If you want to go to Krishna, then you have to forget about sense gratification.",
  "We should be very particular, that whatever we are consuming from anybody, we should in any form return it.",
  "Chanting our (japa) rounds, Gayatris... they are all (our) appointments with Krishna.",
  "Unless you make your life to the most possible simple way, you will not have the time to go through the scriptures or understand the scriptures. This is the main instruction of the scriptures.",
  "Four regulative principles have got to be strictly followed. It is four - not three or three and a half.",
  "Take out some time everyday from your busy life and try to find a quiet corner in your place and chant (Hare Krishna) or read Srila Prabhupada's books. This way try to be alone with Krishna.",
  "You have to realise. You have to hear first-Shravanam. Then Supathan-you have to study. Hearing & studying alone is not enough, then Vicaarana paro — again & again you have to think over these things. Then your intellect will help you. Nobody else can help you. Srila Prabhupada has given the process.",
  "Every soul is unique. Understand your position and conduct your activities according to the instructions of Bhagavatam. Be honest, remember Krishna intensely in all your activities. Don't hanker and you will have your freedom to preach. This I guarantee.",
];

const januaryByLocation: Record<"India" | "New Zealand" | "Australia", CalendarDay[]> = {
  India: january2027,
  "New Zealand": january2027.map((day) => {
    if (day.date === 4) return { ...day, breakFast: "06:12 (sunrise) - 10:43 (1/3 of daylight) LT" };
    if (day.date === 20) {
      return {
        ...day,
        breakFast: "06:12 (sunrise) - 10:48 (1/3 of daylight) LT",
        events: day.events.map((event) => event.startsWith("Break fast") ? "Break fast 06:12 (sunrise) - 10:48 (1/3 of daylight) LT" : event),
      };
    }
    return day;
  }),
  Australia: january2027.map((day) => {
    if (day.date === 4) return { ...day, breakFast: "05:48 (sunrise) - 10:25 (1/3 of daylight) LT" };
    if (day.date === 20) return { ...day, breakFast: "05:51 (sunrise) - 10:29 (1/3 of daylight) LT" };
    return day;
  }),
};

const locationDetails = {
  India: { label: "Bombay [India]", masa: "Pausa (Narayana) Masa, Gaurabda 540" },
  "New Zealand": { label: "Auckland [New Zealand]", masa: "Pausa (Narayana) Masa, Gaurabda 540" },
  Australia: { label: "Sydney [Australia]", masa: "Pausa (Narayana) Masa, Gaurabda 540" },
};

export default function CalendarPage() {
  const [selectedDay, setSelectedDay] = useState<CalendarDay | null>(null);
  const [quoteDay, setQuoteDay] = useState(1);
  const [location, setLocation] = useState<"India" | "New Zealand" | "Australia">("India");

  const currentMonth = {
    name: "JANUARY 2027",
    shortName: "January 2027",
    days: januaryByLocation[location],
    firstDayOffset: 5,
    todayDate: null,
    masa: locationDetails[location].masa,
  };

  const cells: (CalendarDay | null)[] = [
    ...Array<null>(currentMonth.firstDayOffset).fill(null),
    ...currentMonth.days,
  ];

  const locationLabel = locationDetails[location].label;

  const changeLocation = (nextLocation: "India" | "New Zealand" | "Australia") => {
    setLocation(nextLocation);
    setSelectedDay(null);
    setQuoteDay(1);
  };

  return (
    <main className="min-h-screen bg-[#f5efe7] text-[#33251f]">

      {/* ================= HEADER ================= */}

      <header className="border-b border-[#5c3928]/10 bg-[#fffdf9]">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-3 sm:h-20 sm:px-8 lg:px-10">

          <a href="/" aria-label="WECAN Home">
            <img
              src="/We%20can%20Logo.png"
              alt="Hare Krishna WECAN"
              className="h-11 w-auto object-contain sm:h-14"
            />
          </a>

          <a
            href="/"
            className="rounded-full border border-[#7c4b2f]/20 bg-white px-5 py-2.5 text-sm font-medium text-[#70452f] transition hover:bg-[#f7eee4]"
          >
            ← Back to Home
          </a>

        </div>
      </header>


      {/* ================= MAIN CALENDAR ================= */}

      <section className="mx-auto max-w-6xl px-2 py-4 sm:px-6 sm:py-12 lg:px-8">

        {/* Entire calendar artwork */}
        <div className="overflow-hidden rounded-[2rem] border border-[#8b5638]/15 bg-[#fffaf5] shadow-[0_25px_70px_rgba(76,45,30,0.12)]">


          {/* ================= TRANSCENDENTAL MELLOW ================= */}

          <div className="relative isolate overflow-hidden border-b border-[#8b5638]/15 bg-[#4b2a1d] px-4 py-7 text-center sm:px-10 sm:py-14 lg:px-16 lg:py-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(226,184,137,0.22),transparent_38%),linear-gradient(135deg,#56331f,#322017)]" />
            <div className="absolute -left-16 top-1/2 h-48 w-48 rounded-full border border-[#f1d2ad]/10" />
            <div className="absolute -right-16 top-1/2 h-48 w-48 rounded-full border border-[#f1d2ad]/10" />

            <div className="relative mx-auto max-w-4xl">
              <div className="mx-auto mb-5 flex items-center justify-center gap-3">
                <span className="h-px w-10 bg-[#d3a66f] sm:w-16" />
                <span className="text-xs text-[#f0c98f]">✦</span>
                <span className="h-px w-10 bg-[#d3a66f] sm:w-16" />
              </div>

              <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#e6c79e] sm:text-xs">Daily reflection</p>
              <h2 className="mt-3 font-serif text-xl font-medium tracking-wide text-[#fff6e9] sm:text-4xl">
                HH Mahavishnu Goswami Maharaj&apos;s<br className="hidden sm:block" /> Transcendental Mellows
              </h2>

              <div className="mt-5 rounded-2xl border border-[#e5c39a]/20 bg-[#fffaf2]/8 px-4 py-5 backdrop-blur-sm sm:mt-7 sm:rounded-[1.75rem] sm:px-12 sm:py-9">
                <span className="block font-serif text-4xl leading-none text-[#dcb786]">“</span>
                <p className="-mt-3 font-serif text-base leading-7 text-[#fffaf2] sm:text-2xl sm:leading-[1.55]">
                  {transcendentalMellows[
                    ((quoteDay - 1) % transcendentalMellows.length)
                  ]}
                </p>
                <span className="mx-auto mt-4 block h-px w-12 bg-[#d3a66f]/60" />
                <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#dcb786]">
                  Day {quoteDay.toString().padStart(2, "0")}
                </p>
              </div>
            </div>
          </div>


          {/* ================= CALENDAR TITLE AREA ================= */}

          <div className="relative border-b border-[#8b5638]/15 bg-[#fff8ef] px-3 py-5 text-center sm:px-8 sm:py-9">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-[#c47a35]" />
              <span className="text-[#b9692e]">✦</span>
              <span className="h-px w-12 bg-[#c47a35]" />
            </div>

            <div className="mx-auto max-w-5xl">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a85f2c]">Vaishnava Calendar</p>
              <h1 className="mt-2 font-serif text-2xl font-bold tracking-wide text-[#8e3f20] sm:text-5xl">{currentMonth.name}</h1>
              <p className="mt-3 text-sm font-medium text-[#68483a] sm:text-base">{locationLabel}</p>
              <p className="mt-1 text-xs text-[#977665] sm:text-sm">{currentMonth.masa}</p>
            </div>

            <div className="mx-auto mt-4 flex w-full max-w-sm items-center justify-center gap-1 rounded-full border border-[#8b5638]/15 bg-[#fffdf9] p-1 sm:mt-5 sm:w-fit" aria-label="Calendar location">
              {(["India", "New Zealand", "Australia"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => changeLocation(item)}
                  aria-pressed={location === item}
                  className={`flex-1 rounded-full px-2 py-2 text-[9px] font-bold uppercase tracking-[0.08em] transition sm:flex-none sm:px-4 sm:text-[10px] ${location === item ? "bg-[#70452f] text-white shadow-sm" : "text-[#70452f] hover:bg-[#f4e7d8]"}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>


          {/* ================= WEEKDAY HEADERS ================= */}

          <div className="grid grid-cols-7 gap-[2px] bg-[#f0d6c0] p-[2px]">

            {weekdays.map((day) => (
              <div
                key={day.short}
                title={day.full}
                className="bg-[#c95722] px-1 py-3 text-center text-[9px] font-bold tracking-wide text-white sm:py-3.5 sm:text-xs"
              >
                <span className="sm:hidden">
                  {day.short}
                </span>

                <span className="hidden sm:inline">
                  {day.full.toUpperCase()}
                </span>
              </div>
            ))}

          </div>


          {/* ================= CALENDAR DAYS ================= */}

          <div className="grid grid-cols-7 gap-[2px] bg-[#ead8ca] p-[2px]">

            {cells.map((day, index) => {

              if (!day) {
                return (
                  <div
                    key={`empty-${index}`}
                    className="min-h-[92px] bg-[#faf5ef] sm:min-h-[170px]"
                  />
                );
              }

              const isToday = currentMonth.todayDate !== null && day.date === currentMonth.todayDate;
              const isSelected = quoteDay === day.date;
              const hasEvents = day.events.length > 0;

              return (
                <button
                  key={day.date}
                  type="button"
                  onClick={() => {
                    setQuoteDay(day.date);
                    setSelectedDay(day);
                  }}
                  className={`
                    group relative flex min-h-[92px] flex-col
                    bg-[#fffdf9] p-2 text-left
                    transition-all duration-200
                    hover:z-10 hover:bg-[#fff3e4]
                    hover:shadow-[inset_0_0_0_2px_#c47a35]
                    sm:min-h-[170px] sm:p-3
                    ${isSelected ? "z-[1] bg-[#fff1da] shadow-[inset_0_0_0_3px_#a85f2c]" : ""}
                    ${isToday ? "bg-[#fff4cf]" : ""}
                    ${hasEvents ? "bg-[#fffaf1]" : ""}
                  `}
                  aria-pressed={isSelected}
                >

                  {isSelected && (
                    <span className="absolute right-2 top-2 rounded-full bg-[#8e3f20] px-2 py-0.5 text-[7px] font-bold uppercase tracking-wider text-white sm:right-3 sm:top-3 sm:text-[8px]">
                      Selected
                    </span>
                  )}

                  {/* Date number */}

                  <div
                    className={`
                      flex h-8 w-8 shrink-0 items-center justify-center
                      rounded-full text-sm font-bold
                      sm:h-10 sm:w-10 sm:text-base
                      ${
                        isSelected
                          ? "bg-[#8e3f20] text-white ring-2 ring-[#e6b978] ring-offset-2"
                          : day.fast
                            ? "bg-[#b86d32] text-white"
                            : isToday
                              ? "bg-[#d18a18] text-white"
                              : "text-[#17467c]"
                      }
                    `}
                  >
                    {day.date}
                  </div>


                  {/* Tithi */}

                  <div className="mt-2 min-w-0">

                    <p className="truncate text-[9px] font-semibold leading-4 text-[#50382e] sm:text-xs">
                      {day.tithi}
                    </p>

                    <p className="mt-0.5 truncate text-[8px] leading-3 text-[#9a7562] sm:text-[10px]">
                      {day.paksa} · {day.naksatra}
                    </p>

                  </div>


                  {/* Events */}

                  {hasEvents && (
                    <div className="mt-2 min-w-0 space-y-1 overflow-hidden">

                      {day.events.slice(0, 2).map((event: string, eventIndex: number) => (
                        <p
                          key={eventIndex}
                          className="line-clamp-2 text-[8px] font-medium leading-[1.3] text-[#a23f25] sm:text-[10px]"
                        >
                          {event}
                        </p>
                      ))}

                      {day.events.length > 2 && (
                        <p className="text-[8px] font-semibold text-[#8d6958] sm:text-[9px]">
                          +{day.events.length - 2} more
                        </p>
                      )}

                    </div>
                  )}

                </button>
              );
            })}

          </div>


          {/* ================= LEGEND ================= */}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#8b5638]/15 bg-[#fff8ef] px-5 py-4 text-[10px] text-[#735344] sm:px-7 sm:text-xs">

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#b86d32]" />
              Fast day
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#d18a18]" />
              Today
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border border-[#a23f25]" />
              Festival / event
            </div>

            <span className="text-[#987768]">
              Click any date for details
            </span>

          </div>

        </div>

      </section>


      {/* ================= DATE DETAILS ================= */}

      {selectedDay && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#24150f]/55 p-3 sm:items-center sm:p-6"
          onClick={() => setSelectedDay(null)}
        >

          <div
            className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-t-3xl bg-[#fffdf9] shadow-2xl sm:rounded-[2rem]"
            onClick={(event) => event.stopPropagation()}
          >

            {/* Modal header */}

            <div className="flex items-start justify-between border-b border-[#6b432f]/10 px-6 py-6 sm:px-8">

              <div>

                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#aa632e]">
                  {currentMonth.shortName}
                </p>

                <h2 className="mt-2 text-3xl font-semibold text-[#392820]">
                  {selectedDay.date} {currentMonth.shortName}
                </h2>

              </div>

              <button
                type="button"
                onClick={() => setSelectedDay(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#6b432f]/10 text-xl text-[#6f4939] transition hover:bg-[#f7eee4]"
                aria-label="Close"
              >
                ×
              </button>

            </div>


            {/* Details */}

            <div className="space-y-6 px-6 py-6 sm:px-8 sm:py-8">

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

                <div className="rounded-xl bg-[#f7eee4] p-4">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-[#aa632e]">
                    Weekday
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#3f2d25]">
                    {selectedDay.weekday}
                  </p>
                </div>

                <div className="rounded-xl bg-[#f7eee4] p-4">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-[#aa632e]">
                    Tithi
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#3f2d25]">
                    {selectedDay.tithi}
                  </p>
                </div>

                <div className="rounded-xl bg-[#f7eee4] p-4">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-[#aa632e]">
                    Paksa
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#3f2d25]">
                    {selectedDay.paksa}
                  </p>
                </div>

                <div className="rounded-xl bg-[#f7eee4] p-4">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-[#aa632e]">
                    Naksatra
                  </p>
                  <p className="mt-2 text-sm font-semibold text-[#3f2d25]">
                    {selectedDay.naksatra}
                  </p>
                </div>

              </div>


              {/* Events */}

              {selectedDay.events.length > 0 && (
                <div>

                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#aa632e]">
                    Events
                  </p>

                  <div className="mt-3 space-y-2">

                    {selectedDay.events.map((event: string, index: number) => (
                      <div
                        key={index}
                        className="rounded-xl border border-[#a23f25]/10 bg-[#fff7ee] p-4 text-sm leading-6 text-[#513a30]"
                      >
                        {event}
                      </div>
                    ))}

                  </div>

                </div>
              )}


              {/* Break fast */}

              {selectedDay.breakFast && (
                <div className="rounded-xl border border-[#c47a35]/20 bg-[#f8ead8] p-5">

                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#aa632e]">
                    Break fast
                  </p>

                  <p className="mt-2 text-base font-semibold text-[#432e24]">
                    {selectedDay.breakFast}
                  </p>

                </div>
              )}


              {/* Fast */}

              {selectedDay.fast && (
                <div className="rounded-xl bg-[#9f4a27] p-5 text-white">

                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f5d3ae]">
                    Fast
                  </p>

                  <p className="mt-2 text-base font-semibold">
                    This date is marked with *
                  </p>

                </div>
              )}

            </div>

          </div>

        </div>
      )}

    </main>
  );
}