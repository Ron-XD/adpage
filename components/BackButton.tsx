"use client";

import { useRouter } from "next/navigation";

interface BackButtonProps {
    label: string;
    className?: string;
}

export function BackButton({ label, className = "" }: BackButtonProps) {
    const router = useRouter();

    return (
        <button
            onClick={() => router.back()}
            className={`text-sm font-semibold text-cyan-700 hover:text-cyan-800 ${className}`}
        >
            {label}
        </button>
    );
}
