import { useRef, useEffect, useCallback, forwardRef, useImperativeHandle } from 'react';

const PARTICLE_COLORS = ['#ff6b9d', '#ffb347', '#7fff7f', '#87ceeb', '#ff87ab', '#ffeb3b'];

class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = Math.random() * 8 + 4;

        // Random velocity in all directions
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 15 + 5;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed - 10; // Initial upward boost

        this.gravity = 0.4;
        this.decay = 0.015;
        this.opacity = 1;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 10;
    }

    update() {
        this.vy += this.gravity;
        this.vx *= 0.99; // Air resistance
        this.vy *= 0.99;

        this.x += this.vx;
        this.y += this.vy;

        this.opacity -= this.decay;
        this.rotation += this.rotationSpeed;

        return this.opacity > 0;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;

        // Draw pixel-style square particle
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);

        ctx.restore();
    }
}

const ParticleCanvas = forwardRef(function ParticleCanvas(props, ref) {
    const canvasRef = useRef(null);
    const particlesRef = useRef([]);
    const animationRef = useRef(null);

    const createBurst = useCallback((x, y, count = 30) => {
        for (let i = 0; i < count; i++) {
            const color = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
            particlesRef.current.push(new Particle(x, y, color));
        }
    }, []);

    const triggerExplosion = useCallback((centerX, centerY) => {
        // Main burst
        createBurst(centerX, centerY, 30);

        // Secondary bursts with delay
        setTimeout(() => createBurst(centerX - 50, centerY - 30, 15), 200);
        setTimeout(() => createBurst(centerX + 50, centerY - 30, 15), 400);
    }, [createBurst]);

    // Expose triggerExplosion to parent
    useImperativeHandle(ref, () => ({
        triggerExplosion
    }), [triggerExplosion]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particlesRef.current = particlesRef.current.filter(particle => {
                particle.draw(ctx);
                return particle.update();
            });

            animationRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 100,
            }}
        />
    );
});

export default ParticleCanvas;
