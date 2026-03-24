export default function ErrorBanner({ error }) {
  if (!error) {
    return null;
  }

  return <div className="errorBanner">{error}</div>;
}
