import Layout from "../components/Layout";
import ErrorBanner from "../components/ErrorBanner";
import { getOverview } from "../services/api";

export async function getServerSideProps() {
  try {
    const overview = await getOverview();
    return { props: { overview } };
  } catch (error) {
    return { props: { error: error.message } };
  }
}

export default function DashboardPage({ overview, error }) {
  const stats = overview?.stats || {};

  return (
    <Layout title="Research Intelligence Dashboard" eyebrow="Live overview">
      <ErrorBanner error={error} />

      <section className="statGrid">
        <article className="statCard">
          <span>Total Papers</span>
          <strong>{stats.papers || 0}</strong>
        </article>
        <article className="statCard">
          <span>Active Projects</span>
          <strong>{stats.projects || 0}</strong>
        </article>
        <article className="statCard">
          <span>Researchers</span>
          <strong>{stats.researchers || 0}</strong>
        </article>
        <article className="statCard">
          <span>Published</span>
          <strong>{stats.published || 0}</strong>
        </article>
        <article className="statCard">
          <span>Bookmarks</span>
          <strong>{stats.bookmarks || 0}</strong>
        </article>
      </section>

      <section className="contentGrid">
        <article className="panel panelFeature">
          <p className="panelEyebrow">Featured paper</p>
          <h2>{overview?.featuredPaper?.title}</h2>
          <p className="metaLine">
            {overview?.featuredPaper?.author} · {overview?.featuredPaper?.institution}
          </p>
          <p>{overview?.featuredPaper?.abstract}</p>
          <div className="tagRow">
            <span className="tag">{overview?.featuredPaper?.topic}</span>
            <span className="tag">{overview?.featuredPaper?.status}</span>
          </div>
        </article>

        <article className="panel">
          <p className="panelEyebrow">Trending topics</p>
          <div className="stackList">
            {(overview?.trendingTopics || []).map((topic) => (
              <div className="stackItem" key={topic}>
                <strong>{topic}</strong>
                <span>High researcher activity</span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <p className="panelEyebrow">Recent activity</p>
          <div className="stackList">
            {(overview?.recentActivity || []).map((item) => (
              <div className="stackItem" key={item}>
                <strong>Update</strong>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </article>
      </section>
    </Layout>
  );
}
