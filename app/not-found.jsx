export const metadata = { title: "Page not found – Muhammad Tayyab" };

export default function NotFound() {
  return (
    <main className="not-found">
      <h1>Page not found</h1>
      <p>This page doesn’t exist or has moved.</p>
      {/* A full page load, so the home page plays its intro. */}
      <a className="button button-outline" href="/">
        Back to home
      </a>
    </main>
  );
}
