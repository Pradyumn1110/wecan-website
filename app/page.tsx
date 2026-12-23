"use client";

import { useEffect, useState } from "react";

const recentPrograms = [
	{
		date: "17/8/2025",
		title: "Srila Prabhupada Vyasapuja",
		image: "/prabhupada-vyasapuja-2025.jpg",
		href: "https://photos.app.goo.gl/5py222woQBWbFjb27",
	},
	{
		date: "13/3/2025",
		title: "Sri Gaura Purnima, Auckland",
		image: "/gaura-purnima-2025.jpg",
		href: "https://photos.app.goo.gl/k2dJ5dndsAQLwS3q8",
	},
	{
		date: "10/2/2025",
		title: "Lord Nityananda Appearance Day",
		image: "/nityananda-2025.jpg",
		href: "https://photos.app.goo.gl/hw5oHGmQ8t8nDY267",
	},
	{
		date: "11/9/2024",
		title: "Sri Radhashtami, Śamyāprāsa Āśrama",
		image: "/radhashtami-2024.jpg",
		href: "https://photos.app.goo.gl/X27VH5kSxbBUXxCC9",
	},
];

const navItems = [
	{ label: "Home", href: "#" },
	{ label: "Info", href: "#about" },
	{ label: "Prabhupada", href: "/acaryas#prabhupada" },
	{ label: "Gurudeva", href: "/acaryas#gurudeva" },
	{ label: "Media", href: "#media" },
	{ label: "Projects", href: "#projects" },
	{ label: "Photos", href: "#photos" },
	{ label: "Calendar", href: "/calendar" },
];

export default function Home() {
	const [activeProgram, setActiveProgram] = useState(0);

	useEffect(() => {
		const timer = window.setInterval(() => {
			setActiveProgram((current) => (current + 1) % recentPrograms.length);
		}, 6000);

		return () => window.clearInterval(timer);
	}, []);

	const program = recentPrograms[activeProgram];

	return (
		<main className="min-h-screen bg-[#f7f3eb] text-[#30251f]">
			<header className="sticky top-0 z-50 border-b border-[#4b2e24]/10 bg-[#f7f3eb]/95 backdrop-blur-md">
				<div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-4 sm:h-24 sm:px-8 lg:px-12">
					<a href="#" className="flex items-center" aria-label="Home">
						<img
							src="/We%20can%20Logo.png"
							alt="Hare Krishna WECAN"
							className="h-12 w-auto object-contain sm:h-16"
						/>
					</a>

					<nav
						className="hidden items-center gap-7 lg:flex"
						aria-label="Main navigation"
					>
						{navItems.map((item) => (
							<a
								key={item.label}
								href={item.href}
								className="text-sm font-medium text-[#6f4939] transition hover:text-[#a66a35]"
							>
								{item.label}
							</a>
						))}

						<a
							href="#contact"
							className="rounded-full bg-[#6f4939] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#54372c]"
						>
							Contact us
						</a>
					</nav>

					<details className="relative lg:hidden">
						<summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-[#4b2e24]/15 text-[#6f4939]">
							<span className="text-xl">☰</span>
						</summary>

						<div className="absolute right-0 top-14 w-56 rounded-2xl border border-[#4b2e24]/10 bg-[#fffdf9] p-3 shadow-xl">
							{navItems.map((item) => (
								<a
									key={item.label}
									href={item.href}
									className="block rounded-xl px-4 py-3 text-sm text-[#4f392f] hover:bg-[#f3ede3]"
								>
									{item.label}
								</a>
							))}
							<a
								href="#contact"
								className="block rounded-xl px-4 py-3 text-sm text-[#4f392f] hover:bg-[#f3ede3]"
							>
								Contact us
							</a>
						</div>
					</details>
				</div>
			</header>

			<section className="relative overflow-hidden">
				<div className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-[#c58b55]/12 blur-3xl" />
				<div className="pointer-events-none absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-[#8c6049]/10 blur-3xl" />
				<div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.9),_transparent_45%)]" />

				<div className="relative mx-auto max-w-[1440px] px-3 pb-12 pt-8 sm:px-8 lg:px-12 lg:pb-20 lg:pt-16">
					<div className="overflow-hidden rounded-3xl border border-[#4b2e24]/10 bg-[#fffdf9]/80 shadow-[0_24px_70px_rgba(74,44,30,0.08)] backdrop-blur-sm">
						<div className="grid gap-6 p-3 sm:gap-8 sm:p-5 lg:grid-cols-[1.15fr_0.85fr] lg:p-8">
							<div className="flex flex-col justify-center px-2 pt-3 sm:px-0 sm:pt-0">
								<div className="mb-5 flex items-center gap-3 sm:mb-7 sm:gap-4">
									<span className="h-px w-12 bg-[#a66a35]" />
									<span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a66a35]">
										Hare Krishna - WECAN
									</span>
								</div>

								<h1 className="max-w-4xl text-3xl font-medium leading-[1.08] tracking-[-0.03em] text-[#392820] sm:text-5xl lg:text-7xl">
									Welcome to Hare Krishna - WECAN:
									<span className="mt-3 block text-[#8b6854]">
										(Est: 19th April 2002)
									</span>
								</h1>

								<div className="mt-6 max-w-3xl space-y-4 text-sm leading-7 text-[#654d40] sm:mt-10 sm:space-y-6 sm:text-lg sm:leading-8">
									<p>
										May the blessings of our Dear Lordships Sri Sri Radha
										Krishna be on us all.
									</p>

									<p>
										This is the resource website of various outreach projects
										conducted under the instructions of His Holiness Mahavishnu
										Goswami Mahārāja, Srila Gurudeva with its Headquarters in
										Auckland, New Zealand. Under Mahārāja’s order, various
										Krishna Conscious outreach programs are being conducted by
										Hare Krishna - WECAN around the world, to serve and please
										Jagat-guru His Divine Grace A.C. Bhaktivedanta Swami
										Prabhupada, founder Acharya ISKCON.
									</p>

									<p>
										“WECAN” stands for ‘West and Central Auckland Nama-hatta’,
										established in 19th April 2002 in Auckland, New Zealand. We
										organise Krishna Conscious programs in different countries
										and use various online tools to support our activities. We
										also actively support Krishna Conscious activities of other
										like-minded people in different parts of the world.
									</p>
								</div>

								<div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
									<a
										href="#about"
										className="rounded-full bg-[#6f4939] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#54372c]"
									>
										Explore our website
									</a>
									<a
										href="#contact"
										className="rounded-full border border-[#6f4939]/20 bg-white/40 px-6 py-3 text-sm font-semibold text-[#6f4939] transition hover:border-[#6f4939]/40 hover:bg-white/80"
									>
										Contact us
									</a>
								</div>
							</div>

							<div className="relative min-h-[300px] overflow-hidden rounded-3xl border border-[#4b2e24]/10 bg-[#f1e7dc] sm:min-h-[380px] lg:rounded-[2rem]">
								<img
									src="/radhaneelmadhav.jpg"
									alt="Radha Neel Madhav"
									className="h-full w-full object-cover object-center"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-[#2f231d]/55 via-[#2f231d]/10 to-transparent" />
								<div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 lg:p-10">
									<div className="rounded-2xl border border-white/20 bg-[#fffdf9]/10 p-4 backdrop-blur-sm">
										<p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#f4e4d0]">
											Hare Krishna - WECAN
										</p>
										<p className="mt-2 text-base font-medium text-white">
											Hare Krishna - WECAN (Registered New Zealand Charity
											Trust)
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section id="about" className="border-y border-[#4b2e24]/10 bg-[#fffdf9]">
				<div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 lg:px-12 lg:py-24">
					<div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
						<div>
							<p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a66a35]">
								Mission statement
							</p>

							<div className="mt-5 h-px w-16 bg-[#c58b55]" />
						</div>

						<div>
							<p className="text-lg leading-8 text-[#574238] sm:text-xl sm:leading-9 lg:text-2xl lg:leading-10">
								"Under the auspice and careful guidance of His Holiness
								Mahavishnu Goswami Maharaj, Srila Gurudeva, to undertake
								systematic study of the science of Krsna Consciousness as
								taught by Jagat-guru, His Divine Grace A.C. Bhaktivedanta
								Swami Prabhupada, founder Acharya ISKCON. And to share our
								practical realisations with as many living beings as possible
								so as to purify our existence."
							</p>

							<div className="mt-14">
								<p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a66a35]">
									Mottos
								</p>

								<div className="mt-7 grid gap-4 sm:grid-cols-2">
									<div className="rounded-2xl border border-[#4b2e24]/10 bg-[#f7f3eb] p-7 shadow-[0_12px_30px_rgba(61,41,33,0.04)]">
										<p className="text-lg leading-8 text-[#574238]">
											“Give Krishna a chance”
										</p>
									</div>

									<div className="rounded-2xl border border-[#4b2e24]/10 bg-[#f7f3eb] p-7 shadow-[0_12px_30px_rgba(61,41,33,0.04)]">
										<p className="text-lg leading-8 text-[#574238]">
											“Challenge your devotional service to do better”
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>

			<section id="projects" className="border-y border-[#4b2e24]/10 bg-[#f1e7dc]">
				<div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
					<div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
						<div>
							<p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a66a35]">
								Explore our website
							</p>
							<h2 className="mt-4 text-4xl font-medium tracking-[-0.03em] text-[#392820] sm:text-5xl">
								Discover WECAN
							</h2>
						</div>
						<p className="max-w-xl text-base leading-8 text-[#654d40]">
							Explore our outreach projects, recent programmes, media, sacred
							calendar and the acaryas who guide our service.
						</p>
					</div>

					<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
						<a
							href="#projects"
							className="group rounded-[1.6rem] border border-[#4b2e24]/10 bg-[#fffdf9] p-7 shadow-[0_12px_30px_rgba(61,41,33,0.04)] transition hover:-translate-y-1 hover:border-[#a66a35]/30"
						>
							<div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eee2d4] text-lg text-[#6f4939]">
								✦
							</div>
							<p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a66a35]">
								Projects
							</p>
							<p className="mt-3 text-xl font-medium text-[#392820]">
								Outreach and seva
							</p>
							<p className="mt-3 text-sm leading-7 text-[#654d40]">
								Krishna Conscious programmes conducted around the world.
							</p>
						</a>
						<a
							href="#photos"
							className="group rounded-[1.6rem] border border-[#4b2e24]/10 bg-[#fffdf9] p-7 shadow-[0_12px_30px_rgba(61,41,33,0.04)] transition hover:-translate-y-1 hover:border-[#a66a35]/30"
						>
							<div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eee2d4] text-lg text-[#6f4939]">
								◫
							</div>
							<p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a66a35]">
								Photos
							</p>
							<p className="mt-3 text-xl font-medium text-[#392820]">
								Recent programmes
							</p>
							<p className="mt-3 text-sm leading-7 text-[#654d40]">
								View albums and highlights from our latest gatherings.
							</p>
						</a>
						<a
							href="#media"
							className="group rounded-[1.6rem] border border-[#4b2e24]/10 bg-[#fffdf9] p-7 shadow-[0_12px_30px_rgba(61,41,33,0.04)] transition hover:-translate-y-1 hover:border-[#a66a35]/30"
						>
							<div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eee2d4] text-lg text-[#6f4939]">
								▶
							</div>
							<p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a66a35]">
								Media
							</p>
							<p className="mt-3 text-xl font-medium text-[#392820]">
								Listen and watch
							</p>
							<p className="mt-3 text-sm leading-7 text-[#654d40]">
								Classes, lectures and recordings of spiritual programmes.
							</p>
						</a>
						<a
							href="/calendar"
							className="group rounded-[1.6rem] border border-[#4b2e24]/10 bg-[#fffdf9] p-7 shadow-[0_12px_30px_rgba(61,41,33,0.04)] transition hover:-translate-y-1 hover:border-[#a66a35]/30"
						>
							<div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#eee2d4] text-lg text-[#6f4939]">
								▦
							</div>
							<p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a66a35]">
								Calendar
							</p>
							<p className="mt-3 text-xl font-medium text-[#392820]">
								Vaishnava calendar
							</p>
							<p className="mt-3 text-sm leading-7 text-[#654d40]">
								Festival days, fasting dates and observances.
							</p>
						</a>
					</div>
				</div>
			</section>

			<section id="media" className="bg-[#30251f] text-white">
				<div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
					<div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
						<div>
							<p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d9b089]">
								Media
							</p>
							<h2 className="mt-4 max-w-2xl text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
								Listen / Watch our programmes
							</h2>
						</div>
						<a
							href="https://www.youtube.com/user/WECANMVG"
							target="_blank"
							rel="noreferrer"
							className="w-fit rounded-full border border-white/15 px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
						>
							Visit YouTube Channel
						</a>
					</div>

					<div className="grid gap-5 lg:grid-cols-3">
						<a
							href="https://youtube.com/live/G92z8wUyEKY"
							target="_blank"
							rel="noreferrer"
							className="group rounded-[1.6rem] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10"
						>
							<p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d9b089]">
								01-JUL-2026 · 92 min
							</p>
							<p className="mt-4 text-lg font-medium leading-7">
								Interactive Discussion on Bhagavad Gita As It Is — Verse 14.19
							</p>
							<p className="mt-5 text-sm text-[#d9c7ba]">
								Wednesday Online Class →
							</p>
						</a>
						<a
							href="https://youtube.com/live/hDTXi8WJ_L4"
							target="_blank"
							rel="noreferrer"
							className="group rounded-[1.6rem] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10"
						>
							<p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d9b089]">
								24-JUN-2026 · 63 min
							</p>
							<p className="mt-4 text-lg font-medium leading-7">
								Interactive Discussion on Bhagavad Gita As It Is — Verse 14.18
							</p>
							<p className="mt-5 text-sm text-[#d9c7ba]">
								Wednesday Online Class →
							</p>
						</a>
						<a
							href="https://youtube.com/live/yYClj-wb8Ls"
							target="_blank"
							rel="noreferrer"
							className="group rounded-[1.6rem] border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10"
						>
							<p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#d9b089]">
								17-JUN-2026 · 66 min
							</p>
							<p className="mt-4 text-lg font-medium leading-7">
								Interactive Discussion on Bhagavad Gita As It Is — Verse 14.17
							</p>
							<p className="mt-5 text-sm text-[#d9c7ba]">
								Wednesday Online Class →
							</p>
						</a>
					</div>

					<div className="mt-10 grid gap-5 sm:grid-cols-2">
						<div className="rounded-[1.6rem] border border-white/10 p-7">
							<p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d9b089]">
								Gurudeva’s lectures
							</p>
							<p className="mt-4 leading-8 text-[#d9c7ba]">
								Listen & Watch HH Mahavishnu Goswami Maharaja, Srila Gurudeva’s
								lectures.
							</p>
							<a
								href="https://wecan-mvg-gurudeva.blogspot.com/"
								target="_blank"
								rel="noreferrer"
								className="mt-5 inline-block rounded-full bg-[#f0d0a5] px-5 py-3 text-sm font-semibold text-[#3b2a22]"
							>
								Click here
							</a>
						</div>
						<div className="rounded-[1.6rem] border border-white/10 p-7">
							<p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d9b089]">
								WhatsApp group
							</p>
							<p className="mt-4 leading-8 text-[#d9c7ba]">
								Join our WhatsApp Group to receive easy updates and spiritual
								messages.
							</p>
							<a
								href="https://chat.whatsapp.com/ILLadz69e8RIhNTsZMmcr0"
								target="_blank"
								rel="noreferrer"
								className="mt-5 inline-block rounded-full border border-white/15 px-5 py-3 text-sm font-semibold"
							>
								Join the group
							</a>
						</div>
					</div>
				</div>
			</section>

			<section id="photos" className="bg-[#fffdf9]">
				<div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 lg:px-12 lg:py-24">
					<div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
						<div>
							<p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a66a35]">
								Photos
							</p>
							<h2 className="mt-4 text-4xl font-medium tracking-[-0.03em] text-[#392820] sm:text-5xl">
								Recent programmes
							</h2>
						</div>
						<a
							href="https://www.wecan-mvg.com/p/photos.html"
							target="_blank"
							rel="noreferrer"
							className="w-fit rounded-full border border-[#6f4939]/20 px-5 py-3 text-sm font-semibold text-[#6f4939]"
						>
							View full photo gallery
						</a>
					</div>

					<div className="grid overflow-hidden rounded-[2rem] border border-[#4b2e24]/10 bg-[#f7f3eb] lg:grid-cols-[1.55fr_0.45fr]">
						<a
							href={program.href}
							target="_blank"
							rel="noreferrer"
							className="group relative min-h-[300px] overflow-hidden sm:min-h-[420px] lg:min-h-[520px]"
						>
							<img
								src={program.image}
								alt={program.title}
								className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.02]"
							/>
							<div className="absolute inset-0 bg-gradient-to-t from-[#2a201d]/80 via-[#2a201d]/10 to-transparent" />
							<div className="absolute bottom-0 left-0 p-5 sm:p-7 lg:p-10">
								<p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f0d0a5]">
									{program.date} · Recent programme
								</p>
								<h3 className="mt-3 max-w-2xl text-2xl font-medium leading-tight text-white sm:mt-4 sm:text-3xl lg:text-5xl">
									{program.title}
								</h3>
								<span className="mt-6 inline-flex rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm">
									View photo album →
								</span>
							</div>
						</a>

						<div className="flex gap-3 overflow-x-auto p-3 lg:flex-col lg:justify-center lg:overflow-visible lg:p-5">
							{recentPrograms.map((item, index) => (
								<button
									key={item.title}
									type="button"
									onClick={() => setActiveProgram(index)}
									className={`grid min-w-[240px] grid-cols-[92px_1fr] items-center gap-3 rounded-2xl p-2 text-left transition sm:min-w-0 sm:gap-4 sm:p-3 lg:w-full ${
										activeProgram === index
											? "bg-[#392820] text-white"
											: "bg-[#fffdf9] text-[#392820] hover:bg-[#eee2d4]"
									}`}
								>
									<img
										src={item.image}
										alt=""
										className="h-16 w-[92px] rounded-xl object-cover"
									/>
									<span>
										<span
											className={`block text-[9px] font-semibold uppercase tracking-[0.18em] ${
												activeProgram === index
													? "text-[#e0b98c]"
													: "text-[#a66a35]"
											}`}
										>
											{item.date}
										</span>
										<span className="mt-1 block text-sm font-medium leading-5">
											{item.title}
										</span>
									</span>
								</button>
							))}
						</div>
					</div>

					<div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
						{recentPrograms.map((item) => (
							<a
								key={item.title}
								href={item.href}
								target="_blank"
								rel="noreferrer"
								className="group overflow-hidden rounded-[1.6rem] border border-[#4b2e24]/10 bg-[#fffdf9]"
							>
								<div className="h-44 overflow-hidden bg-[#e9ded1]">
									<img
										src={item.image}
										alt={item.title}
										className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
									/>
								</div>
								<div className="p-5">
									<p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#a66a35]">
										{item.date}
									</p>
									<h3 className="mt-3 text-base font-medium leading-6 text-[#392820]">
										{item.title}
									</h3>
								</div>
							</a>
						))}
					</div>
				</div>
			</section>

			<section id="contact" className="bg-[#30251f]">
				<div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
					<div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
						<div className="max-w-2xl">
							<p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d9b089]">
								Contact us
							</p>
							<h2 className="mt-6 text-3xl font-medium text-white sm:text-5xl">
								Please take time and explore our website.
							</h2>
						</div>

						<div className="flex flex-wrap gap-4">
							<a
								href="#"
								className="rounded-full bg-[#f0d0a5] px-6 py-3 text-sm font-semibold text-[#3b2a22] transition hover:bg-[#e3b67f]"
							>
								Contact us
							</a>
							<a
								href="#"
								className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
							>
								Get involved
							</a>
						</div>
					</div>
				</div>
			</section>

			<footer className="border-t border-[#4b2e24]/10 bg-[#2a201d]">
				<div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12">
					<div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
						<img
							src="/We%20can%20Logo.png"
							alt="Hare Krishna WECAN"
							className="h-14 w-auto brightness-0 invert"
						/>

						<p className="max-w-xl text-sm leading-7 text-white/65">
							Please Chant - "Hare Krishna Hare Krishna Krishna Krishna Hare Hare
							Hare Rama Hare Rama Rama Rama Hare Hare" - and be happy.
						</p>
					</div>
				</div>
			</footer>
		</main>
	);
}