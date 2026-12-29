import LegalPage from "../components/LegalPage";
import { pageMeta, pages } from "../../data/seo";

export const metadata = pageMeta(pages.terms);

export default function TermsPage() {
  return <LegalPage page={pages.terms} />;
}
