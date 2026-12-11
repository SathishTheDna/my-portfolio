// Floating "back to top" button that appears after scrolling down.
import { useEffect, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';

const BackToTop = () => {
	const [show, setShow] = useState(false);

	useEffect(() => {
		const onScroll = () => setShow(window.scrollY > 600);
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<button
			type="button"
			onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
			aria-label="Back to top"
			className={`fixed bottom-5 right-5 z-40 rounded-full border border-white/15 bg-ink/80 p-3 text-slate-200 shadow-xl backdrop-blur transition duration-300 hover:border-white/30 hover:text-white ${
				show ? 'opacity-100 translate-y-0' : 'pointer-events-none opacity-0 translate-y-3'
			}`}
		>
			<FiArrowUp className="h-5 w-5" />
		</button>
	);
};

export default BackToTop;
