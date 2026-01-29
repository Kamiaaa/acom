// components/Carousel.tsx
'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

export default function Carousel() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [currentImageCycle, setCurrentImageCycle] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [isImageCycling, setIsImageCycling] = useState(true);
    const [isMobile, setIsMobile] = useState(false);
    const carouselRef = useRef<HTMLDivElement>(null);

    // Check for mobile viewport
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        checkMobile();
        window.addEventListener('resize', checkMobile);

        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    // Different image sets for each slide
    const slides = [
        {
            id: 1,
            title: "Most",
            subtitle: "Bandwidth Consumed",
            description: "For limited time only!",
            buttonText: "Explore",
            items: [
                {
                    id: 'slide1-item1',
                    name: 'Slide 1 - Item 1',
                    image: "https://images.unsplash.com/photo-1609220136736-443140cffec6?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    color: 'border-blue-500',
                    category: 'Workspace'
                },
                {
                    id: 'slide1-item2',
                    name: 'Slide 1 - Item 2',
                    image: "https://images.unsplash.com/photo-1564156280315-1d42b4651629?q=80&w=784&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    color: 'border-green-500',
                    category: 'Gadgets'
                },
                {
                    id: 'slide1-item3',
                    name: 'Slide 1 - Item 3',
                    image: "https://images.unsplash.com/photo-1517554558809-9b4971b38f39?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    color: 'border-purple-500',
                    category: 'Accessories'
                }
            ]
        },
        {
            id: 2,
            title: "Most",
            subtitle: "Trusted Fiber Broadband of Bangladesh",
            description: "For limited time only!",
            buttonText: "Explore",
            items: [
                {
                    id: 'slide2-item1',
                    name: 'Slide 2 - Item 1',
                    image: "https://images.unsplash.com/photo-1577897113292-3b95936e5206?q=80&w=790&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    color: 'border-red-500',
                    category: 'Electronics'
                },
                {
                    id: 'slide2-item2',
                    name: 'Slide 2 - Item 2',
                    image: "https://images.unsplash.com/photo-1614144477821-9daf217ae100?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    color: 'border-yellow-500',
                    category: 'Home Appliances'
                },
                {
                    id: 'slide2-item3',
                    name: 'Slide 2 - Item 3',
                    image: "https://images.unsplash.com/photo-1641064496126-cf64a61c6fae?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    color: 'border-pink-500',
                    category: 'Kitchen'
                }
            ]
        },
        {
            id: 3,
            title: "Most",
            subtitle: "Bandwidth Consumed",
            description: "For limited time only!",
            buttonText: "Explore",
            items: [
                {
                    id: 'slide3-item1',
                    name: 'Slide 3 - Item 1',
                    image: "https://images.unsplash.com/photo-1648171146922-95a1bcd5ab68?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    color: 'border-indigo-500',
                    category: 'Fashion'
                },
                {
                    id: 'slide3-item2',
                    name: 'Slide 3 - Item 2',
                    image: "https://images.unsplash.com/photo-1489710437720-ebb67ec84dd2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    color: 'border-teal-500',
                    category: 'Sports'
                },
                {
                    id: 'slide3-item3',
                    name: 'Slide 3 - Item 3',
                    image: "https://images.unsplash.com/photo-1707454301491-3ae3acea8aa7?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    color: 'border-orange-500',
                    category: 'Outdoor'
                }
            ]
        },
        {
            id: 4,
            title: "Most",
            subtitle: "Trusted Fiber Broadband of Bangladesh",
            description: "Exclusive items available!",
            buttonText: "Shop Now",
            items: [
                {
                    id: 'slide4-item1',
                    name: 'Slide 4 - Item 1',
                    image: "https://images.unsplash.com/photo-1626984367254-fe8fa5e9c552?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    color: 'border-cyan-500',
                    category: 'Premium'
                },
                {
                    id: 'slide4-item2',
                    name: 'Slide 4 - Item 2',
                    image: "https://images.unsplash.com/photo-1672865295306-9ba7e7f0918c?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    color: 'border-lime-500',
                    category: 'Luxury'
                },
                {
                    id: 'slide4-item3',
                    name: 'Slide 4 - Item 3',
                    image: "https://images.unsplash.com/photo-1629168932235-3e2e585bc77e?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                    color: 'border-rose-500',
                    category: 'Exclusive'
                }
            ]
        }
    ];

    // Define clockwise rotation sequences for each position
    const getRotatedImages = (cycleIndex: number) => {
        const items = slides[currentSlide].items;
        // Clockwise rotation: Main → Small → Side → Main
        const clockwiseRotations = [
            { main: items[0], small: items[2], side: items[1] }, // Cycle 0: Item1 (main), Item3 (small), Item2 (side)
            { main: items[2], small: items[1], side: items[0] }, // Cycle 1: Item3 (main), Item2 (small), Item1 (side)
            { main: items[1], small: items[0], side: items[2] }, // Cycle 2: Item2 (main), Item1 (small), Item3 (side)
            { main: items[0], small: items[2], side: items[1] }, // Cycle 3: Item1 (main), Item3 (small), Item2 (side)
        ];
        return clockwiseRotations[cycleIndex % clockwiseRotations.length];
    };

    const rotatedImages = getRotatedImages(currentImageCycle);

    const nextSlide = () => {
        setIsImageCycling(false);
        setCurrentImageCycle(0);
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        // Resume image cycling after slide change
        setTimeout(() => setIsImageCycling(true), 1000);
    };

    const prevSlide = () => {
        setIsImageCycling(false);
        setCurrentImageCycle(0);
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
        setTimeout(() => setIsImageCycling(true), 1000);
    };

    const goToSlide = (index: number) => {
        setIsImageCycling(false);
        setCurrentImageCycle(0);
        setCurrentSlide(index);
        setTimeout(() => setIsImageCycling(true), 1000);
    };

    // Effect for clockwise image rotation within a slide
    useEffect(() => {
        if (!isImageCycling || isPaused) return;

        const imageRotationInterval = setInterval(() => {
            setCurrentImageCycle((prev) => {
                // Move to next cycle (clockwise)
                const nextCycle = prev + 1;
                // After 3 cycles, reset to 0 to show the sequence visually
                return nextCycle % 4;
            });
        }, 2000); // Change images every 2 seconds

        return () => clearInterval(imageRotationInterval);
    }, [isImageCycling, isPaused]);

    // Effect for slide rotation (slower)
    useEffect(() => {
        if (isPaused) return;

        const slideRotationInterval = setInterval(() => {
            nextSlide();
        }, 8000); // Change slides every 8 seconds

        return () => clearInterval(slideRotationInterval);
    }, [isPaused]);

    const handleTouchStart = (e: React.TouchEvent) => {
        if (!isMobile) return;
        setIsPaused(true);
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (!isMobile) return;
        setTimeout(() => setIsPaused(false), 1000);
    };

    const slide = slides[currentSlide];

    return (
        <section
            ref={carouselRef}
            className="px-4 py-8 bg-neutral-100 dark:bg-gray-900 lg:py-10 relative overflow-hidden min-h-screen flex flex-col justify-center"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            {/* SVG decoration on the left side */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/3 opacity-10 dark:opacity-5 z-0">
                <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 512 512"
                    className="w-64 h-64 text-[#f4901f] md:w-80 md:h-80 lg:w-96 lg:h-96"
                >
                    <path d="M 288.12 64.63 C 295.24 62.86 302.61 66.77 306.56 72.64 C 307.76 74.27 308.56 77.07 306.68 78.52 C 303.84 81.23 300.44 83.28 297.09 85.28 C 294.20 87.09 289.66 87.55 287.65 84.22 C 285.02 80.04 282.45 74.77 284.22 69.77 C 284.77 67.61 285.69 65.21 288.12 64.63 Z" fill="currentColor"/>
                    <path d="M 375.41 87.41 C 382.60 83.67 391.15 80.72 399.13 83.86 C 400.70 87.36 399.58 91.50 399.02 95.15 C 396.50 101.29 393.89 108.23 387.85 111.75 C 382.87 114.87 378.16 118.55 372.54 120.50 C 368.13 122.43 363.48 124.54 360.23 128.20 C 355.08 136.34 347.99 143.32 339.65 148.15 C 338.46 143.49 342.49 140.29 344.95 136.94 C 348.99 131.50 353.43 126.11 355.45 119.53 C 357.15 113.62 360.30 108.28 362.50 102.56 C 364.81 96.23 369.17 90.30 375.41 87.41 Z" fill="currentColor"/>
                    <path d="M 256.55 113.57 C 258.20 105.60 265.67 100.07 273.19 98.03 C 277.21 96.54 281.12 98.89 284.91 100.00 C 287.73 101.10 291.12 101.43 293.27 103.76 C 294.70 106.91 295.60 110.52 295.19 113.99 C 293.29 121.92 288.96 128.96 285.02 136.00 C 282.72 140.31 281.98 145.31 279.31 149.44 C 277.47 152.31 275.55 155.26 275.21 158.75 C 274.06 166.45 273.71 174.30 271.78 181.87 C 270.93 185.51 267.52 187.58 264.93 189.94 C 263.13 191.62 260.72 192.29 258.44 193.03 C 259.50 196.77 258.71 202.41 263.17 204.05 C 267.27 205.28 271.92 203.95 275.06 201.10 C 277.53 198.89 279.65 196.32 282.06 194.05 C 286.39 189.49 292.37 187.14 297.42 183.53 C 302.81 180.59 308.54 176.74 314.98 177.70 C 310.92 184.72 305.74 191.18 299.44 196.30 C 294.05 198.93 287.64 198.63 282.33 201.61 C 283.36 203.93 284.81 206.27 284.54 208.92 C 284.31 214.50 281.57 219.57 280.63 225.02 C 280.70 228.86 283.41 233.65 287.92 232.34 C 293.93 230.12 298.85 225.80 303.70 221.74 C 311.30 214.97 321.11 211.46 329.02 205.12 C 332.76 202.77 337.41 201.89 340.52 198.54 C 351.67 186.90 367.05 177.94 383.61 178.52 C 382.38 183.07 381.52 188.30 384.51 192.39 C 387.25 195.67 391.37 197.73 393.13 201.81 C 388.55 205.09 381.86 203.88 378.21 199.75 C 374.10 195.55 369.38 190.72 363.11 190.58 C 357.34 191.56 352.63 195.55 348.56 199.50 C 346.43 202.05 343.32 205.52 345.22 209.02 C 347.47 212.98 350.54 216.40 352.93 220.27 C 354.35 222.95 357.43 223.72 360.16 224.32 C 369.76 226.24 378.02 232.02 387.56 234.13 C 392.25 235.89 397.85 234.53 401.90 237.97 C 406.07 241.29 411.68 243.24 413.90 248.49 C 419.01 255.12 419.03 263.81 420.34 271.71 C 422.28 280.77 415.29 290.60 406.02 291.53 C 402.91 291.78 399.81 291.31 396.76 290.76 C 393.09 290.13 389.69 292.29 386.07 292.34 C 375.18 289.26 364.50 284.30 352.98 284.39 C 348.81 284.32 343.83 282.06 340.36 285.41 C 338.07 286.93 338.70 289.94 338.42 292.27 C 335.70 293.23 332.56 294.13 330.04 292.14 C 328.57 288.97 327.96 285.28 325.10 282.94 C 321.81 278.42 318.62 273.73 315.95 268.82 C 317.69 268.65 319.45 268.51 321.20 268.33 C 321.62 265.48 323.03 262.48 321.75 259.65 C 318.88 252.13 312.31 247.00 306.61 241.67 C 304.63 245.60 306.90 249.83 306.41 253.96 C 306.67 259.34 305.45 266.18 310.18 270.00 C 312.51 272.29 314.18 275.14 316.04 277.81 C 318.46 281.16 318.47 285.44 319.17 289.35 C 319.79 292.67 318.88 295.98 318.23 299.22 C 321.28 302.23 326.60 304.75 326.38 309.67 C 323.66 315.12 318.10 318.57 315.10 323.89 C 318.74 331.08 320.14 339.11 319.52 347.13 C 315.34 345.42 311.61 342.66 307.16 341.65 C 303.46 340.82 299.79 339.52 295.97 339.45 C 294.27 339.35 292.47 340.30 291.97 341.99 C 290.05 346.50 288.43 351.31 285.12 355.03 C 282.90 356.00 280.42 356.23 278.03 356.37 C 270.71 356.54 263.38 356.27 256.07 356.40 C 252.02 356.11 249.99 360.49 248.57 363.60 C 246.14 368.56 248.95 373.93 248.18 379.11 C 240.80 377.59 239.91 369.12 235.83 364.12 C 231.43 358.69 226.77 353.34 221.31 348.96 C 216.39 348.48 210.16 347.27 206.44 351.47 C 202.36 354.72 200.45 359.71 198.50 364.37 C 195.80 371.27 193.10 378.46 193.56 386.01 C 193.10 392.23 195.55 398.52 193.53 404.63 C 192.77 409.56 188.48 413.36 183.77 414.45 C 179.78 414.64 175.26 413.58 172.52 410.49 C 171.71 405.32 175.04 400.77 177.76 396.71 C 181.83 391.30 183.18 384.44 186.95 378.86 C 191.39 372.12 193.10 364.09 196.64 356.90 C 192.99 351.36 189.73 345.35 184.91 340.72 C 181.98 340.23 178.96 340.34 176.01 340.68 C 171.30 341.26 169.13 346.01 165.35 348.26 C 165.65 345.84 166.34 343.47 166.44 341.03 C 165.49 337.36 161.93 334.51 162.56 330.44 C 162.89 326.63 161.46 322.87 162.14 319.09 C 157.97 316.58 155.82 311.80 151.46 309.56 C 148.21 307.78 144.89 306.14 141.69 304.27 C 136.07 300.95 129.44 300.02 123.05 299.43 C 120.26 299.29 118.25 296.81 115.49 296.56 C 105.53 295.84 95.42 294.67 85.50 296.41 C 82.11 296.88 79.32 299.15 75.96 299.69 C 73.03 300.25 70.01 300.70 67.43 302.32 C 61.89 305.47 55.55 306.63 49.59 308.69 C 45.22 310.40 40.72 311.98 36.02 312.41 C 32.28 312.83 28.98 310.76 25.61 309.51 C 21.34 307.66 16.21 306.60 13.51 302.44 C 11.35 299.15 8.80 296.13 6.75 292.78 C 5.06 289.87 8.10 287.59 10.13 285.99 C 14.69 282.50 20.68 283.70 26.00 283.53 C 38.01 283.83 50.08 282.92 62.03 284.39 C 66.38 284.32 70.64 285.16 74.77 286.46 C 84.91 289.53 95.59 288.16 106.00 288.43 C 111.70 288.68 117.35 287.81 123.01 287.33 C 125.49 283.23 130.59 280.33 130.51 275.04 C 131.37 268.59 127.00 262.19 121.02 259.96 C 113.99 257.22 106.85 254.78 99.76 252.19 C 94.20 250.11 88.27 249.53 82.46 248.51 C 82.42 247.48 82.37 246.45 82.32 245.43 C 92.82 246.15 103.43 247.15 113.92 245.78 C 120.18 245.26 124.78 240.14 127.76 235.05 C 130.34 229.51 124.61 224.54 125.35 219.02 C 129.23 209.97 140.45 208.53 145.73 200.73 C 142.12 197.82 136.92 196.81 134.13 193.09 C 134.19 192.45 134.33 191.17 134.40 190.54 C 136.88 190.19 139.49 189.89 141.96 190.55 C 146.09 192.26 149.65 195.06 153.64 197.05 C 155.63 198.00 157.74 196.72 159.36 195.62 C 157.32 188.82 151.38 183.47 151.09 176.19 C 157.40 177.40 163.81 177.67 170.22 177.35 C 172.55 182.34 175.18 187.19 178.11 191.85 C 179.24 193.83 181.72 194.27 183.80 194.45 C 188.04 194.71 192.39 194.89 196.52 193.71 C 197.19 190.89 197.97 187.93 197.23 185.04 C 195.93 180.11 192.56 176.13 190.40 171.58 C 187.23 164.94 182.25 159.32 179.59 152.42 C 177.88 148.04 175.45 144.01 172.94 140.06 C 170.74 137.07 170.71 132.21 173.76 129.79 C 176.50 128.11 179.94 128.30 182.96 128.98 C 186.71 129.62 187.63 133.86 189.35 136.66 C 193.64 144.01 197.21 151.75 200.49 159.60 C 203.71 160.57 207.23 160.77 210.34 159.28 C 213.54 154.68 211.41 148.33 214.80 143.75 C 219.71 141.46 220.52 149.89 224.91 149.43 C 226.51 146.23 227.45 142.76 228.65 139.40 C 230.22 139.44 231.79 139.41 233.34 139.66 C 235.67 140.38 236.69 142.90 237.34 145.03 C 237.71 147.79 236.57 150.45 236.45 153.20 C 236.15 155.60 237.81 157.59 238.77 159.64 C 241.69 159.34 245.39 160.10 247.46 157.48 C 251.06 152.35 253.91 146.71 257.70 141.70 C 260.39 138.27 261.91 133.67 260.65 129.37 C 259.90 123.91 255.31 119.33 256.55 113.57 Z" fill="currentColor"/>
                    <path d="M 106.98 124.54 C 111.52 123.52 116.67 124.83 119.76 128.39 C 122.65 133.22 122.22 139.58 126.11 143.90 C 131.34 149.76 136.41 155.80 140.81 162.31 C 140.45 165.68 136.82 162.66 135.43 161.62 C 131.54 158.85 128.04 155.57 125.24 151.69 C 122.07 147.33 116.34 146.14 112.92 142.04 C 110.05 138.78 106.47 136.18 103.91 132.66 C 102.07 129.66 105.15 126.68 106.98 124.54 Z" fill="currentColor"/>
                    <path d="M 420.76 142.71 C 423.86 138.88 429.64 139.39 434.05 139.81 C 438.33 140.20 440.38 144.38 442.31 147.66 C 443.54 149.61 444.02 152.00 443.40 154.25 C 440.33 156.42 436.78 157.78 433.39 159.38 C 428.64 161.83 423.18 160.24 418.28 159.19 C 418.73 156.41 419.72 153.76 420.30 151.01 C 420.65 148.25 420.27 145.45 420.76 142.71 Z" fill="currentColor"/>
                    <path d="M 29.63 234.62 C 35.82 233.79 41.83 235.88 47.10 238.98 C 47.97 239.81 47.81 242.07 46.11 241.45 C 40.39 241.03 35.08 238.37 29.39 237.64 C 29.47 236.63 29.55 235.63 29.63 234.62 Z" fill="currentColor"/>
                    <path d="M 321.65 356.67 C 322.89 356.34 324.17 356.21 325.44 356.04 C 326.75 358.99 329.05 361.75 329.34 365.01 C 327.49 367.58 322.55 367.31 320.53 365.02 C 320.28 362.24 319.94 359.09 321.65 356.67 Z" fill="currentColor"/>
                    <path d="M 135.12 376.04 C 139.76 370.39 145.22 364.98 152.52 363.04 C 153.55 366.87 150.35 369.64 147.49 371.52 C 143.03 374.32 139.14 378.26 133.88 379.56 C 134.13 378.31 134.54 377.14 135.12 376.04 Z" fill="currentColor"/>
                    <path d="M 114.94 389.99 C 117.48 388.70 120.19 386.79 123.18 387.67 C 125.14 392.97 121.30 397.76 119.47 402.46 C 116.04 409.58 115.64 418.10 110.11 424.15 C 105.07 430.80 95.07 430.39 89.89 436.87 C 89.00 439.48 89.72 442.35 89.69 445.06 C 87.67 445.46 85.60 445.86 83.53 445.57 C 81.68 442.99 80.97 439.67 78.53 437.50 C 76.60 435.27 73.17 433.40 73.56 430.02 C 74.03 425.83 75.98 421.90 78.82 418.81 C 82.27 415.15 83.72 409.77 88.32 407.22 C 92.65 404.74 96.17 401.19 100.22 398.35 C 105.20 395.68 110.06 392.81 114.94 389.99 Z" fill="currentColor"/>
                    <path d="M 259.36 389.86 C 262.95 390.50 263.82 394.28 265.04 397.16 C 266.39 400.84 268.19 404.34 269.44 408.06 C 270.23 412.86 269.86 417.86 268.47 422.52 C 267.52 422.60 265.64 422.75 264.70 422.83 C 263.29 419.56 260.70 417.22 257.46 415.85 C 253.98 414.70 255.66 410.63 255.62 407.94 C 255.78 405.06 259.27 404.28 260.49 401.96 C 260.41 397.90 259.25 393.94 259.36 389.86 Z" fill="currentColor"/>
                </svg>
            </div>

            {/* SVG decoration on the right side */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/3 opacity-10 dark:opacity-5 z-0">
                <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    viewBox="0 0 512 512"
                    className="w-64 h-64 text-[#C6005C] md:w-80 md:h-80 lg:w-96 lg:h-96"
                >
                    <path d="M 288.12 64.63 C 295.24 62.86 302.61 66.77 306.56 72.64 C 307.76 74.27 308.56 77.07 306.68 78.52 C 303.84 81.23 300.44 83.28 297.09 85.28 C 294.20 87.09 289.66 87.55 287.65 84.22 C 285.02 80.04 282.45 74.77 284.22 69.77 C 284.77 67.61 285.69 65.21 288.12 64.63 Z" fill="currentColor"/>
                    <path d="M 375.41 87.41 C 382.60 83.67 391.15 80.72 399.13 83.86 C 400.70 87.36 399.58 91.50 399.02 95.15 C 396.50 101.29 393.89 108.23 387.85 111.75 C 382.87 114.87 378.16 118.55 372.54 120.50 C 368.13 122.43 363.48 124.54 360.23 128.20 C 355.08 136.34 347.99 143.32 339.65 148.15 C 338.46 143.49 342.49 140.29 344.95 136.94 C 348.99 131.50 353.43 126.11 355.45 119.53 C 357.15 113.62 360.30 108.28 362.50 102.56 C 364.81 96.23 369.17 90.30 375.41 87.41 Z" fill="currentColor"/>
                    <path d="M 256.55 113.57 C 258.20 105.60 265.67 100.07 273.19 98.03 C 277.21 96.54 281.12 98.89 284.91 100.00 C 287.73 101.10 291.12 101.43 293.27 103.76 C 294.70 106.91 295.60 110.52 295.19 113.99 C 293.29 121.92 288.96 128.96 285.02 136.00 C 282.72 140.31 281.98 145.31 279.31 149.44 C 277.47 152.31 275.55 155.26 275.21 158.75 C 274.06 166.45 273.71 174.30 271.78 181.87 C 270.93 185.51 267.52 187.58 264.93 189.94 C 263.13 191.62 260.72 192.29 258.44 193.03 C 259.50 196.77 258.71 202.41 263.17 204.05 C 267.27 205.28 271.92 203.95 275.06 201.10 C 277.53 198.89 279.65 196.32 282.06 194.05 C 286.39 189.49 292.37 187.14 297.42 183.53 C 302.81 180.59 308.54 176.74 314.98 177.70 C 310.92 184.72 305.74 191.18 299.44 196.30 C 294.05 198.93 287.64 198.63 282.33 201.61 C 283.36 203.93 284.81 206.27 284.54 208.92 C 284.31 214.50 281.57 219.57 280.63 225.02 C 280.70 228.86 283.41 233.65 287.92 232.34 C 293.93 230.12 298.85 225.80 303.70 221.74 C 311.30 214.97 321.11 211.46 329.02 205.12 C 332.76 202.77 337.41 201.89 340.52 198.54 C 351.67 186.90 367.05 177.94 383.61 178.52 C 382.38 183.07 381.52 188.30 384.51 192.39 C 387.25 195.67 391.37 197.73 393.13 201.81 C 388.55 205.09 381.86 203.88 378.21 199.75 C 374.10 195.55 369.38 190.72 363.11 190.58 C 357.34 191.56 352.63 195.55 348.56 199.50 C 346.43 202.05 343.32 205.52 345.22 209.02 C 347.47 212.98 350.54 216.40 352.93 220.27 C 354.35 222.95 357.43 223.72 360.16 224.32 C 369.76 226.24 378.02 232.02 387.56 234.13 C 392.25 235.89 397.85 234.53 401.90 237.97 C 406.07 241.29 411.68 243.24 413.90 248.49 C 419.01 255.12 419.03 263.81 420.34 271.71 C 422.28 280.77 415.29 290.60 406.02 291.53 C 402.91 291.78 399.81 291.31 396.76 290.76 C 393.09 290.13 389.69 292.29 386.07 292.34 C 375.18 289.26 364.50 284.30 352.98 284.39 C 348.81 284.32 343.83 282.06 340.36 285.41 C 338.07 286.93 338.70 289.94 338.42 292.27 C 335.70 293.23 332.56 294.13 330.04 292.14 C 328.57 288.97 327.96 285.28 325.10 282.94 C 321.81 278.42 318.62 273.73 315.95 268.82 C 317.69 268.65 319.45 268.51 321.20 268.33 C 321.62 265.48 323.03 262.48 321.75 259.65 C 318.88 252.13 312.31 247.00 306.61 241.67 C 304.63 245.60 306.90 249.83 306.41 253.96 C 306.67 259.34 305.45 266.18 310.18 270.00 C 312.51 272.29 314.18 275.14 316.04 277.81 C 318.46 281.16 318.47 285.44 319.17 289.35 C 319.79 292.67 318.88 295.98 318.23 299.22 C 321.28 302.23 326.60 304.75 326.38 309.67 C 323.66 315.12 318.10 318.57 315.10 323.89 C 318.74 331.08 320.14 339.11 319.52 347.13 C 315.34 345.42 311.61 342.66 307.16 341.65 C 303.46 340.82 299.79 339.52 295.97 339.45 C 294.27 339.35 292.47 340.30 291.97 341.99 C 290.05 346.50 288.43 351.31 285.12 355.03 C 282.90 356.00 280.42 356.23 278.03 356.37 C 270.71 356.54 263.38 356.27 256.07 356.40 C 252.02 356.11 249.99 360.49 248.57 363.60 C 246.14 368.56 248.95 373.93 248.18 379.11 C 240.80 377.59 239.91 369.12 235.83 364.12 C 231.43 358.69 226.77 353.34 221.31 348.96 C 216.39 348.48 210.16 347.27 206.44 351.47 C 202.36 354.72 200.45 359.71 198.50 364.37 C 195.80 371.27 193.10 378.46 193.56 386.01 C 193.10 392.23 195.55 398.52 193.53 404.63 C 192.77 409.56 188.48 413.36 183.77 414.45 C 179.78 414.64 175.26 413.58 172.52 410.49 C 171.71 405.32 175.04 400.77 177.76 396.71 C 181.83 391.30 183.18 384.44 186.95 378.86 C 191.39 372.12 193.10 364.09 196.64 356.90 C 192.99 351.36 189.73 345.35 184.91 340.72 C 181.98 340.23 178.96 340.34 176.01 340.68 C 171.30 341.26 169.13 346.01 165.35 348.26 C 165.65 345.84 166.34 343.47 166.44 341.03 C 165.49 337.36 161.93 334.51 162.56 330.44 C 162.89 326.63 161.46 322.87 162.14 319.09 C 157.97 316.58 155.82 311.80 151.46 309.56 C 148.21 307.78 144.89 306.14 141.69 304.27 C 136.07 300.95 129.44 300.02 123.05 299.43 C 120.26 299.29 118.25 296.81 115.49 296.56 C 105.53 295.84 95.42 294.67 85.50 296.41 C 82.11 296.88 79.32 299.15 75.96 299.69 C 73.03 300.25 70.01 300.70 67.43 302.32 C 61.89 305.47 55.55 306.63 49.59 308.69 C 45.22 310.40 40.72 311.98 36.02 312.41 C 32.28 312.83 28.98 310.76 25.61 309.51 C 21.34 307.66 16.21 306.60 13.51 302.44 C 11.35 299.15 8.80 296.13 6.75 292.78 C 5.06 289.87 8.10 287.59 10.13 285.99 C 14.69 282.50 20.68 283.70 26.00 283.53 C 38.01 283.83 50.08 282.92 62.03 284.39 C 66.38 284.32 70.64 285.16 74.77 286.46 C 84.91 289.53 95.59 288.16 106.00 288.43 C 111.70 288.68 117.35 287.81 123.01 287.33 C 125.49 283.23 130.59 280.33 130.51 275.04 C 131.37 268.59 127.00 262.19 121.02 259.96 C 113.99 257.22 106.85 254.78 99.76 252.19 C 94.20 250.11 88.27 249.53 82.46 248.51 C 82.42 247.48 82.37 246.45 82.32 245.43 C 92.82 246.15 103.43 247.15 113.92 245.78 C 120.18 245.26 124.78 240.14 127.76 235.05 C 130.34 229.51 124.61 224.54 125.35 219.02 C 129.23 209.97 140.45 208.53 145.73 200.73 C 142.12 197.82 136.92 196.81 134.13 193.09 C 134.19 192.45 134.33 191.17 134.40 190.54 C 136.88 190.19 139.49 189.89 141.96 190.55 C 146.09 192.26 149.65 195.06 153.64 197.05 C 155.63 198.00 157.74 196.72 159.36 195.62 C 157.32 188.82 151.38 183.47 151.09 176.19 C 157.40 177.40 163.81 177.67 170.22 177.35 C 172.55 182.34 175.18 187.19 178.11 191.85 C 179.24 193.83 181.72 194.27 183.80 194.45 C 188.04 194.71 192.39 194.89 196.52 193.71 C 197.19 190.89 197.97 187.93 197.23 185.04 C 195.93 180.11 192.56 176.13 190.40 171.58 C 187.23 164.94 182.25 159.32 179.59 152.42 C 177.88 148.04 175.45 144.01 172.94 140.06 C 170.74 137.07 170.71 132.21 173.76 129.79 C 176.50 128.11 179.94 128.30 182.96 128.98 C 186.71 129.62 187.63 133.86 189.35 136.66 C 193.64 144.01 197.21 151.75 200.49 159.60 C 203.71 160.57 207.23 160.77 210.34 159.28 C 213.54 154.68 211.41 148.33 214.80 143.75 C 219.71 141.46 220.52 149.89 224.91 149.43 C 226.51 146.23 227.45 142.76 228.65 139.40 C 230.22 139.44 231.79 139.41 233.34 139.66 C 235.67 140.38 236.69 142.90 237.34 145.03 C 237.71 147.79 236.57 150.45 236.45 153.20 C 236.15 155.60 237.81 157.59 238.77 159.64 C 241.69 159.34 245.39 160.10 247.46 157.48 C 251.06 152.35 253.91 146.71 257.70 141.70 C 260.39 138.27 261.91 133.67 260.65 129.37 C 259.90 123.91 255.31 119.33 256.55 113.57 Z" fill="currentColor"/>
                    <path d="M 106.98 124.54 C 111.52 123.52 116.67 124.83 119.76 128.39 C 122.65 133.22 122.22 139.58 126.11 143.90 C 131.34 149.76 136.41 155.80 140.81 162.31 C 140.45 165.68 136.82 162.66 135.43 161.62 C 131.54 158.85 128.04 155.57 125.24 151.69 C 122.07 147.33 116.34 146.14 112.92 142.04 C 110.05 138.78 106.47 136.18 103.91 132.66 C 102.07 129.66 105.15 126.68 106.98 124.54 Z" fill="currentColor"/>
                    <path d="M 420.76 142.71 C 423.86 138.88 429.64 139.39 434.05 139.81 C 438.33 140.20 440.38 144.38 442.31 147.66 C 443.54 149.61 444.02 152.00 443.40 154.25 C 440.33 156.42 436.78 157.78 433.39 159.38 C 428.64 161.83 423.18 160.24 418.28 159.19 C 418.73 156.41 419.72 153.76 420.30 151.01 C 420.65 148.25 420.27 145.45 420.76 142.71 Z" fill="currentColor"/>
                    <path d="M 29.63 234.62 C 35.82 233.79 41.83 235.88 47.10 238.98 C 47.97 239.81 47.81 242.07 46.11 241.45 C 40.39 241.03 35.08 238.37 29.39 237.64 C 29.47 236.63 29.55 235.63 29.63 234.62 Z" fill="currentColor"/>
                    <path d="M 321.65 356.67 C 322.89 356.34 324.17 356.21 325.44 356.04 C 326.75 358.99 329.05 361.75 329.34 365.01 C 327.49 367.58 322.55 367.31 320.53 365.02 C 320.28 362.24 319.94 359.09 321.65 356.67 Z" fill="currentColor"/>
                    <path d="M 135.12 376.04 C 139.76 370.39 145.22 364.98 152.52 363.04 C 153.55 366.87 150.35 369.64 147.49 371.52 C 143.03 374.32 139.14 378.26 133.88 379.56 C 134.13 378.31 134.54 377.14 135.12 376.04 Z" fill="currentColor"/>
                    <path d="M 114.94 389.99 C 117.48 388.70 120.19 386.79 123.18 387.67 C 125.14 392.97 121.30 397.76 119.47 402.46 C 116.04 409.58 115.64 418.10 110.11 424.15 C 105.07 430.80 95.07 430.39 89.89 436.87 C 89.00 439.48 89.72 442.35 89.69 445.06 C 87.67 445.46 85.60 445.86 83.53 445.57 C 81.68 442.99 80.97 439.67 78.53 437.50 C 76.60 435.27 73.17 433.40 73.56 430.02 C 74.03 425.83 75.98 421.90 78.82 418.81 C 82.27 415.15 83.72 409.77 88.32 407.22 C 92.65 404.74 96.17 401.19 100.22 398.35 C 105.20 395.68 110.06 392.81 114.94 389.99 Z" fill="currentColor"/>
                    <path d="M 259.36 389.86 C 262.95 390.50 263.82 394.28 265.04 397.16 C 266.39 400.84 268.19 404.34 269.44 408.06 C 270.23 412.86 269.86 417.86 268.47 422.52 C 267.52 422.60 265.64 422.75 264.70 422.83 C 263.29 419.56 260.70 417.22 257.46 415.85 C 253.98 414.70 255.66 410.63 255.62 407.94 C 255.78 405.06 259.27 404.28 260.49 401.96 C 260.41 397.90 259.25 393.94 259.36 389.86 Z" fill="currentColor"/>
                </svg>
            </div>

            {/* Content Container */}
            <div className="relative h-full w-full max-w-7xl mx-auto md:pt-40 z-10">
                <div className="grid lg:grid-cols-2 items-center justify-items-center gap-8 lg:gap-12 h-full">
                    {/* Text Content */}
                    <div className="order-2 lg:order-1 flex flex-col justify-center items-center text-center lg:text-left px-4 lg:px-0">
                        <p className="text-3xl sm:text-4xl md:text-5xl font-bold lg:text-7xl text-orange-600 mb-2 animate-fade-in">
                            {slide.title}
                        </p>
                        <p className="text-xl sm:text-2xl md:text-3xl font-bold lg:text-5xl text-black dark:text-white mb-4 animate-fade-in">
                            {slide.subtitle}
                        </p>
                        <p className="mt-2 text-sm sm:text-base lg:text-lg text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 animate-fade-in">
                            {slide.description}
                        </p>

                        <button className="text-base sm:text-lg lg:text-2xl bg-pink-800 dark:bg-pink-700 text-white py-2 sm:py-3 px-6 sm:px-8 mt-4 sm:mt-6 hover:bg-zinc-800 dark:hover:bg-zinc-700 transition-all duration-300 transform hover:scale-105 rounded-lg shadow-lg hover:shadow-xl animate-fade-in">
                            {slide.buttonText}
                        </button>
                    </div>

                    {/* Image Layout */}
                    <div className="order-1 lg:order-2 w-full max-w-4xl">
                        <div className="flex flex-col lg:h-[70vh] justify-center items-center">
                            {/* Main container for all images */}
                            <div className="relative w-full max-w-md lg:max-w-none px-4 lg:px-0">
                                {/* Mobile & Tablet: Optimized Layout */}
                                <div className="lg:hidden flex flex-col items-center space-y-4 sm:space-y-6">
                                    {/* Main Image (Mobile) */}
                                    <div className="relative w-full h-48 xs:h-56 sm:h-64 md:h-72 overflow-hidden group transition-all duration-500">
                                        <Image
                                            src={rotatedImages.main.image}
                                            alt={`${rotatedImages.main.name} - Main product`}
                                            fill
                                            className="object-cover transition-all duration-500"
                                            sizes="(max-width: 640px) 100vw, (max-width: 768px) 90vw, 384px"
                                            priority={currentSlide === 0}
                                            quality={isMobile ? 75 : 85}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                                    </div>

                                    {/* Small & Side Images Grid (Mobile) */}
                                    <div className="grid grid-cols-2 gap-3 sm:gap-4 w-full">
                                        {/* Small Image (Mobile) */}
                                        <div className="relative w-full h-36 xs:h-40 sm:h-44 md:h-48 overflow-hidden group transition-all duration-500">
                                            <Image
                                                src={rotatedImages.small.image}
                                                alt={`${rotatedImages.small.name} - Detail view`}
                                                fill
                                                className="object-cover transition-all duration-500"
                                                sizes="(max-width: 640px) 50vw, (max-width: 768px) 45vw, 192px"
                                                quality={isMobile ? 75 : 85}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                                        </div>

                                        {/* Side Image (Mobile) */}
                                        <div className="relative w-full h-36 xs:h-40 sm:h-44 md:h-48 overflow-hidden group transition-all duration-500">
                                            <Image
                                                src={rotatedImages.side.image}
                                                alt={`${rotatedImages.side.name} - Side view`}
                                                fill
                                                className="object-cover transition-all duration-500"
                                                sizes="(max-width: 640px) 50vw, (max-width: 768px) 45vw, 268px"
                                                quality={isMobile ? 75 : 85}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                                        </div>
                                    </div>
                                </div>

                                {/* Desktop: Original Layout */}
                                <div className="hidden lg:block relative w-full h-[500px]">
                                    {/* Main Image */}
                                    <div className="absolute left-0 top-0 w-[307px] h-[360px] overflow-hidden group z-10 transition-all duration-500">
                                        <div className="relative w-full h-full">
                                            <Image
                                                src={rotatedImages.main.image}
                                                alt={`${rotatedImages.main.name} - Main product`}
                                                fill
                                                className="object-cover transition-all duration-500"
                                                sizes="307px"
                                                priority={currentSlide === 0}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        </div>
                                    </div>

                                    {/* Side Image */}
                                    <div className="absolute left-[320px] top-[150px] w-[269px] h-[210px] overflow-hidden group z-20 transition-all duration-500">
                                        <div className="relative w-full h-full">
                                            <Image
                                                src={rotatedImages.side.image}
                                                alt={`${rotatedImages.side.name} - Side view`}
                                                fill
                                                className="object-cover transition-all duration-500"
                                                sizes="269px"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        </div>
                                    </div>

                                    {/* Small Image */}
                                    <div className="absolute left-[200px] top-[310px] w-[192px] h-[150px] overflow-hidden group z-30 transition-all duration-500">
                                        <div className="relative w-full h-full">
                                            <Image
                                                src={rotatedImages.small.image}
                                                alt={`${rotatedImages.small.name} - Detail view`}
                                                fill
                                                className="object-cover transition-all duration-500 group-hover:scale-125"
                                                sizes="192px"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Slide Indicators - Mobile Optimized */}
            <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex items-center space-x-2 sm:space-x-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className="focus:outline-none transition-all duration-300"
                        aria-label={`Go to slide ${index + 1}`}
                    >
                        <div className="relative">
                            {/* Background circle */}
                            <div className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${currentSlide === index
                                ? 'bg-black dark:bg-white scale-125'
                                : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                                }`} />

                            {/* Active indicator ring animation */}
                            {currentSlide === index && (
                                <div className="absolute inset-0 -m-0.5 sm:-m-1 border border-black dark:border-white rounded-full animate-ping opacity-50" />
                            )}
                        </div>
                    </button>
                ))}
            </div>
        </section>
    );
}