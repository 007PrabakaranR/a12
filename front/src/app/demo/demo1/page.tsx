import Link from "next/link";

export default function Page() {
  return (
    <div>
      <h2>This is Demo1</h2>
      <h2>SOurce Folder</h2>
      <Link href={"/demo"}>demo1</Link><br />
      <Link href={'/demo2'}>demo3</Link>
    </div>
  );
}
