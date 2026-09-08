import CopyButton from "./copy-button";

const INSTALL_CMD =
  "curl -fsSL https://raw.githubusercontent.com/zeugmaster/pecan/main/install.sh | bash";

const REPO = "https://github.com/zeugmaster/pecan";
const UPDATE_CMD = `curl -fsSL https://raw.githubusercontent.com/zeugmaster/pecan/main/install.sh \\
  | MINTCTL_DIR="$HOME/pecan" bash -s -- update --with-mint`;

const SECTIONS = [
  ["install", "Install"],
  ["first-steps", "First steps"],
  ["day-to-day", "Day to day"],
  ["updates", "Updates"],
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
            <p>
              Run the installer as your normal user with access to Docker,
              including rootless Docker. It installs into <code>~/pecan</code>
              {" "}and links <code>~/.local/bin/mintctl</code>. Root installs on
              Linux use <code>/opt/pecan</code> and{" "}
              <code>/usr/local/bin/mintctl</code>. Choose another location with
              {" "}<code>--dir</code>.
            </p>
            <p>
              Make sure <code>docker info</code> works and Docker Compose v2
              supports <code>up --wait --wait-timeout</code>. If needed, add the
              user CLI directory to your shell&rsquo;s <code>PATH</code>:
            </p>
            <pre>
              <code>{`export PATH="$HOME/.local/bin:$PATH"`}</code>
            </pre>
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
            <p>
              Rootless Docker may need host configuration to publish ports
              80/443. You can use <code>--behind-proxy</code> with an existing
              reverse proxy, or <code>--plain-http</code> on a trusted LAN.
              {" "}<code>--install-docker</code> installs system Docker and
              requires root; set up rootless Docker separately. See the{" "}
              <a href={`${REPO}/blob/main/docs/operations.md#installing-and-operating-without-root`}>
                non-root setup guide
              </a>.
            </p>
            <p>
              If setup fails after configuration was saved, run{" "}
              <code>~/pecan/mintctl start</code> (or the CLI in your chosen
              directory) to retry. Your generated password and mint seed stay
              in place; rerunning the installer refuses to replace them.
            </p>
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

          <section id="updates">
            <h2>
              <a href="#updates">Updates</a>
            </h2>
            <p>
              <a href={`${REPO}/releases/tag/v0.3.1`}>Pecan v0.3.1</a> adds
              staged updates with automatic backups. Choose whether to update
              the console and processor, the bundled mint, or both:
            </p>
            <pre>
              <code>{`mintctl update --check               # preview a console update
mintctl update                       # console + processor; keep the mint pin
mintctl update --with-mint           # also use the release-tested mint
mintctl update --mint-version <tag>  # mint only; keep the console version`}</code>
            </pre>
            <p>
              Add <code>--version v0.3.1</code> to choose a Pecan release or{" "}
              <code>--yes</code> for unattended updates. You can preview both
              components with <code>mintctl update --with-mint --check</code>.
              The default preserves the mint version;{" "}
              <code>--with-mint</code> uses the mint version tested with the
              selected Pecan release. External mints use their own update tools.
            </p>
            <p>
              The CLI shows the version changes and asks for confirmation. It
              downloads and validates the target deployment before changing
              live files, then briefly pauses running services for a consistent
              backup. It recreates the selected services and waits for their
              health checks to pass. A console-only update pauses the mint for
              the backup but preserves its container and version.
            </p>
            <p>
              Backups and previous deployment files are saved privately under
              {" "}<code>&lt;install-dir&gt;/updates/before-*/</code>. With a bundled
              mint, the archive includes its database and seed. Store off-server
              copies encrypted. If startup fails, check <code>mintctl logs</code>
              {" "}and retry <code>mintctl start</code>; <code>RECOVERY.txt</code>
              {" "}in the backup directory explains how to restore the snapshot.
              Pecan never automatically downgrades a mint database. Restoring
              a snapshot discards activity since the backup.
            </p>
            <p>
              If your existing CLI predates these options, run the bootstrap
              as the installation&rsquo;s owner. Adjust <code>MINTCTL_DIR</code>
              {" "}to the existing directory; root installations normally use
              {" "}<code>/opt/pecan</code>:
            </p>
            <div className="install-block">
              <pre>
                <code>{UPDATE_CMD}</code>
              </pre>
              <CopyButton text={UPDATE_CMD} />
            </div>
            <p>
              Pre-0.2 installations with a managed mint need the migration in
              the{" "}
              <a href={`${REPO}/blob/main/docs/operations.md#updates-and-recovery`}>
                operations guide
              </a>{" "}
              before updating. After changing a mint/processor pairing, check
              the console&rsquo;s Mint tab to confirm the attachment.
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
