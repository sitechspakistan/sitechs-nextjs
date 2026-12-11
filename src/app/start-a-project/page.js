import Hero from "./Hero";
import StartProjectForm from "./StartProjectForm";
import Sidebar from "./Sidebar";
import JsonLd from "../components/JsonLd";
import { pageMeta, pages, breadcrumbSchema, contactPageSchema } from "../../data/seo";

export const metadata = pageMeta(pages.startProject);

export default function StartAProjectPage() {
  return (
    <main className="svc-page">
      <JsonLd data={breadcrumbSchema([["Start a project", "/start-a-project"]])} />
      <JsonLd data={contactPageSchema(pages.startProject)} />
      <Hero />
      <div id="form" className="sap-form-section theme-light">
        <div className="sap-form-section__inner">
          <StartProjectForm />
          <Sidebar />
        </div>
      </div>
    </main>
  );
}
