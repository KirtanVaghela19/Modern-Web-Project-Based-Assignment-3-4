import Layout from "../../components/Layout";
import ErrorBanner from "../../components/ErrorBanner";
import { getPapers } from "../../services/api";

const topics = ["All", "AI Ethics", "Health Informatics", "Climate Data", "Open Science"];

export async function getServerSideProps(context) {
  const selectedTopic = context.query.topic || "All";

  try {
    const papers = await getPapers(selectedTopic === "All" ? "" : selectedTopic);
    return { props: { papers, selectedTopic } };
  } catch (error) {
    return { props: { papers: [], selectedTopic, error: error.message } };
  }
}

export default function PapersPage({ papers, selectedTopic, error }) {
  return (
    <Layout title="Research Papers" eyebrow="Discover and monitor current submissions">
      <ErrorBanner error={error} />

      <div className="filterRow">
        {topics.map((topic) => (
          <a
            key={topic}
            href={topic === "All" ? "/papers" : `/papers?topic=${encodeURIComponent(topic)}`}
            className={selectedTopic === topic ? "filterChip filterChipActive" : "filterChip"}
          >
            {topic}
          </a>
        ))}
      </div>

      <div className="listGrid">
        {papers.map((paper) => (
          <article className="listCard" key={paper.id}>
            <div className="cardHeader">
              <span className="statusBadge">{paper.status}</span>
              <span className="mutedText">{paper.year}</span>
            </div>
            <h2>{paper.title}</h2>
            <p className="metaLine">
              {paper.author} · {paper.institution}
            </p>
            <p>{paper.abstract}</p>
            <div className="tagRow">
              <span className="tag">{paper.topic}</span>
              <span className="tag">Bookmarks {paper.bookmarks}</span>
              <span className="tag">Citations {paper.citations}</span>
            </div>
          </article>
        ))}
      </div>
    </Layout>
  );
}
