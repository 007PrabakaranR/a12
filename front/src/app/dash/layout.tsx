// import Analytics from "./@analytics/page";
// import Notification from "./@notification/page";
// import Revenue from "./@revenue/page";

// export default function Layout({children}: {children: React.ReactNode}) {
//     return (
//         <section>
//             {children}
//             <div className="flex flex-2">
//             <Notification></Notification>
//             <Revenue></Revenue>
//             </div>

//             <Analytics></Analytics>
//         </section>
//     );
// }

export default function Layout({
  children,
  analytics,
  revenue,
  notification,
}: {
  children: React.ReactNode;
  analytics: React.ReactNode;
  revenue: React.ReactNode;
  notification: React.ReactNode;
}) {
  return(
    <div>
        <div>{children}</div>
        <div className="flex flex-row space-x-1">
            <div>{analytics}</div>
            <div>{revenue}</div>
        </div>
        <div>{notification}</div>
    </div>
  );
}
