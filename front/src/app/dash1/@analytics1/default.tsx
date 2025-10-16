import CartLayout1 from "@/component/Card1";
import Link from "next/link";

export default function Page() {
    return (
        <CartLayout1>
            <h1>Analaytics 1</h1>
            <h2>Default</h2>
            <Link href={"/dash1/art"}>art</Link>
        </CartLayout1>
    );
}