import TeamShowcase from "../../components/team/TeamShowcase";
import { createPageMetadata } from "../../config/siteMetadata";

export const metadata = createPageMetadata({
  title: "Team",
  description:
    "Meet current and past members of Cloud Computing Cell (CCC), the student-led technical community at AKGEC.",
  path: "/team",
});

export default function TeamPage() {
  return <TeamShowcase />;
}
