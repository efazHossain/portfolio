import { useState } from "react";

const projects = [
  {
    title: "Retail Growth Analytics",
    type: "Business intelligence",
    desc: "I compared revenue and gross margin across 13,526 simulated orders. Select a region to see how its margin compares with the business as a whole.",
    result: "The Midwest ranked last by margin, only 0.2 percentage points below the overall rate. I’d check product mix and fulfillment costs before recommending a pricing change.",
    tech: "SQL, PostgreSQL, Python, React",
    link: "https://github.com/efazHossain/retail-growth-analytics",
    evidence: "data/processed/executive-summary.md",
    label: "Read the findings",
    retail: true
  },
  {
    title: "Clinical Survival Analysis",
    type: "Healthcare analytics",
    desc: "I studied survival by tumor stage and estrogen receptor status using 1,980 METABRIC breast cancer records. I used 300 bootstrap resamples to estimate uncertainty.",
    result: "On 396 held-out records, the random survival forest had a concordance index of 0.684, with a bootstrap interval of 0.650 to 0.719.",
    tech: "Python, pandas, lifelines, scikit-survival",
    link: "https://github.com/efazHossain/clinical-survival-analysis",
    evidence: "MODEL_CARD.md",
    label: "Read the model card"
  },
  {
    title: "Recovering a Stale Data Pipeline",
    type: "Data engineering",
    desc: "I built a local workflow that checks data freshness, loads a new partition from MinIO into PostgreSQL and rebuilds dbt models when the source is stale.",
    result: "In a recovery test, the pipeline loaded 5,000 synthetic events, passed eight dbt tests and confirmed the source was fresh.",
    tech: "Python, SQL, Docker, PostgreSQL, MinIO, dbt",
    link: "https://github.com/efazHossain/agentic-dataops",
    evidence: "docs/demo-proof.md",
    label: "See the test run"
  },
  {
    title: "Customer Churn Prediction",
    type: "Machine learning",
    desc: "I built a scoring app that uses customer attributes and synthetic support notes. The notes come from the same account fields, so they don’t supply independent customer history.",
    result: "For the highest-risk 141 accounts, each structured model identified 107 churners. Adding synthetic notes reduced that count to 106.",
    tech: "Python, SQL, Sentence-BERT, logistic regression, XGBoost, SHAP, Streamlit",
    link: "https://github.com/efazHossain/multimodal-risk-detection",
    evidence: "reports/model_evaluation.csv",
    label: "Compare the models"
  }
];

const regions = [
  ["Midwest",3548,1310206.31,422009.30],
  ["West",3458,1282856.95,414149.83],
  ["Northeast",3004,1118206.08,363776.43],
  ["South",3516,1281475.62,418915.33]
];

function RegionView() {
  const [selected, select] = useState("Midwest");
  const [, orders, revenue, profit] = regions.find(row => row[0] === selected);
  const total = col => regions.reduce((sum,row) => sum + row[col], 0);
  const margin = 100 * profit / revenue;
  const delta = margin - 100 * total(3) / total(2);
  return <div className="my-5 border-y border-slate-700 py-5">
    <p className="mb-3 text-sm text-slate-300">January 2024 to June 2025 · Simulated orders</p>
    <div className="flex flex-wrap gap-2">{regions.map(([region]) =>
      <button type="button" key={region} aria-pressed={selected === region} onClick={() => select(region)}
        className="cursor-pointer rounded-full border border-cyan-300/50 px-4 py-2 text-sm text-cyan-100 aria-pressed:bg-cyan-300 aria-pressed:text-slate-950">{region}</button>)}</div>
    <dl aria-live="polite" className="mt-5 grid grid-cols-2 gap-4 text-sm text-slate-300 md:grid-cols-4">
      {[["Orders",orders.toLocaleString("en-US")],["Revenue",revenue.toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0})],["Gross margin",margin.toFixed(2)+"%"],["vs. overall",(delta>0?"+":"")+delta.toFixed(2)+" pp"]].map(([key,value]) =>
        <div key={key}><dt>{key}</dt><dd className="text-xl font-semibold text-white">{value}</dd></div>)}
    </dl>
    <p className="mt-3 text-xs text-slate-400">pp = percentage points. Gross margin is total profit divided by total revenue.</p>
  </div>;
}

function ProjectCard({ project }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg">
      <p className="mb-2 text-sm font-semibold text-cyan-300">{project.type}</p>
      <h3 className="mb-3 text-2xl font-bold text-white">{project.title}</h3>
      <p className="mb-4 leading-7 text-slate-300">{project.desc}</p>
      {project.retail && <RegionView />}
      <p className="mb-4 rounded-xl bg-cyan-950/40 p-3 text-sm text-cyan-100">
        <strong>Result:</strong> {project.result}
      </p>
      <p className="mb-5 text-sm text-slate-400">
        <strong>Tools:</strong> {project.tech}
      </p>
      <a
        href={project.link}
        target="_blank"
        rel="noreferrer"
        className="inline-block rounded-xl bg-cyan-400 px-4 py-2 font-semibold text-slate-950 hover:bg-cyan-300"
      >
        View repository
      </a>
      <a className="inline-block px-4 py-2 text-cyan-200 underline" href={project.link + "/blob/main/" + project.evidence}>{project.label}</a>
      {project.retail && <a href={project.link + "/tree/main/powerbi"} className="inline-block py-2 text-cyan-200 underline">Power BI project</a>}
    </div>
  );
}

function App() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#164e63,transparent_35%),#020617]">
      <section className="mx-auto max-w-6xl px-6 py-8">
        <nav className="mb-12 flex flex-wrap gap-4 items-center justify-between">
          <h1 className="text-xl font-bold text-white">Efaz Hossain</h1>
          <div className="flex gap-4 text-sm text-slate-300">
            <a href="#projects" className="hover:text-cyan-300">Projects</a>
            <a href="#skills" className="hover:text-cyan-300">Skills</a>
            <a href="#contact" className="hover:text-cyan-300">Contact</a>
          </div>
        </nav>

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Arlington, Texas · Data analytics
        </p>

        <h2 className="mb-6 max-w-4xl text-4xl font-extrabold tracking-tight text-white md:text-6xl">
          Retail analytics, clinical research and data engineering.
        </h2>

        <p className="max-w-3xl text-lg leading-8 text-slate-300">
          I’m Efaz, a data science graduate from UT Arlington. I used R to compare survival models as an undergraduate researcher. My independent work explores retail margins, customer retention and data quality.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a href="#projects" className="rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-300">
            View Projects
          </a>
          <a href="https://github.com/efazHossain" target="_blank" rel="noreferrer" className="rounded-xl border border-slate-700 px-5 py-3 font-semibold text-white hover:border-cyan-400">
            GitHub
          </a>
          <a href="/resume.pdf" className="rounded-xl border border-slate-700 px-5 py-3 font-semibold text-white hover:border-cyan-400">
            Resume
          </a>
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-12">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
          Featured Work
        </p>
        <h2 className="mb-8 text-4xl font-bold text-white">Projects</h2>
        <div className="grid gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
          <h2 className="mb-4 text-3xl font-bold text-white">Skills</h2>
          <p className="leading-8 text-slate-300">
            Python, SQL, R, pandas, NumPy, scikit-learn, XGBoost, SHAP, Streamlit, dbt,
            Docker, PostgreSQL, MinIO, lifelines, scikit-survival, machine learning,
            analytics engineering, survival analysis, and data engineering.
          </p>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-12 pb-20">
        <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-8">
          <h2 className="mb-4 text-3xl font-bold text-white">Let’s connect</h2>
          <p className="mb-6 text-slate-300">
            I’m interested in data scientist, data analyst, analytics engineer, and data engineer roles.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="mailto:efazhossain7@gmail.com" className="rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-slate-950 hover:bg-cyan-300">
              Email Me
            </a>
            <a href="https://www.linkedin.com/in/efaz-hossain-70b788258" target="_blank" rel="noreferrer" className="rounded-xl border border-slate-700 px-5 py-3 font-semibold text-white hover:border-cyan-400">
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;
