const footerColumns = [
	{
		id: 'company',
		title: 'Company',
		links: [
			{ label: 'About', href: '#about' },
			{ label: 'Careers', href: '#careers' },
			{ label: 'Press', href: '#press' },
		],
	},
	{
		id: 'catalogue',
		title: 'Catalogue',
		links: [
			{ label: 'Popular products', href: '#popular' },
			{ label: 'Bulk deals', href: '#bulk' },
			{ label: 'Express fulfilment', href: '#express' },
		],
	},
	{
		id: 'support',
		title: 'Support',
		links: [
			{ label: 'Help centre', href: '#help' },
			{ label: 'Shipping', href: '#shipping' },
			{ label: 'Returns', href: '#returns' },
		],
	},
]

const footerMeta = [
	{ label: 'Terms', href: '#terms' },
	{ label: 'Privacy', href: '#privacy' },
	{ label: 'Cookies', href: '#cookies' },
]

const Footer = () => {
	return (
		<footer className="border-t border-slate-200 bg-white text-slate-700">
			<div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 lg:px-8">
				<div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
					<div className="flex flex-col gap-4">
						<span className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-500">
							<span className="h-2 w-2 rounded-full bg-emerald-400" />
							Rana Automobiles
						</span>
						<p className="text-xl font-semibold text-slate-900">
							Wholesale performance network
						</p>
						<p className="max-w-sm text-sm text-slate-600">
							Premium two-wheeler parts and curated service bundles for dealerships across India.
						</p>
					</div>

					<form className="flex w-full max-w-md flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:flex-row sm:items-center sm:gap-4">
						<label className="text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-500 sm:w-32">
							Stay updated
						</label>
						<input
							className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
							placeholder="Work email"
							type="email"
						/>
						<button
							className="inline-flex shrink-0 items-center justify-center rounded-xl bg-slate-900 px-5 py-3 text-xs font-semibold uppercase tracking-[0.35em] text-white transition hover:bg-slate-800"
							type="submit"
						>
							Join list
						</button>
					</form>
				</div>

				<div className="grid gap-6 text-sm text-slate-600 sm:grid-cols-3">
					{footerColumns.map((column) => (
						<div key={column.id} className="flex flex-col gap-3">
							<p className="text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-500">
								{column.title}
							</p>
							<ul className="flex flex-col gap-2">
								{column.links.map((link) => (
									<li key={link.label}>
										<a className="transition hover:text-slate-900" href={link.href}>
											{link.label}
										</a>
									</li>
								))}
							</ul>
						</div>
					))}
				</div>

				<div className="flex flex-col gap-3 border-t border-slate-200 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
					<p>© {new Date().getFullYear()} Rana Automobiles · GSTIN 29AACR1234Q1ZN</p>
					<div className="flex flex-wrap items-center gap-4">
						{footerMeta.map((item) => (
							<a className="transition hover:text-slate-900" href={item.href} key={item.label}>
								{item.label}
							</a>
						))}
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer
