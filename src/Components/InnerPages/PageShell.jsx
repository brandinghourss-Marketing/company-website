// Dark redesign base for the inner pages: .bh-page + the fixed space background + <main id="main">.
import "./inner.css";

export default function PageShell({ children, className = "" }) {
  return (
    <div className={`bh-page${className ? " " + className : ""}`}>
      <div className="sky" aria-hidden="true" />
      <main id="main">{children}</main>
    </div>
  );
}
