const categories = [
	{
		group: 'Workshop essentials',
		items: [
			{ id: 'brake-kits', label: 'Brake kits', href: '#brake-kits', badge: 'Hot' },
			{ id: 'clutch-plates', label: 'Clutch plates', href: '#clutch-plates' },
			{ id: 'filters', label: 'Air & oil filters', href: '#filters', badge: 'OEM' },
		],
	},
	{
		group: 'Performance upgrades',
		items: [
			{ id: 'ecu-remap', label: 'ECU remap tools', href: '#ecu-remap' },
			{ id: 'suspension', label: 'Suspension kits', href: '#suspension' },
			{ id: 'exhaust', label: 'Performance exhausts', href: '#exhaust', badge: 'New' },
			{ id: 'ignition', label: 'Ignition boosters', href: '#ignition' },
		],
	},
	{
		group: 'Tyres & wheels',
		items: [
			{ id: 'scooter-tyres', label: 'Scooter tyres', href: '#scooter-tyres' },
			{ id: 'radials', label: 'Radial tyres', href: '#radials' },
			{ id: 'alloys', label: 'Alloy wheels', href: '#alloys' },
		],
	},
	{
		group: 'Accessories & care',
		items: [
			{ id: 'riding-gear', label: 'Riding gear', href: '#riding-gear' },
			{ id: 'maintenance', label: 'Maintenance kits', href: '#maintenance', badge: 'Kit' },
			{ id: 'detailing', label: 'Detailing & care', href: '#detailing' },
		],
	},
]

const quickFilters = [
	{ id: 'in-stock', label: 'Ready to ship' },
	{ id: 'bulk-deals', label: 'Bulk deals' },
	{ id: 'oem', label: 'OEM grade' },
	{ id: 'exclusive', label: 'Exclusive' },
]

const spotlightCollections = [
	{ id: 'express', label: 'Express fulfilment', accent: '24H', href: '#express' },
	{ id: 'combo', label: 'Combo value packs', accent: 'Save 18%', href: '#combo' },
	{ id: 'premium', label: 'Premium tuning lab', accent: 'Pro', href: '#premium' },
]

const merchandisingInsights = [
	{ id: 'categories', label: 'Active categories', value: '48', tone: 'bg-emerald-500/10 text-emerald-600' },
	{ id: 'units', label: 'Units in stock', value: '12.4k', tone: 'bg-sky-500/10 text-sky-600' },
	{ id: 'partners', label: 'Partner ratings', value: '4.9★', tone: 'bg-amber-500/10 text-amber-600' },
]

const loyaltyBanner = {
	label: 'Pro privileges',
	title: 'Unlock priority pallets & co-op credits',
	description: 'Join the wholesale circle to stack freight discounts, extended payment terms, and early access drops.',
	cta: 'Explore membership',
	href: '#wholesale-membership',
}

const SideBar = () => {
	return (
		<aside className="relative mx-[2vw] my-[2vh] flex w-full max-w-[26vw] flex-col gap-8 rounded-[34px] border border-slate-200/80 bg-gradient-to-b from-white via-slate-50/70 to-white/92 p-7 shadow-[0_32px_120px_-60px_rgba(15,23,42,0.5)] backdrop-blur">
			<div className="pointer-events-none absolute -left-10 top-10 h-32 w-32 rounded-full bg-sky-100 blur-3xl" />
			<div className="pointer-events-none absolute right-4 bottom-24 h-24 w-24 rounded-full bg-emerald-100 blur-3xl" />

			<header className="relative flex flex-col gap-3">
				<span className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-900/5 px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-500">
					<span className="h-2 w-2 rounded-full bg-emerald-400" />
					Catalogue command centre
				</span>
				<h2 className="text-2xl font-semibold text-slate-900">
					Shop by category
				</h2>
				<p className="text-sm text-slate-600">
					Direct access to the parts powering your dealerships. Filter by demand surge, inventory depth, or partner-only exclusives.
				</p>
			</header>

			<div className="relative">
				<div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-slate-900/5 via-white/40 to-slate-900/5" />
				<input
					className="relative w-full rounded-3xl border border-slate-200 bg-white/95 px-5 py-3 text-sm text-slate-700 placeholder:text-slate-400 shadow-sm transition focus:border-slate-900 focus:outline-none"
					placeholder="Search product categories"
					type="search"
				/>
				<span className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-400">
					Search
				</span>
			</div>

			<div className="relative grid gap-3 rounded-3xl border border-slate-200/60 bg-white/90 p-4 shadow-sm">
				<p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-400">
					Merchandising pulse
				</p>
				<div className="grid grid-cols-3 gap-3">
					{merchandisingInsights.map((item) => (
						<div key={item.id} className={`flex flex-col gap-1 rounded-2xl px-3 py-3 text-center text-xs font-medium ${item.tone}`}>
							<span className="text-base font-semibold text-slate-900">
								{item.value}
							</span>
							<span className="text-[10px] uppercase tracking-[0.35em] text-slate-500">
								{item.label}
							</span>
						</div>
					))}
				</div>
			</div>

			<nav className="relative flex flex-col gap-7">
				{categories.map((section) => (
					<div key={section.group} className="flex flex-col gap-3">
						<h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
							<span className="h-2 w-2 rounded-full bg-slate-300" />
							{section.group}
						</h3>
						<ul className="flex flex-col gap-2">
							{section.items.map((item) => (
								<li key={item.id}>
									<a
										href={item.href}
										className="group flex items-center justify-between rounded-2xl border border-transparent px-4 py-3 text-sm font-medium text-slate-600 transition hover:-translate-y-0.5 hover:border-slate-200 hover:bg-slate-50 hover:text-slate-900"
									>
										<span className="flex items-center gap-2">
											<span className="h-1.5 w-1.5 rounded-full bg-slate-300 transition group-hover:bg-slate-900" />
											{item.label}
										</span>
										{item.badge ? (
											<span className="rounded-full bg-slate-900 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.35em] text-white">
												{item.badge}
											</span>
										) : null}
									</a>
								</li>
							))}
						</ul>
					</div>
				))}
			</nav>

			<div className="relative grid gap-2 rounded-3xl border border-slate-200/60 bg-white/90 p-4 shadow-sm">
				{quickFilters.map((filter) => (
					<a
						key={filter.id}
						href={`#${filter.id}`}
						className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-600 transition hover:border-slate-300 hover:bg-white hover:text-slate-900"
					>
						{filter.label}
					</a>
				))}
			</div>

			<div className="relative grid gap-3 rounded-3xl border border-slate-200/60 bg-white/90 p-4 shadow-sm">
				<p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-400">
					Spotlight collections
				</p>
				{spotlightCollections.map((collection) => (
					<a
						key={collection.id}
						href={collection.href}
						className="group flex items-center justify-between rounded-2xl border border-transparent px-4 py-3 text-sm font-medium text-slate-600 transition hover:-translate-y-0.5 hover:border-slate-200 hover:bg-slate-50 hover:text-slate-900"
					>
						<span className="flex items-center gap-3">
							<span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-slate-900/6 text-[11px] font-semibold uppercase tracking-[0.35em] text-slate-600 transition group-hover:bg-slate-900 group-hover:text-white">
								{collection.accent}
							</span>
							{collection.label}
						</span>
						<span className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400 transition group-hover:text-slate-900">
							Browse
						</span>
					</a>
				))}
			</div>

			<footer className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-6 py-7 text-white">
				<div className="pointer-events-none absolute -right-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-white/15 blur-3xl" />
				<p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-white/70">
					{loyaltyBanner.label}
				</p>
				<h3 className="mt-3 text-lg font-semibold text-white">
					{loyaltyBanner.title}
				</h3>
				<p className="mt-2 text-sm text-white/80">
					{loyaltyBanner.description}
				</p>
				<a
					href={loyaltyBanner.href}
					className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-slate-900 transition hover:bg-slate-200"
				>
					<span className="h-2 w-2 rounded-full bg-slate-900" />
					{loyaltyBanner.cta}
				</a>
			</footer>
		</aside>
	)
}

export default SideBar
