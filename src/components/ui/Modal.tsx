import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../lib/utils";
import { useModalAnimation } from "../../hooks/useModalAnimation";

type ModalProps = {
    onClose: () => void;
    onClosed: () => void;
    isClosing: boolean;
    labelledBy?: string;
    className?: string;
    children: ReactNode;
};

// Plain dialog shell shared by the public pages: solid scrim, square panel, text close button.
export default function Modal({ onClose, onClosed, isClosing, labelledBy, className, children }: ModalProps) {
    const backdropRef = useRef<HTMLDivElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);

    useModalAnimation({ isClosing, onClosed, overlayRef: backdropRef, panelRef });

    useEffect(() => {
        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = originalOverflow;
        };
    }, []);

    return createPortal(
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
            <div ref={backdropRef} className="fixed inset-0 bg-black/80" onClick={onClose} />
            <div
                className="app-scroll relative h-full overflow-y-auto overscroll-contain"
                onClick={(e) => {
                    if (e.target === e.currentTarget) onClose();
                }}
            >
                <div
                    className="flex min-h-full items-center justify-center p-3 sm:p-8"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) onClose();
                    }}
                >
                    <div
                        ref={panelRef}
                        className={cn("relative w-full max-w-3xl border border-line bg-raised text-fg", className)}
                    >
                        <button
                            type="button"
                            onClick={onClose}
                            className="label absolute right-0 top-0 z-10 border-b border-l border-line bg-raised px-4 py-3 text-fg transition-colors hover:text-signal"
                        >
                            Close ✕
                        </button>
                        {children}
                    </div>
                </div>
            </div>
        </div>,
        document.body
    );
}
