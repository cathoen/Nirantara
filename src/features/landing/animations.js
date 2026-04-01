import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const initHeroAnimations = (loading) => {
    if (!loading) {
        setTimeout(() => {
            const elements = ['.hero-title', '.hero-sub', '.hero-btn', '.hero-scroll', '.hero-visual', '.hero-visual-mobile'];
            const existingElements = elements.filter(el => document.querySelector(el));
            if (existingElements.length === 0) return;

            gsap.fromTo('.hero-title', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: 'power3.out' });
            gsap.fromTo('.hero-sub', { opacity: 0, y: 25 }, { opacity: 1, y: 0, duration: 0.7, delay: 0.7, ease: 'power2.out' });
            gsap.fromTo('.hero-btn', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, delay: 1.0, ease: 'power2.out' });
            gsap.fromTo('.hero-scroll', { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 1.6 });
            gsap.fromTo('.hero-visual', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 1.2, delay: 0.5, ease: 'power2.out' });
            gsap.fromTo('.hero-visual-mobile', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1.2, delay: 0.5, ease: 'power2.out' });
        }, 100);
    }
};

export const initScrollAnimations = (loading) => {
    if (!loading) {
        setTimeout(() => {
            const scrollTop = document.querySelector('.hero-scroll-top');
            const scrollBottom = document.querySelector('.hero-scroll-bottom');
            
            if (scrollTop) {
                gsap.fromTo('.hero-scroll-top',
                    { x: '-40%' },
                    {
                        x: '35%',
                        ease: 'none',
                        scrollTrigger: {
                            trigger: '.hero-scroll',
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 1,
                        }
                    }
                );
            }

            if (scrollBottom) {
                gsap.fromTo('.hero-scroll-bottom',
                    { x: '80%' },
                    {
                        x: '-70%',
                        ease: 'none',
                        scrollTrigger: {
                            trigger: '.hero-scroll',
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 1,
                        }
                    }
                );
            }
        }, 100);
    }
};

export const initSectionAnimations = (loading) => {
    if (!loading) {
        setTimeout(() => {
            const dataAnimElements = gsap.utils.toArray('[data-anim]');
            if (dataAnimElements.length > 0) {
                dataAnimElements.forEach((el) => {
                    gsap.fromTo(el,
                        { opacity: 0, y: 50 },
                        {
                            opacity: 1, y: 0, duration: 0.75, ease: 'power2.out',
                            scrollTrigger: { trigger: el, start: 'top 88%' }
                        }
                    );
                });
            }

            const challengeRows = gsap.utils.toArray('.challenge-row');
            if (challengeRows.length > 0) {
                challengeRows.forEach((el) => {
                    gsap.fromTo(el,
                        { opacity: 0, x: -50, clipPath: 'inset(0 100% 0 0)' },
                        {
                            opacity: 1, x: 0, clipPath: 'inset(0 0% 0 0)',
                            duration: 0.65, ease: 'power3.out',
                            scrollTrigger: { trigger: el, start: 'top 88%' }
                        }
                    );
                });
            }

            const challengeTitle = document.querySelector('.challenge-title');
            if (challengeTitle) {
                gsap.fromTo('.challenge-title',
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
                        scrollTrigger: { trigger: '.challenge-title', start: 'top 85%' }
                    }
                );
            }
        }, 100);
    }
};

export const initMismatchAnimations = (loading) => {
    if (!loading) {
        setTimeout(() => {
            const mmHeader = document.querySelector('.mm-header');
            const mmCards = document.querySelectorAll('.mm-card');

            if (mmHeader) {
                gsap.fromTo('.mm-header',
                    { opacity: 0, y: 40 },
                    {
                        opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
                        scrollTrigger: {
                            trigger: '.mm-header',
                            start: 'top 85%',
                            toggleActions: 'play none none none',
                        }
                    }
                );
            }

            if (mmCards.length > 0) {
                gsap.fromTo('.mm-card',
                    { opacity: 0, y: 60, scale: 0.96 },
                    {
                        opacity: 1, y: 0, scale: 1,
                        duration: 0.8, stagger: 0.15, ease: 'power3.out',
                        scrollTrigger: {
                            trigger: '.mm-card',
                            start: 'top 85%',
                            toggleActions: 'play none none none',
                        }
                    }
                );
            }
        }, 200);
    }
};
