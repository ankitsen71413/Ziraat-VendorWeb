export default function HelpArticleCard({ title, onClick }) {
    return (
        <div
            onClick={onClick}
            className="border rounded-lg p-5 hover:bg-[var(--color-white)]/40 transition cursor-pointer"
        >
            <h4 className="font-medium text-[var(--color-black)]">{title}</h4>
            <p className="text-sm text-[var(--color-black)] mt-1">
                Read step-by-step instructions →
            </p>
        </div>
    );
}
