import CartLayout from "@/component/Card";
import Link from "next/link";

const Revenue = () => {
  return (
    <>
      <CartLayout>
        Enter Revenue
        <div>
          <div className="m-2">
            <Link href={"/dash/jio"}>go to JIO</Link>
          </div>
        </div>
      </CartLayout>
    </>
  );
};

export default Revenue;
