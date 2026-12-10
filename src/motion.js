// Apparitions au défilement sur ordinateur : chaque élément joue une animation
// de 450 ms quand il entre à l'écran. Rien n'est caché sans JavaScript, et le
// DOM n'est jamais modifié (Web Animations API), donc aucun conflit avec React.
const DURATION = 450;
const STAGGER = 70;
const EASING = 'cubic-bezier(0.2, 0.7, 0.2, 1)';

const KEYFRAMES = {
	rise: [
		{ opacity: 0, transform: 'translateY(2.5rem)' },
		{ opacity: 1, transform: 'none' },
	],
	pop: [
		{ opacity: 0, transform: 'scale(0.8)' },
		{ opacity: 1, transform: 'none' },
	],
};

export function startReveals() {
	const desktop = window.matchMedia('(min-width: 64rem) and (prefers-reduced-motion: no-preference)');
	if (!desktop.matches || !('IntersectionObserver' in window)) return () => {};

	const animations = new Map();
	const elements = document.querySelectorAll('.reveal, .section-title');

	for (const element of elements) {
		// Ce qui est déjà visible au chargement ne bouge pas.
		if (element.getBoundingClientRect().top < window.innerHeight) continue;

		const keyframes = element.classList.contains('tech-item') ? KEYFRAMES.pop : KEYFRAMES.rise;
		const animation = element.animate(keyframes, { duration: DURATION, easing: EASING, fill: 'backwards' });
		animation.pause();
		animations.set(element, animation);
	}

	const observer = new IntersectionObserver(
		(entries) => {
			const entering = entries.filter((entry) => entry.isIntersecting);
			entering.forEach(({ target }, index) => {
				const animation = animations.get(target);
				if (!animation) return;
				// Les éléments qui arrivent ensemble se suivent de près.
				animation.effect.updateTiming({ delay: Math.min(index, 4) * STAGGER });
				animation.play();
				observer.unobserve(target);
			});
		},
		{ rootMargin: '0px 0px -12% 0px' },
	);

	animations.forEach((_, element) => observer.observe(element));

	return () => {
		observer.disconnect();
		animations.forEach((animation) => animation.cancel());
	};
}
