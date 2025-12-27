import type { Metadata } from 'next';
import React from "react";

export const metadata: Metadata = {
  title: 'Posts Page',
  description: 'Posts Page description',
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
      <div>
        <p>Posts layout</p>
        {children}
      </div>
  );
}

