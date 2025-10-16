import Link from "next/link";

export default function Page() {
    return (
        <div>
            <h2>demo3</h2>
            <h1>The Page of Demo3</h1>
            <Link href={'/demo/demo1'}>demo1</Link>
        </div>
    );
}