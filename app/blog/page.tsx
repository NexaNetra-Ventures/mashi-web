import type { Metadata } from "next";
import { BlogView } from "./blog-view";

export const metadata: Metadata = { title: "The Mashi blog" };

export default function BlogPage() {
  return <BlogView />;
}
