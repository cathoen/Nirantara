import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const StatNumber = ({ target, suffix = '', className = '' }) => {
    const ref = useRef(null);
    useEffect(() => {
        const obj = { val: 0 };
        gsap.to(obj, {
            val: target, duration: 2.2, ease: 'power1.out',
            scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true },
            onUpdate: () => {
                if (ref.current)
                    ref.current.textContent = obj.val.toFixed(suffix === '%' ? 2 : 0) + suffix;
            },
        });
    }, [target, suffix]);
    return <span ref={ref} className={className}>0{suffix}</span>;
};

export default StatNumber;
