import React from "react";
import "./styles.css";
import dc1 from "./assets/datacenter1.webp";
import dc2 from "./assets/datacenter2.webp";
import grid from "./assets/grid.webp";
const sources = [
  {
    id: 1,
    label:
      "Data Center Dynamics, “Silicon Valley data centers stand empty awaiting power connections (report),” 2025.",
    url: "https://www.datacenterdynamics.com/en/news/silicon-valley-data-centers-stand-empty-awaiting-power-connections-report/",
  },
  {
    id: 2,
    label:
      "Tom’s Hardware, “Data centers in Nvidia’s hometown sit idle as grid struggles to keep up,” 2025.",
    url: "https://www.tomshardware.com/tech-industry/data-centers-in-nvidias-hometown-sit-idle-as-grid-struggles-to-keep-up",
  },
  {
    id: 3,
    label:
      "Liu et al., “Data Center Demand Response: Avoiding the Coincident Peak via Workload Shifting and Local Generation,” Caltech SMART, 2013.",
    url: "https://smart.caltech.edu/papers/dcdr2.pdf",
  },
  {
    id: 4,
    label:
      "Zhang et al., “A Data Center Demand Response Policy for Real World Workload Scenarios,” DATE, 2021.",
    url: "https://www.bu.edu/peaclab/files/2020/12/YZhang_DATE2021_DR_cameraReady.pdf",
  },
  {
    id: 5,
    label:
      "Baussart et al., “Scheduling based power capping in high performance computing systems,” Sustainable Computing, 2018.",
    url: "https://doi.org/10.1016/j.suscom.2018.05.007",
  },
  {
    id: 6,
    label:
      "California Energy Commission, “2025 IEPR: Preliminary Data Center Forecast,” 2025.",
    url: "https://www.energy.ca.gov/sites/default/files/2025-11/2025_IEPR_Preliminary_Data_Center_Forecast_ada.pdf",
  },
  {
    id: 7,
    label:
      "California Energy Commission, “Review of Silicon Valley Power 2023 Integrated Resource Plan,” 2025.",
    url: "https://efiling.energy.ca.gov/GetDocument.aspx?DocumentContentId=102957&tn=265948",
  },
  {
    id: 8,
    label:
      "Hanafy et al., “Going Green for Less Green: Optimizing the Cost of Reducing Cloud Carbon Emissions,” ASPLOS 2024.",
    url: "https://doi.org/10.1145/3620666.3651374",
  },
];

function Cite({ n }) {
  return (
    <a className="cite" href={`#ref-${n}`} aria-label={`Source ${n}`}>
      [{n}]
    </a>
  );
}

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <nav className="nav">
          <div className="brand">AI × Grid</div>
          <div className="navLinks">
            <a href="#problem">Problem</a>
            <a href="#peak">Peak stress</a>
            <a href="#gap">Gap</a>
            <a href="#actions">Actions</a>
            <a href="#refs">Sources</a>
          </div>
        </nav>

        <div className="heroInner">
          <p className="kicker">Public explainer • Santa Clara case</p>
          <h1>When AI Hits the Grid</h1>
          <p className="dek">
            Santa Clara shows that the power problem is also a timing problem.
            The biggest bottleneck is not just how much electricity AI uses,
            but when that demand shows up and whether software can coordinate with the grid.
          </p>

          <div className="meta">
            <span className="byline">Deven Jaimin Desai</span>
            <span className="dot">•</span>
            <span>CMPE 294</span>
            <span className="dot">•</span>
            <span>March 2026</span>
          </div>

          <div className="pullQuote">
            <span className="pullQuoteLabel">Pull quote</span>
            <p>“The problem is not only how much power AI uses. It is when it uses it.”</p>
          </div>

          <div className="heroCards">
            <div className="card">
              <h3>Local hook</h3>
              <p>
                Reports describe Santa Clara area data centers built but still waiting on power
                connections and upgrades.<Cite n={1} /> <Cite n={2} />
              </p>
            </div>
            <div className="card">
              <h3>What this argues</h3>
              <p>
                Coordination matters. Flexible workloads can shift away from peak hours through
                demand response, scheduling, and power capping.<Cite n={3} /> <Cite n={4} /> <Cite n={5} />
              </p>
            </div>
            <div className="card">
              <h3>Why now</h3>
              <p>
                Forecasting and planning show peak demand assumptions and growth pressures, but the
                operational “handshake” is still underdeveloped.<Cite n={6} /> <Cite n={7} />
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="content">
        <section id="problem" className="section">
          <h2>A data center can be finished and still unusable</h2>
          <p>
            AI feels weightless on a screen, but it runs on physical infrastructure:
            buildings full of servers drawing large amounts of electricity.
            In Santa Clara, the story becomes visible when facilities are ready yet
            cannot fully energize because grid upgrades and interconnection timelines lag behind demand.
            <Cite n={1} /> <Cite n={2} />
          </p>
          <div className="callout">
            <strong>What this page is doing:</strong> translating research into a public argument.
            Not “AI uses electricity,” but “peak timing and coordination decide whether grids strain or adapt.”
          </div>
        </section>

        <section id="peak" className="section">
          <h2>Peak load stress, explained like traffic</h2>
          <p>
            Peak load stress is the grid’s “rush hour.” Even if total daily energy use looks manageable,
            the worst strain happens when too many loads align. Forecasting methods translate requested
            capacity into expected peak demand using assumptions about utilization and ramping.
            <Cite n={6} />
          </p>
          <p>
            Planning helps measure the issue, but it does not automatically reduce peak moments in real time.
            A key question is whether flexible compute can shift away from peak windows without unacceptable
            performance impact.
          </p>

          <div className="pullQuote alt">
            <span className="pullQuoteLabel">Pull quote</span>
            <p>“When power is tight, scheduling becomes policy.”</p>
          </div>
        </section>

        <section id="gap" className="section">
          <h2>The missing middle layer is coordination</h2>
          <p>
            Reporting shows strain and delays, and planning sources quantify growth.
            But fewer public discussions describe the protocol layer that connects grid constraints to
            data center scheduling decisions. Research on demand response and power capping shows mechanisms,
            yet translating them into realistic, municipal-friendly coordination remains the gap.
            <Cite n={3} /> <Cite n={4} /> <Cite n={5} /> <Cite n={7} />
          </p>

          <div className="figure">
            <div className="figureHeader">
              <span className="figureLabel">Figure 1</span>
              <span className="figureTitle">The coordination gap</span>
            </div>
            <p className="figureCaption">
              This table shows the “handshake” problem: utilities can send signals, but schedulers need clear,
              measurable response rules that balance grid goals with compute goals.
            </p>

            <div className="tableWrap" role="region" aria-label="Coordination gap table" tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    <th>Grid signals a utility could provide</th>
                    <th>Scheduling responses a data center could take</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Peak alert window</td>
                    <td>Delay non-urgent batch jobs</td>
                  </tr>
                  <tr>
                    <td>Demand response event</td>
                    <td>Lower power cap for a time window</td>
                  </tr>
                  <tr>
                    <td>Local capacity constraint</td>
                    <td>Reschedule training to off-peak hours</td>
                  </tr>
                  <tr>
                    <td>Price or rate signal</td>
                    <td>Prioritize latency-sensitive services</td>
                  </tr>
                  <tr>
                    <td>Emergency curtailment request</td>
                    <td>Shift flexible work in time</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section id="actions" className="section">
          <h2>Three practical actions the literature supports</h2>

          <div className="grid2">
            <div className="miniCard">
              <h3>1) Shift non-urgent workloads</h3>
              <p>
                Experiments, backfills, and some training runs can move within hours or days if deadlines allow.
                Demand response work frames workload shifting as a peak-avoidance lever.
                <Cite n={3} /> <Cite n={4} />
              </p>
            </div>

            <div className="miniCard">
              <h3>2) Cap power during short windows</h3>
              <p>
                Power capping research argues scheduling can proactively order jobs to meet caps with less
                disruption than purely reactive throttling.
                <Cite n={5} />
              </p>
            </div>

            <div className="miniCard">
              <h3>3) Make tradeoffs visible</h3>
              <p>
                Sustainability scheduling can increase costs or completion time depending on patterns and constraints.
                That is exactly why evaluation must include both grid outcomes and compute outcomes.
                <Cite n={8} />
              </p>
            </div>

            <div className="miniCard emphasis">
              <h3>What this does not solve</h3>
              <p>
                Scheduling does not replace infrastructure buildout. It buys time and reduces peak pain while
                upgrades catch up. Local plans still matter.
                <Cite n={7} />
              </p>
            </div>
          </div>

          <div className="cta">
            <h3>Call to action</h3>
            <p>
              If AI data centers keep expanding, the question should be bigger than “how much power.”
              Utilities can define clear peak signals. Operators can classify flexible workloads.
              Researchers can publish protocols and metrics that make the tradeoffs explicit.
            </p>
          </div>
        </section>

        <section id="refs" className="section">
          <h2>Sources</h2>
          <p className="small">
            This page uses a lightweight citation style for a public audience. Full details are below.
          </p>

          <ol className="refsList">
            {sources.map((s) => (
              <li key={s.id} id={`ref-${s.id}`}>
                <a href={s.url} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ol>

          <h3>Image links</h3>
          <p className="small">
            <img src={dc1} alt="Data center server racks" className="heroImg" />
<img src={dc2} alt="Server racks in a data center" className="heroImg" />
<img src={grid} alt="Electric transmission lines" className="heroImg" />
          </p>
        </section>

        <footer className="footer">
          <p className="small">
            Workshop draft for CMPE 294. Designed for a non-specialist audience.
          </p>
        </footer>
      </main>
    </div>
  );
}