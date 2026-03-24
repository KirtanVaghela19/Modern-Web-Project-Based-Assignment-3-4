import Layout from "../components/Layout";
import ErrorBanner from "../components/ErrorBanner";
import { getResearchers } from "../services/api";

export async function getServerSideProps() {
  try {
    const researchers = await getResearchers();
    return { props: { researchers } };
  } catch (error) {
    return { props: { researchers: [], error: error.message } };
  }
}

export default function ResearchersPage({ researchers, error }) {
  return (
    <Layout title="Researcher Directory" eyebrow="Find people, expertise, and collaboration signals">
      <ErrorBanner error={error} />

      <div className="listGrid">
        {researchers.map((researcher) => (
          <article className="listCard" key={researcher.id}>
            <div className="cardHeader">
              <span className="statusBadge">{researcher.field}</span>
              <span className="mutedText">{researcher.institution}</span>
            </div>
            <h2>{researcher.name}</h2>
            <p className="metaLine">Publications {researcher.publications}</p>
            <p>Active collaborations: {researcher.collaborations}</p>
          </article>
        ))}
      </div>
    </Layout>
  );
}
