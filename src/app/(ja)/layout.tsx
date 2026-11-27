import type { Metadata } from "next";
import "../globals.css";
import { RootShell } from "../_shell";
import { layoutMetadata } from "../_meta";

export const metadata: Metadata = layoutMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <RootShell lang="ja">{children}</RootShell>;
}
