

export default function HelpCategoryCard({ title, description, icon }) {
    return (

        <div className=" border  bg-[var(--color-white)] rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center justify-center rounded-lg  text-[var(--color-secondary)] mb-4">
                {icon}
            </div>

            <h3 className="font-semibold text-lg mb-2">{title}</h3>
            <p className="text-[var(--color-black)] text-md">{description}</p>
        </div>


    );
}
