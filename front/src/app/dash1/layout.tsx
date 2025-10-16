export default function Layout({
  children,
  analytics1,
  notification1,
  revenue1,
}: {
  children: React.ReactNode;
  analytics1: React.ReactNode;
  notification1: React.ReactNode;
  revenue1: React.ReactNode;
}) {
  return (
    <section>
      {children}
      <div className="flex">
        <div>
          <div>{revenue1}</div>
          <div>{notification1}</div>
        </div>
        <div>{analytics1}</div>
      </div>
    </section>
  );
}
