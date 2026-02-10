import { Check, Search } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router";

const SideBar = () => {
	const [readyToShip, setReadyToShip] = useState(false);
	const [bulkDeals, setBulkDeals] = useState(false);
	const merchandisingInsights = [
		{ id: 1, value: "120", label: "Products", tone: "bg-blue-50" },
		{ id: 2, value: "45", label: "Categories", tone: "bg-green-50" },
		{ id: 3, value: "89%", label: "Satisfaction", tone: "bg-yellow-50" },
	];

	const categories = [
		{
			group: "Bike Types",
			items: [
				{ id: 1, label: "Mountain Bikes", href: "#mountain", badge: "Hot" },
				{ id: 2, label: "Road Bikes", href: "#road" },
				{ id: 3, label: "Hybrid Bikes", href: "#hybrid" },
			],
		},
		{
			group: "Accessories",
			items: [
				{ id: 4, label: "Helmets", href: "#helmets" },
				{ id: 5, label: "Locks", href: "#locks" },
				{ id: 6, label: "Lights", href: "#lights" },
			],
		},
	];

	const loyaltyBanner = {
		label: "Premium Member",
		title: "Unlock Exclusive Deals",
		description: "Get 20% off on all premium parts and free shipping.",
		href: "#upgrade",
		cta: "Upgrade Now",
	};

	return (
		<aside className="relative w-full max-w-[400px] m-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl hidden lg:flex flex-col gap-8">

			{/* Header */}
			<header className="flex flex-col gap-3">
				<span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
					<span className="h-2 w-2 rounded-full bg-emerald-500" />
					Catalogue command centre
				</span>

				<h2 className="text-xl font-semibold text-slate-900">
					Shop by Category
				</h2>

				<p className="text-sm text-slate-500">
					Direct access to parts powering your dealership. Filter by demand or series.
				</p>
			</header>

			{/* Stats */}
			<div className="grid grid-cols-3 gap-3">
				{merchandisingInsights.map((item) => (
					<div
						key={item.id}
						className={`rounded-2xl px-3 py-3 text-center ${item.tone}`}
					>
						<p className="text-lg font-semibold text-slate-900">
							{item.value}
						</p>
						<p className="text-[10px] uppercase tracking-widest text-slate-500">
							{item.label}
						</p>
					</div>
				))}
			</div>

			{/* Search */}
			<div className="relative">
				<Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
				<input
					type="search"
					placeholder="Search categories..."
					className="w-full rounded-2xl border border-slate-200 py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-slate-900"
				/>
			</div>

			{/* Toggle Filters */}
			<div className="flex flex-col gap-3">
				<div className="flex items-center justify-between text-sm text-slate-600">
					<span>Ready to ship</span>
					<button
						onClick={() => setReadyToShip(!readyToShip)}
						className={`h-5 w-9 rounded-full flex items-center px-1 transition ${
							readyToShip ? "bg-green-500" : "bg-red-500"
						}`}
					>
						<div
							className={`h-3.5 w-3.5 rounded-full bg-white transition-transform ${
								readyToShip ? "translate-x-4" : "translate-x-0"
							}`}
						/>
					</button>
				</div>
				<div className="flex items-center justify-between text-sm text-slate-600">
					<span>Bulk deals</span>
					<button
						onClick={() => setBulkDeals(!bulkDeals)}
						className={`h-5 w-9 rounded-full flex items-center px-1 transition ${
							bulkDeals ? "bg-green-500" : "bg-red-500"
						}`}
					>
						<div
							className={`h-3.5 w-3.5 rounded-full bg-white transition-transform ${
								bulkDeals ? "translate-x-4" : "translate-x-0"
							}`}
						/>
					</button>
				</div>
			</div>

			{/* Categories */}
			<nav className="flex flex-col gap-6">
				{categories.map((section) => (
					<div key={section.group} className="flex flex-col gap-3">
						<h3 className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
							{section.group}
						</h3>

						<ul className="flex flex-col gap-2">
							{section.items.map((item) => (
								<li key={item.id}>
									<NavLink
										to={item.href}
										className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
									>
										<span>{item.label}</span>

										{item.badge && (
											<span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-white">
												{item.badge}
											</span>
										)}
									</NavLink>
								</li>
							))}
						</ul>
					</div>
				))}
			</nav>

			{/* Pro Banner */}
			<footer className="rounded-3xl bg-gradient-to-br from-slate-900 to-slate-950 p-5 text-white">
				<p className="text-[11px] uppercase tracking-widest text-white/70">
					{loyaltyBanner.label}
				</p>

				<h3 className="mt-2 font-semibold">
					{loyaltyBanner.title}
				</h3>

				<p className="mt-2 text-sm text-white/80">
					{loyaltyBanner.description}
				</p>

				<NavLink
					to={loyaltyBanner.href}
					className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-semibold uppercase tracking-widest text-slate-900"
				>
					<Check size={14} />
					{loyaltyBanner.cta}
				</NavLink>
			</footer>
		</aside>
	);
};

export default SideBar;
