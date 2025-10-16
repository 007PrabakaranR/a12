import Link from "next/link";

export default function Page() {
    return (
        <div>
            <h2>Hello Buddy From Target</h2>
            <Link href={'/demo'}>demo</Link><br />
            <Link href={'/demo/demo1'}>demo1</Link>
        </div>
    );
}