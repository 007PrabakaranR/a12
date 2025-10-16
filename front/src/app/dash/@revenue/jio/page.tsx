import CartLayout from "@/component/Card";
import Link from "next/link";

const Revenue = () => {
  return (
    <>
      <CartLayout>
        <div>
          <div className="mt-2">
            <Link href={"/dash"}>go to DASH</Link>
          </div>
        </div>
      </CartLayout>
    </>
  );
};

export default Revenue;
