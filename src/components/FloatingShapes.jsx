import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const FloatingShapes = () => {
    const shapesRef = useRef([]);

    useEffect(() => {
        shapesRef.current.forEach((shape, index) => {
            if (shape) {
                gsap.to(shape, {
                    y: `${Math.random() * 100 - 50}px`,
                    x: `${Math.random() * 100 - 50}px`,
                    rotation: Math.random() * 360,
                    duration: 3 + Math.random() * 2,
                    repeat: -1,
                    yoyo: true,
                    ease: 'sine.inOut',
                    delay: index * 0.2
                });
            }
        });
    }, []);

    const shapes = [
        { size: 60, color: 'rgba(13, 89, 242, 0.1)', top: '10%', left: '10%', shape: 'circle' },
        { size: 80, color: 'rgba(13, 89, 242, 0.08)', top: '20%', right: '15%', shape: 'square' },
        { size: 50, color: 'rgba(13, 89, 242, 0.12)', bottom: '15%', left: '20%', shape: 'triangle' },
        { size: 70, color: 'rgba(13, 89, 242, 0.09)', bottom: '25%', right: '10%', shape: 'circle' },
        { size: 40, color: 'rgba(13, 89, 242, 0.15)', top: '50%', left: '5%', shape: 'square' },
        { size: 55, color: 'rgba(13, 89, 242, 0.11)', top: '60%', right: '8%', shape: 'circle' }
    ];

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {shapes.map((shape, index) => (
                <div
                    key={index}
                    ref={el => shapesRef.current[index] = el}
                    className="absolute"
                    style={{
                        width: shape.size,
                        height: shape.size,
                        top: shape.top,
                        bottom: shape.bottom,
                        left: shape.left,
                        right: shape.right,
                        background: shape.color,
                        borderRadius: shape.shape === 'circle' ? '50%' : shape.shape === 'square' ? '10px' : '0',
                        clipPath: shape.shape === 'triangle' ? 'polygon(50% 0%, 0% 100%, 100% 100%)' : 'none',
                        backdropFilter: 'blur(2px)'
                    }}
                />
            ))}
        </div>
    );
};

export default FloatingShapes;
