import { ChevronDown } from "lucide-react";
import { useState } from "react";

export default function FAQItem({ question, answer }) {
    const [open, setOpen] = useState(false);

    return (
        <div className="border rounded-lg">
            <button
                onClick={() => setOpen(!open)}
                className="w-full flex justify-between items-center px-4 py-3 font-medium"
            >
                {question}
                <ChevronDown
                    className={`transition ${open ? "rotate-180" : ""}`}
                />
            </button>

            {open && (
                <div className="px-4 pb-4 text-[var(--color-black)] text-sm">
                    {answer}
                </div>
            )}
        </div>
    );
}
