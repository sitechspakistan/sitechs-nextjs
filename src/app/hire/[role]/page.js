import { notFound } from "next/navigation";
import RevealMotion from "../../components/RevealMotion";
import RoleRequest from "../RoleRequest";
import { AskUs } from "../Sections";
import { RoleHero, About, Tasks, Work, Interview, OtherRoles } from "./RoleSections";
import Reviews from "../../components/shared/Reviews";
import FaqSection from "../../components/services/FaqSection";
import JsonLd from "../../components/JsonLd";
import { hireRoles, findRole } from "../../../data/hireRoles";
import { pageMeta, breadcrumbSchema, serviceSchema } from "../../../data/seo";
import "../../../styles/hire.css";

export const dynamicParams = false; // any other address is a 404

export const generateStaticParams = () => hireRoles.map(({ slug }) => ({ role: slug }));

const metaFor = ({ slug, title, description }) => ({ title, description, path: `/hire/${slug}` });

export async function generateMetadata({ params }) {
  const role = findRole((await params).role);
  return role ? pageMeta(metaFor(role)) : {};
}

export default async function RolePage({ params }) {
  const role = findRole((await params).role);
  if (!role) notFound();

  const label = `Hire ${role.name}`;
  const meta = metaFor(role);

  return (
    <main className="svc-page hire-page">
      <JsonLd data={breadcrumbSchema([["Hire Talent", "/hire"], [label, meta.path]])} />
      <JsonLd data={serviceSchema(label, meta)} />
      <RevealMotion />
      <RoleHero role={role} />
      <About role={role} />
      <Tasks role={role} />
      <Work role={role} />
      <Interview role={role} />
      <Reviews lead={role.review} />
      <FaqSection
        eyebrowLabel="FAQ"
        title={`Hiring ${role.name}: common questions`}
        intro="If yours is not here, put it in the form and we will answer it directly."
        faqData={role.faq}
      >
        <AskUs />
      </FaqSection>
      <RoleRequest select={role.select} />
      <OtherRoles current={role.slug} />
    </main>
  );
}
