import LegalPage from "../components/LegalPage";
import { pageMeta, pages } from "../../data/seo";

export const metadata = pageMeta(pages.gdpr);

export default function GdprPage() {
  return <LegalPage page={pages.gdpr} />;
}
