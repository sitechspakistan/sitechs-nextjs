import LegalPage from "../components/LegalPage";
import { pageMeta, pages } from "../../data/seo";

export const metadata = pageMeta(pages.cookies);

export default function CookiePolicyPage() {
  return <LegalPage page={pages.cookies} />;
}
