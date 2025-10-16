export default function CartLayout1({children}: {children: React.ReactNode}) {
    return (
        <section className="bg-red-600 m-2 p-2 border-2 border-amber-500 shadow-orange-800 rounded-2xl">
            {children}
        </section>
    );
}