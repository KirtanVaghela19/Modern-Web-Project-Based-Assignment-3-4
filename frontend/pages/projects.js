import Layout from "../components/Layout";
import ErrorBanner from "../components/ErrorBanner";
import { getProjects } from "../services/api";

export async function getServerSideProps() {
  try {
    const projects = await getProjects();
    return { props: { projects } };
  } catch (error) {
    return { props: { projects: [], error: error.message } };
  }
}

export default function ProjectsPage({ projects, error }) {
  return (
    <Layout title="Research Projects" eyebrow="Track funded and emerging initiatives">
      <ErrorBanner error={error} />

      <div className="listGrid">
        {projects.map((project) => (
          <article className="listCard" key={project.id}>
            <div className="cardHeader">
              <span className="statusBadge">{project.status}</span>
              <span className="mutedText">{project.funding}</span>
            </div>
            <h2>{project.title}</h2>
            <p className="metaLine">{project.lead}</p>
            <p>{project.summary}</p>
            <div className="tagRow">
              <span className="tag">{project.timeline}</span>
            </div>
          </article>
        ))}
      </div>
    </Layout>
  );
}
