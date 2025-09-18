export default function Footer() {
	const startYear = 2025;
	const currentYear = new Date().getFullYear();
	const displayYear = startYear === currentYear ? `${currentYear}` : `${startYear}–${currentYear}`;

	return (
		<footer className="mt-auto w-full bg-gray-900 text-gray-300">
			<div className="mx-auto max-w-6xl px-4 py-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
				<div>
					<h2 className="text-white text-lg font-semibold mb-2">About</h2>
					<p className="text-sm leading-relaxed">
						ShopMate is your friendly e-commerce store for everyday essentials and trending products.
						We focus on quality, affordability, and fast delivery to your doorstep.
					</p>
				</div>
				<div>
					<h3 className="text-white font-semibold mb-2">Contact</h3>
					<ul className="space-y-1 text-sm">
						<li>
							<span className="font-medium">Mobile:</span>{' '}
							<a href="" className="hover:text-white">+1 (555) 123-4567</a>
						</li>
						<li>
							<span className="font-medium">Email:</span>{' '}
							<a href="" className="hover:text-white">support@shopmate.com</a>
						</li>
						<li>
							<span className="font-medium">Address:</span>{' '}
							<span>123, Market Street, Bangalore, India</span>
						</li>
					</ul>
				</div>
				<div>
					<h3 className="text-white font-semibold mb-2">Follow</h3>
					<p className="text-sm">Stay tuned for offers and new arrivals.</p>
				</div>
			</div>
			<div className="border-t border-white/10">
				<div className="mx-auto max-w-6xl px-4 py-4 text-xs text-gray-400 flex flex-col sm:flex-row items-center justify-between gap-2">
					<p>ShopMate © {displayYear}. Shopmeat Assets Management.</p>
					<p>All rights reserved.</p>
				</div>
			</div>
		</footer>
	);
}


