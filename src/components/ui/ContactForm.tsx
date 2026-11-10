
import { useState } from "react";
import { animate } from "animejs";
import { submitContactForm } from "../../services/contact";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
    const [errorMessage, setErrorMessage] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("submitting");
        setErrorMessage("");

        try {
            await submitContactForm(formData);
            setStatus("success");
            setFormData({ name: "", email: "", message: "" });

            // Animate success message
            animate(".success-message", {
                translateY: [8, 0],
                opacity: [0, 1],
                duration: 400,
                ease: "outQuad",
            });

        } catch (error) {
            console.error(error);
            setStatus("error");
            setErrorMessage("Something went wrong. Please try again or email directly to info@ghassan.online.");
        }
    };

    return (
        <div className="w-full">
            {status === "success" ? (
                <div className="success-message border border-line p-8">
                    <p className="label text-signal">Sent</p>
                    <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-fg">Thanks, message received.</h3>
                    <p className="mt-2 text-dim">I&apos;ll reply to the address you gave.</p>
                    <button onClick={() => setStatus("idle")} className="link mt-6 text-sm text-fg">
                        Send another
                    </button>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label htmlFor="name" className="label block">
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full border border-line bg-transparent px-3 py-2.5 text-fg placeholder-faint transition-colors focus:border-signal focus:outline-none"
                                placeholder="Your name"
                            />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="email" className="label block">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full border border-line bg-transparent px-3 py-2.5 text-fg placeholder-faint transition-colors focus:border-signal focus:outline-none"
                                placeholder="you@company.com"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="message" className="label block">
                            Message
                        </label>
                        <textarea
                            id="message"
                            name="message"
                            required
                            rows={6}
                            value={formData.message}
                            onChange={handleChange}
                            className="w-full resize-y border border-line bg-transparent px-3 py-2.5 text-fg placeholder-faint transition-colors focus:border-signal focus:outline-none"
                            placeholder="What are you working on?"
                        />
                    </div>

                    {status === "error" && (
                        <div className="border border-red-500/40 p-4 text-sm text-red-300">
                            {errorMessage}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="group inline-flex items-center gap-3 bg-signal px-5 py-3 text-sm font-semibold text-canvas transition-colors hover:bg-fg disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {status === "submitting" ? "Sending…" : (
                            <>
                                Send message <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
                            </>
                        )}
                    </button>
                </form>
            )}
        </div>
    );
}
