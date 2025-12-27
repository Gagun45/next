import type { Metadata } from 'next';
import React from "react";

export const metadata: Metadata = {
  title: "Comments Page",
  description: "Comments Page description",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <p>Comments layout</p>
      {children}
    </div>
  );
}

