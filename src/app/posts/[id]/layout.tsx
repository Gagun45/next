import React from "react";

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
        <p>Post layout</p>
      {children}
    </div>
  );
}
