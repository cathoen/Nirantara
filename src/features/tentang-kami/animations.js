import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const initHeroAnimations = () => {
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        
        if (heroTitle) {
            gsap.fromTo('.hero-title',
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3 }
            );
        }
        
        if (heroSubtitle) {
            gsap.fromTo('.hero-subtitle',
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.6 }
            );
        }
    }, 100);
};

export const initFocusAnimations = () => {
    setTimeout(() => {
        const fokusHeading = document.querySelector('.fokus-heading');
        const fokusCards = document.querySelectorAll('.fokus-card');
        
        if (fokusHeading) {
            gsap.fromTo('.fokus-heading',
                { x: -40, opacity: 0 },
                {
                    x: 0, opacity: 1, duration: 0.8, ease: 'power2.out',
                    scrollTrigger: { trigger: '.fokus-heading', start: 'top 85%' },
                }
            );
        }

        if (fokusCards.length > 0) {
            gsap.fromTo('.fokus-card',
                { y: 50, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', stagger: 0.18,
                    scrollTrigger: { trigger: '.fokus-card', start: 'top 80%' },
                }
            );
        }
    }, 100);
};

export const initMissionAnimations = () => {
    setTimeout(() => {
        const misiWords = document.querySelectorAll('.misi-word');
        const misiSection = document.querySelector('.misi-section');
        
        if (misiWords.length > 0 && misiSection) {
            // Set warna awal
            gsap.set(misiWords, { color: '#D1D5DB' });

            // Buat timeline dengan ScrollTrigger
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: misiSection,
                    start: 'top top',
                    end: `+=${misiWords.length * 80}`,
                    pin: true,
                    scrub: 1,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });

            // Animasi perubahan warna
            tl.to(misiWords, {
                color: '#1F3A6F',
                stagger: { each: 0.15, ease: 'none' },
                ease: 'none',
            });
        }
    }, 300);
};

export const initContactAnimations = () => {
    setTimeout(() => {
        const contactSection = document.querySelector('.contact-section');
        
        if (contactSection) {
            gsap.set(contactSection, { opacity: 0, y: 60, scale: 0.98 });
            
            gsap.to(contactSection, {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 0.9,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: contactSection,
                    start: 'top 85%',
                    toggleActions: 'play none none none',
                },
            });
        }
    }, 500);
};
