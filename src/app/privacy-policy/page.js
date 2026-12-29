import LegalPage from "../components/LegalPage";
import { pageMeta, pages } from "../../data/seo";

export const metadata = pageMeta(pages.privacy);

export default function PrivacyPolicyPage() {
  return <LegalPage page={pages.privacy} />;
}
