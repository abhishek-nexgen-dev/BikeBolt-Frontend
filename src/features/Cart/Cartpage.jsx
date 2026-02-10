import { useMemo, useState } from 'react'

const initialCart = [
	{
		id: 'aurora-hoodie',
		name: 'Aurora Gradient Hoodie',
		price: 129,
		qty: 1,
		color: 'Midnight Plum',
		size: 'M',
		badge: 'New',
		image:
			'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80',
	},
	{
		id: 'lumina-sneaker',
		name: 'Lumina Knit Sneaker',
		price: 168,
		qty: 2,
		color: 'Fog White',
		size: '42',
		badge: 'Bestseller',
		image:
			'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
	},
	{
		id: 'rift-bag',
		name: 'Rift Crossbody Bag',
		price: 94,
		qty: 1,
		color: 'Obsidian',
		size: 'One size',
		badge: 'Low stock',
		image:
			'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
	},
]

const shippingOptions = [
	{ id: 'standard', label: 'Standard (4-6 days)', eta: 'Arrives Jan 28 - 30', price: 0 },
	{ id: 'express', label: 'Express (2-3 days)', eta: 'Arrives Jan 25 - 26', price: 14 },
	{ id: 'priority', label: 'Priority (Next day)', eta: 'Arrives tomorrow', price: 28 },
]

const suggestions = [
	{
		id: 'studio-wrap',
		name: 'Studio Wrap Scarf',
		note: 'Pairs with the hoodie',
		price: 68,
		image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=900&q=80',
	},
	{
		id: 'nightfall-hat',
		name: 'Nightfall Felt Hat',
		note: 'Balanced silhouette',
		price: 82,
		image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80',
	},
	{
		id: 'ridge-socks',
		name: 'Ridge Merino Socks',
		note: 'Comfort for long days',
		price: 32,
		image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80',
	},
]

const PROMO_CODE = 'WELCOME10'

const formatCurrency = (value) =>
	new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value)

const CartPage = () => {
	const [items, setItems] = useState(initialCart)
	const [shippingId, setShippingId] = useState(shippingOptions[0].id)
	const [promo, setPromo] = useState('')

	const subTotal = useMemo(
		() => items.reduce((acc, item) => acc + item.price * item.qty, 0),
		[items],
	)

	const shippingCost = useMemo(
		() => shippingOptions.find((option) => option.id === shippingId)?.price ?? 0,
		[shippingId],
	)

	const discount = useMemo(() => (promo.trim().toUpperCase() === PROMO_CODE ? subTotal * 0.1 : 0), [promo, subTotal])
	const taxes = useMemo(() => subTotal * 0.08, [subTotal])
	const total = useMemo(() => subTotal + shippingCost + taxes - discount, [subTotal, shippingCost, taxes, discount])

	const updateQty = (id, delta) => {
		setItems((current) =>
			current
				.map((item) => (item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item))
				.filter((item) => item.qty > 0),
		)
	}

	const removeItem = (id) => {
		setItems((current) => current.filter((item) => item.id !== id))
	}

	const isEmpty = items.length === 0

	return (
		<div className="bg-slate-50 min-h-screen">
			<div className="bg-gradient-to-r from-rose-500 via-indigo-500 to-slate-900 text-white">
				<div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:px-6 lg:px-8 lg:flex-row lg:items-center lg:justify-between">
					<div className="space-y-2">
						<p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/80">Your cart</p>
						<h1 className="text-3xl font-bold leading-tight sm:text-4xl">Review & refine before checkout</h1>
						<p className="max-w-2xl text-sm text-white/80">
							Keep the essentials, trim the noise. Adjust quantities, pick your delivery speed, and apply rewards in one clean sweep.
						</p>
					</div>
					<div className="flex w-full flex-wrap items-center gap-3 rounded-2xl bg-white/10 p-4 backdrop-blur sm:w-auto">
						<span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em]">
							Step 1 · Cart
						</span>
						<div className="flex items-center gap-2 text-sm">
							<span className="rounded-full bg-white px-3 py-1 font-semibold text-slate-900">Details</span>
							<span className="text-white/70">→</span>
							<span className="rounded-full border border-white/30 px-3 py-1 text-white/80">Payment</span>
						</div>
					</div>
				</div>
			</div>

			<div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
				<div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
					<section className="space-y-4">
						<div className="flex items-center justify-between">
							<h2 className="text-lg font-semibold text-slate-900">Items ({items.length})</h2>
							<span className="text-sm text-slate-500">Ships to: Worldwide</span>
						</div>

						{isEmpty ? (
							<div className="rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center">
								<p className="text-lg font-semibold text-slate-800">Your cart is peaceful.</p>
								<p className="mt-2 text-sm text-slate-500">Browse the collection and add items you love.</p>
								<div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition hover:brightness-110">
									Continue shopping
								</div>
							</div>
						) : (
							<div className="space-y-4">
								{items.map((item) => (
									<article
										key={item.id}
										className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:shadow-lg"
									>
										<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
											<div className="relative h-28 w-full overflow-hidden rounded-xl bg-slate-100 sm:h-28 sm:w-32">
												<img src={item.image} alt={item.name} className="h-full w-full object-cover" />
												{item.badge && (
													<span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-700">
														{item.badge}
													</span>
												)}
											</div>

											<div className="flex flex-1 flex-col gap-2">
												<div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
													<div>
														<h3 className="text-base font-semibold text-slate-900">{item.name}</h3>
														<p className="text-sm text-slate-500">{item.color} · {item.size}</p>
													</div>
													<p className="text-base font-semibold text-slate-900">{formatCurrency(item.price * item.qty)}</p>
												</div>

												<div className="flex flex-wrap items-center gap-3">
													<div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50/80 px-1 text-sm font-medium text-slate-700">
														<button
															type="button"
															className="h-9 w-9 rounded-full transition hover:bg-white"
															onClick={() => updateQty(item.id, -1)}
															aria-label={`Decrease quantity of ${item.name}`}
														>
															−
														</button>
														<span className="w-12 text-center">{item.qty}</span>
														<button
															type="button"
															className="h-9 w-9 rounded-full transition hover:bg-white"
															onClick={() => updateQty(item.id, 1)}
															aria-label={`Increase quantity of ${item.name}`}
														>
															+
														</button>
													</div>

													<button
														type="button"
														className="text-sm font-semibold text-rose-600 transition hover:text-rose-700"
														onClick={() => removeItem(item.id)}
													>
														Remove
													</button>
												</div>
											</div>
										</div>
									</article>
								))}
							</div>
						)}
					</section>

					<aside className="space-y-4">
						<div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm">
							<div className="flex items-center justify-between">
								<h2 className="text-lg font-semibold text-slate-900">Summary</h2>
								<span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">Secure</span>
							</div>

							<div className="mt-4 space-y-3 text-sm text-slate-600">
								<div className="flex items-center justify-between">
									<span>Subtotal</span>
									<span className="font-semibold text-slate-900">{formatCurrency(subTotal)}</span>
								</div>
								<div className="flex items-center justify-between">
									<span>Shipping</span>
									<span className="font-semibold text-slate-900">{shippingCost === 0 ? 'Free' : formatCurrency(shippingCost)}</span>
								</div>
								<div className="flex items-center justify-between">
									<span>Taxes (est.)</span>
									<span className="font-semibold text-slate-900">{formatCurrency(taxes)}</span>
								</div>
								{discount > 0 && (
									<div className="flex items-center justify-between text-emerald-700">
										<span>Promo applied ({PROMO_CODE})</span>
										<span className="font-semibold">- {formatCurrency(discount)}</span>
									</div>
								)}
							</div>

							<div className="mt-4 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

							<div className="mt-4 flex items-center justify-between text-base font-semibold text-slate-900">
								<span>Total</span>
								<span>{formatCurrency(total)}</span>
							</div>

							<button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-indigo-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-rose-500/25 transition hover:brightness-110">
								Proceed to checkout
							</button>

							<p className="mt-3 text-center text-xs text-slate-500">Secure checkout · International cards accepted</p>
						</div>

						<div className="rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-sm">
							<h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Shipping speed</h3>
							<div className="mt-4 space-y-3">
								{shippingOptions.map((option) => (
									<label
										key={option.id}
										className={`flex cursor-pointer items-start gap-3 rounded-xl border px-4 py-3 transition ${
											shippingId === option.id ? 'border-rose-500 bg-rose-50/60' : 'border-slate-200 bg-white'
										}`}
									>
										<input
											checked={shippingId === option.id}
											className="mt-1"
											name="shipping"
											onChange={() => setShippingId(option.id)}
											type="radio"
										/>
										<div className="flex flex-1 items-center justify-between gap-4">
											<div>
												<p className="text-sm font-semibold text-slate-900">{option.label}</p>
												<p className="text-xs text-slate-500">{option.eta}</p>
											</div>
											<span className="text-sm font-semibold text-slate-900">
												{option.price === 0 ? 'Free' : formatCurrency(option.price)}
											</span>
										</div>
									</label>
								))}
							</div>
						</div>

						<div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm">
							<div className="flex items-center justify-between">
								<h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Apply reward</h3>
								<span className="text-xs font-semibold text-emerald-700">10% off · {PROMO_CODE}</span>
							</div>
							<div className="mt-4 flex flex-col gap-3 sm:flex-row">
								<input
									value={promo}
									onChange={(e) => setPromo(e.target.value)}
									placeholder="Enter promo code"
									className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-700 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none"
									type="text"
								/>
								<button
									type="button"
									className="w-full shrink-0 rounded-xl border border-slate-200 bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 sm:w-32"
									onClick={() => setPromo((prev) => prev.trim())}
								>
									Apply
								</button>
							</div>
						</div>
					</aside>
				</div>

				<section className="mt-12 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm">
					<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
						<div>
							<p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">Handpicked for you</p>
							<h3 className="text-xl font-semibold text-slate-900">Keep exploring</h3>
							<p className="text-sm text-slate-500">Add-on pieces that pair with what is already in your bag.</p>
						</div>
						<button className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-900">
							View all suggestions
						</button>
					</div>

					<div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
					{suggestions.map((item) => (
						<div key={item.id} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
							<div className="aspect-[4/3] overflow-hidden">
								<img
									src={item.image}
									alt={item.name}
									className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
								/>
							</div>
							<div className="flex items-center justify-between px-4 py-3">
								<div>
									<p className="text-sm font-semibold text-slate-900">{item.name}</p>
									<p className="text-xs text-slate-500">{item.note}</p>
								</div>
								<span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-900 shadow">
									{formatCurrency(item.price)}
								</span>
								</div>
							</div>
						))}
					</div>
				</section>
			</div>
		</div>
	)
}

export default CartPage
