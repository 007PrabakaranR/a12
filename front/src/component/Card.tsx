export default function CartLayout({children}: {children: React.ReactNode}) {

    return (
        <section className="p-2 m-2 border-2 border-amber-800 shadow-amber-500 flex justify-center align-middle">
            {children}
        </section>
    );
}