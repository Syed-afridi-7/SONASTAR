import React, { useRef, useEffect } from 'react';

const ClickSpark = ({ children, sparkColor = '#FACC15', sparkCount = 8, sparkRadius = 15 }) => {
    const canvasRef = useRef(null);
    const sparksRef = useRef([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        let animationId;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        const createSparks = (x, y) => {
            for (let i = 0; i < sparkCount; i++) {
                const angle = (Math.PI * 2 * i) / sparkCount;
                sparksRef.current.push({
                    x,
                    y,
                    vx: Math.cos(angle) * (Math.random() * 2 + 2),
                    vy: Math.sin(angle) * (Math.random() * 2 + 2),
                    life: 1,
                    color: sparkColor,
                });
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            sparksRef.current.forEach((spark, index) => {
                spark.x += spark.vx;
                spark.y += spark.vy;
                spark.life -= 0.02;

                if (spark.life <= 0) {
                    sparksRef.current.splice(index, 1);
                } else {
                    ctx.globalAlpha = spark.life;
                    ctx.fillStyle = spark.color;
                    ctx.beginPath();
                    ctx.arc(spark.x, spark.y, 2, 0, Math.PI * 2);
                    ctx.fill();
                }
            });

            ctx.globalAlpha = 1;
            animationId = requestAnimationFrame(animate);
        };

        animate();

        const handleClick = (e) => {
            createSparks(e.clientX, e.clientY);
        };

        window.addEventListener('click', handleClick);

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('click', handleClick);
            cancelAnimationFrame(animationId);
        };
    }, [sparkColor, sparkCount]);

    return (
        <div className="relative w-full h-full">
            <canvas
                ref={canvasRef}
                className="fixed inset-0 pointer-events-none z-[9999]"
            />
            {children}
        </div>
    );
};

export default ClickSpark;
