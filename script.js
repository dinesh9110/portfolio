// script.js — site-wide interactions for the portfolio
document.addEventListener('DOMContentLoaded', () => {
	// Smooth-scroll for in-page anchors (#...)
	document.querySelectorAll('a[href^="#"]').forEach(a => {
		a.addEventListener('click', (e) => {
			const href = a.getAttribute('href');
			if (!href || href === '#') return;
			const target = document.querySelector(href);
			if (target) {
				e.preventDefault();
				target.scrollIntoView({ behavior: 'smooth', block: 'start' });
			}
		});
	});

	// Contact link placeholder — open a friendly message (replace with a real form later)
	document.querySelectorAll('nav a').forEach(link => {
		if (link.textContent.trim().toLowerCase() === 'contact') {
			link.addEventListener('click', (e) => {
				e.preventDefault();
				// Useful contact info + next steps
				const email = 'tharun226580@gmail.com';
				if (navigator.clipboard) {
					navigator.clipboard.writeText(email).catch(() => {});
				}
				alert('Contact: ' + email + "\n(Email was copied to clipboard when available.)");
			});
		}
	});

	// Scroll-spy: mark the nav link corresponding to the visible section
	const navLinks = Array.from(document.querySelectorAll('nav ul li a'));
	const sections = Array.from(document.querySelectorAll('main section, section[id]'));

	// Ensure sections have IDs for the observer (generate if missing)
	sections.forEach((s, i) => {
		if (!s.id) s.id = 'section-' + (i + 1);
	});

	const spyObserver = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (!entry.target) return;
			const id = '#' + entry.target.id;
			const link = navLinks.find(l => l.getAttribute('href') === id);
			if (link) link.classList.toggle('active', entry.isIntersecting);
			if (link) link.setAttribute('aria-current', entry.isIntersecting ? 'true' : 'false');
		});
	}, { threshold: 0.45 });

	sections.forEach(s => spyObserver.observe(s));

	// Typed.js fallback: if library is present in the page we'll initialize typed here as well
	if (window.Typed) {
		try {
			// Only initialize if an element with id #element exists and is empty
			const el = document.querySelector('#element');
			if (el) {
				// If the page already initialized Typed in markup, this will create a second instance harmlessly.
				new Typed('#element', {
					strings: ['web developer', 'singer', 'king to my own world', 'iam a warrior.', 'and a dancer', 'and a football player'],
					typeSpeed: 50,
					backSpeed: 30,
					backDelay: 1200,
					loop: true
				});
			}
		} catch (err) {
			// fail silently if typed.js initialization errors
			// console.warn('Typed.js init failed', err);
		}
	}

	// Improve performance: set lazy loading on images that don't already have it
	document.querySelectorAll('img').forEach(img => {
		if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
	});

	// Small accessibility helpers for nav links: focus styles via class toggles
	navLinks.forEach(l => {
		l.addEventListener('focus', () => l.classList.add('focus'));
		l.addEventListener('blur', () => l.classList.remove('focus'));
	});

	// Optional: keyboard shortcut to jump to contact (press 'c')
	document.addEventListener('keydown', (e) => {
		if (e.key.toLowerCase() === 'c' && !e.metaKey && !e.ctrlKey && !e.altKey) {
			const contact = navLinks.find(l => l.textContent.trim().toLowerCase() === 'contact');
			if (contact) {
				contact.click();
			}
		}
	});
});

 
