import type { Metadata } from 'next';
import React from "react";

export const metadata: Metadata = {
  title: 'Users Page',
  description: "Users Page description",
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <div>
          <p>Users layout</p>
          {children}
      </div>
  );
}

