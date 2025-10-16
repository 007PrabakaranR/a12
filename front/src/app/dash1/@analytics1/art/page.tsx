import CartLayout1 from "@/component/Card1";
import Link from "next/link";

export default function Page() {
    return (
        <CartLayout1>
            <h1>Analaytics 1</h1>
            <h3>ART ANALYTICS</h3>
            <Link href={"/dash1"}>analytics</Link>
        </CartLayout1>
    );
}