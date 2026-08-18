import CopyButton from "./copy-button";

const INSTALL_CMD =
  "curl -fsSL https://raw.githubusercontent.com/zeugmaster/pecan/main/install.sh | bash";

const REPO = "https://github.com/zeugmaster/pecan";

const SECTIONS = [
  ["install", "Install"],
  ["first-steps", "First steps"],
  ["day-to-day", "Day to day"],
  ["good-to-know", "Good to know"],
  ["development", "Development"],
];

export default function Page() {
  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <a className="wordmark" href="#">
            pecan
          </a>
          <nav className="topbar-links">
            <a href="#install">Install</a>
            <a href={REPO}>GitHub</a>
          </nav>
        </div>
      </header>

      <div className="shell">
        <nav className="toc" aria-label="Sections">
          <div className="toc-label">Contents</div>
          <ul>
            {SECTIONS.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <main>
          <div className="hero">
            <h1>Pecan</h1>
            <p className="expansion">
              <b>P</b>rocessor and <b>E</b>cash <b>C</b>onsole for{" "}
              <b>A</b>lternative <b>N</b>umeraires
            </p>
            <p className="lede">
              A cash counter for a <a href="https://cashu.space">Cashu</a> mint.
              It lets a mint issue ecash for a unit of your choice (a local
              currency, a voucher, a community token), settled in person: the
              wallet creates a quote, the teller matches it by the short code on
              the customer&rsquo;s screen, cash changes hands, done.
            </p>
            <div className="install-hero">
              <div className="install-caption">
                One command on a Linux server (amd64/arm64)
              </div>
              <div className="install-block">
                <pre>
                  <code>{INSTALL_CMD}</code>
                </pre>
                <CopyButton text={INSTALL_CMD} />
              </div>
            </div>
            <p className="two-pieces">
              Two pieces: a <b>processor</b> that plugs into a{" "}
              <a href="https://github.com/cashubtc/cdk">cdk</a> mint over the
              stock payment-processor interface, and a web <b>console</b>{" "}
              &mdash; a match-first teller page plus an operator view with a
              live attachment checklist, an end-to-end self-test, and account
              management.
            </p>
          </div>

          <section id="install">
            <h2>
              <a href="#install">Install</a>
            </h2>
            <p>The guided installer asks what this server should run:</p>
            <ul>
              <li>
                <b>Processor + a new mint</b> &mdash; pick a unit and the
                mint&rsquo;s hostname; the mint (official{" "}
                <code>cashubtc/mintd</code> image) is configured, connected, and
                verified by the time the installer finishes. Its seed is shown
                once &mdash; write it down.
              </li>
              <li>
                <b>Processor only</b> &mdash; attach a mint you already run
                afterwards, in the console&rsquo;s Mint tab. Pecan never touches
                that mint&rsquo;s seed, database, or keysets; it verifies the
                attachment and says exactly what to fix.
              </li>
            </ul>
            <p>
              Then choose how the server is reached: a domain with automatic
              HTTPS (have DNS A records ready &mdash; the installer shows
              exactly which), behind your own reverse proxy, or plain HTTP on a
              trusted LAN. The console forces a password change at the first
              sign-in. Every question has a flag twin for automation (
              <code>mintctl install --help</code>):
            </p>
            <pre>
              <code>{`mintctl install --yes --with-mint --unit ora \\
  --console-domain console.example.org --mint-domain mint.example.org`}</code>
            </pre>
          </section>

          <section id="first-steps">
            <h2>
              <a href="#first-steps">First steps</a>
            </h2>
            <p>
              With a bundled mint: write down the seed, let the checklist
              confirm itself, add teller accounts in the <b>Access</b> tab.
              Attaching your own mint: set unit and mint URL in the <b>Mint</b>{" "}
              tab, apply the generated snippet to your mintd (
              <code>cdk-mintd config apply</code>), restart it, and watch the
              checklist settle green.
            </p>
          </section>

          <section id="day-to-day">
            <h2>
              <a href="#day-to-day">Day to day</a>
            </h2>
            <pre>
              <code>
                mintctl status | logs | update | domain | backup | restore |
                start | stop | uninstall
              </code>
            </pre>
            <p>
              Backups, restore drills, server migration, proxy setups, and
              bundled-mint operations live in{" "}
              <a href={`${REPO}/blob/main/docs/operations.md`}>
                <code>docs/operations.md</code>
              </a>
              .
            </p>
          </section>

          <section id="good-to-know">
            <h2>
              <a href="#good-to-know">Good to know</a>
            </h2>
            <ul>
              <li>
                Needs cdk-mintd <b>v0.18.0-rc.0 or later</b> &mdash; the first
                release containing{" "}
                <a href="https://github.com/cashubtc/cdk/pull/2295">
                  cashubtc/cdk#2295
                </a>
                . The protocol is checked at connect time and the console names
                the required release. Wallet developers:{" "}
                <a href={`${REPO}/blob/main/docs/wallet-integration.md`}>
                  <code>docs/wallet-integration.md</code>
                </a>
                .
              </li>
              <li>
                Deposits are only accepted on wallet-locked quotes (NUT-20), and
                every settlement is cross-checked with the mint first.
              </li>
              <li>
                <code>mintctl backup</code> archives hold password hashes and
                the ticket ledger &mdash; and, with a bundled mint, its database
                and SEED. Store them encrypted.
              </li>
            </ul>
          </section>

          <section id="development">
            <h2>
              <a href="#development">Development</a>
            </h2>
            <p>
              <code>docker compose up --build</code> from a checkout &mdash;
              console on <code>http://localhost:9090</code> (demo{" "}
              <code>admin</code>/<code>admin</code>). Frontend in{" "}
              <code>web/</code>, processor in <code>processor/</code>, installer
              in <code>mintctl/</code>; CI tests every PR and publishes
              multi-arch images to <code>ghcr.io/zeugmaster/pecan</code>. The
              upstream research and rescope record live in{" "}
              <a href={`${REPO}/tree/main/docs`}>
                <code>docs/</code>
              </a>
              .
            </p>
          </section>

          <footer className="footer">
            <span>Pecan</span>
            <a href={REPO}>github.com/zeugmaster/pecan</a>
          </footer>
        </main>
      </div>
    </>
  );
}
