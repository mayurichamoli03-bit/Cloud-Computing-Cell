import ContactPageClient from "../../components/contact/ContactPageClient";
import { createPageMetadata } from "../../config/siteMetadata";

export const metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Contact Cloud Computing Cell (CCC), AKGEC about workshops, events, and technical collaborations.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactPageClient />;
}
