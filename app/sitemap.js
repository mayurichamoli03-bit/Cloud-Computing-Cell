import { SITE_URL } from "../config/siteMetadata";

const publicRoutes = [
  { path: "/", priority: 1 },
  { path: "/team", priority: 0.8 },
  { path: "/events", priority: 0.8 },
  { path: "/register", priority: 0.6 },
  { path: "/contact", priority: 0.6 },
];

export default function sitemap() {
  return publicRoutes.map(({ path, priority }) => ({
    url: new URL(path, SITE_URL).toString(),
    changeFrequency: "monthly",
    priority,
  }));
}
