export default function NotFound() {
  return (
    <main className="lost">
      <h1>This file does not exist</h1>
      <p>The address may be mistyped, or the page has moved.</p>
      <div className="row">
        <a className="btn primary" href="/">Go to the desktop</a>
        <a className="btn" href="/resume/">Read the résumé</a>
      </div>
    </main>
  );
}
