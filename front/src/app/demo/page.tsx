import Link from "next/link";

export default function Page() {
  const jio = false;
  return !jio ? (
    <div>
      <h2>Hello Buddy</h2>
      <Link href={'/demo/demo1'}>demo1</Link><br />
      <Link href={'/demo2'}>demo2</Link>
    </div>
  ) : (
    <div>
      <h3>Hello Sweety</h3>
    </div>
  );
}
