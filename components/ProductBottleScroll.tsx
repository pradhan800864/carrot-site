"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Number of frames based on the files found (approx 150-240 based on typical ezgif export)
// We will dynamically determine or assume a count. 
// Based on file list, it goes up to at least 240. Let's start with a robust loader.
const FRAME_COUNT = 240;

export default function ProductBottleScroll() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // State to track loaded status of each frame
    // We use a simple array of HTMLImageElement | null
    const [images, setImages] = useState<(HTMLImageElement | null)[]>(new Array(FRAME_COUNT + 1).fill(null));
    const [isLoading, setIsLoading] = useState(true);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Map scroll progress to frame index
    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    // Splash opacities
    const splashStartOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
    const splashEndOpacity = useTransform(scrollYProgress, [0.9, 1], [0, 1]);

    // Progressive Image Loader
    useEffect(() => {
        let isMounted = true;

        const loadFrame = (index: number) => {
            return new Promise<HTMLImageElement>((resolve, reject) => {
                const img = new Image();
                const paddedIndex = index.toString().padStart(3, '0');
                img.src = `/ezgif-391a02cb5a29b501-jpg/ezgif-frame-${paddedIndex}.jpg`;
                img.onload = () => resolve(img);
                img.onerror = () => reject(new Error(`Failed to load frame ${index}`));
            });
        };

        const loadSequence = async () => {
            // Phase 1: Load Keyframes (e.g., every 10th frame) for immediate feedback
            // 240 / 10 = 24 frames (~2MB) -> Fast load
            const STRIDE = 10;
            const priorityPromises = [];

            for (let i = 1; i <= FRAME_COUNT; i += STRIDE) {
                priorityPromises.push(loadFrame(i).then(img => ({ index: i, img })));
            }

            // Wait for keyframes
            try {
                const loadedKeyframes = await Promise.all(priorityPromises);

                if (isMounted) {
                    setImages(prev => {
                        const newImages = [...prev];
                        loadedKeyframes.forEach(({ index, img }) => {
                            newImages[index] = img;
                        });
                        return newImages;
                    });
                    // Unblock UI immediately after keyframes
                    setIsLoading(false);
                }
            } catch (err) {
                console.error("Error loading keyframes", err);
                // Even if some fail, we can try to continue or show error
                setIsLoading(false);
            }

            // Phase 2: Load remaining frames in background
            const allIndices: number[] = [];
            for (let i = 1; i <= FRAME_COUNT; i++) {
                if (i % STRIDE !== 1) allIndices.push(i); // Skip already loaded
            }

            // Load in chunks to not freeze main thread
            const CHUNK_SIZE = 5;
            for (let i = 0; i < allIndices.length; i += CHUNK_SIZE) {
                if (!isMounted) break;
                const chunk = allIndices.slice(i, i + CHUNK_SIZE);
                const promises = chunk.map(idx => loadFrame(idx).then(img => ({ index: idx, img })).catch(() => null));

                const results = await Promise.all(promises);

                if (isMounted) {
                    setImages(prev => {
                        const newImages = [...prev];
                        results.forEach(res => {
                            if (res) newImages[res.index] = res.img;
                        });
                        return newImages;
                    });
                }
                // Small delay to yield to main thread if needed
                await new Promise(r => setTimeout(r, 0));
            }
        };

        loadSequence();
        return () => { isMounted = false; };
    }, []);

    // Render loop
    useEffect(() => {
        if (!canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Set high-DPI canvas dimensions
        const updateCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        updateCanvasSize();
        window.addEventListener("resize", updateCanvasSize);

        const render = () => {
            const desiredIndex = Math.min(
                Math.max(Math.floor(frameIndex.get()), 1), // 1-based index
                FRAME_COUNT
            );

            // Find closest loaded frame
            let img = images[desiredIndex];

            // Fallback: simple specific logic
            // search outwards from desiredIndex
            if (!img) {
                let offset = 1;
                while (offset < 20) { // Limit search radius
                    const lower = desiredIndex - offset;
                    const upper = desiredIndex + offset;
                    if (lower >= 1 && images[lower]) {
                        img = images[lower];
                        break;
                    }
                    if (upper <= FRAME_COUNT && images[upper]) {
                        img = images[upper];
                        break;
                    }
                    offset++;
                }
            }

            if (img) {
                // "Cover" fit logic for canvas
                const ratio = Math.max(canvas.width / img.width, canvas.height / img.height);
                const x = (canvas.width - img.width * ratio) / 2;
                const y = (canvas.height - img.height * ratio) / 2;

                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0, img.width, img.height, x, y, img.width * ratio, img.height * ratio);
            }
            requestAnimationFrame(render);
        };

        const animationId = requestAnimationFrame(render);
        return () => {
            window.removeEventListener("resize", updateCanvasSize);
            cancelAnimationFrame(animationId);
        };
    }, [images, frameIndex]);

    return (
        <div ref={containerRef} className="h-[500vh] relative bg-[#FFF3E0]">
            <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">

                {/* Loader */}
                {isLoading && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-[#FFF3E0]">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-500"></div>
                    </div>
                )}

                {/* Canvas Sequence */}
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Splash Start - Fades Out */}
                <motion.div
                    style={{ opacity: splashStartOpacity }}
                    className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center"
                >
                    <img
                        src="/images/carrot/splash-start.png"
                        alt="Splash Start"
                        className="w-full h-full object-cover mix-blend-multiply opacity-90"
                    />
                </motion.div>

                {/* Splash End - Fades In */}
                <motion.div
                    style={{ opacity: splashEndOpacity }}
                    className="absolute inset-0 z-20 pointer-events-none flex items-center justify-center"
                >
                    <img
                        src="/images/carrot/splash-end.png"
                        alt="Splash End"
                        className="w-full h-full object-cover mix-blend-multiply opacity-90"
                    />
                </motion.div>

                {/* Gradients Overlay for Depth */}
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-[#FFF3E0]/50" />
            </div>
        </div>
    );
}
