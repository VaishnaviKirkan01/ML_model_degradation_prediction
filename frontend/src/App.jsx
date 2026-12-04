import { useEffect, useState } from "react";
import {
  BrowserRouter, NavLink, Navigate, Route, Routes, useLocation, useNavigate,
} from "react-router-dom";
import RiskRadar from "./RiskRadar.jsx";
import FeatureImportance from "./FeatureImportance.jsx";
import PerformanceChart from "./PerformanceChart.jsx";
import {
  Activity, BrainCircuit, Boxes, ChartNoAxesCombined, CircleAlert, Command,
  Cpu, Gauge, GitBranch, Layers3, Radar, ScanEye, Settings2, ShieldCheck,
  Waves, Zap, AlertTriangle, CheckCircle2, BellRing, Clock3, RefreshCw,
  Sun, Moon, FlaskConical, Search, SlidersHorizontal, Database, ArrowUpRight,
} from "lucide-react";

const metrics = [
  { label: "TEST F1 SCORE", value: "0.8780", detail: "Random Forest candidate", icon: Gauge },
  { label: "PR-AUC", value: "0.9560", detail: "Test evaluation", icon: ChartNoAxesCombined },
  { label: "TEST ACCURACY", value: "88.89%", detail: "1260 test observations", icon: ShieldCheck },
  { label: "INPUT SIGNALS", value: "10", detail: "Monitoring features", icon: Waves },
];

const signals = [
  { name: "Feature drift", value: "PSI", icon: Radar, color: "cyan" },
  { name: "Missing values", value: "RATE", icon: ScanEye, color: "violet" },
  { name: "Prediction confidence", value: "SCORE", icon: Activity, color: "blue" },
  { name: "Model age", value: "DAYS", icon: Cpu, color: "amber" },
];

const featureData = [
  ["low_confidence_rate", 0.3266],
  ["avg_psi", 0.1700],
  ["missing_rate", 0.1407],
  ["max_psi", 0.0955],
  ["window_number", 0.0736],
  ["model_age_days", 0.0697],
  ["f1_change", 0.0524],
  ["prediction_mean", 0.0351],
  ["prediction_std", 0.0208],
  ["prediction_count", 0.0156],
];

function NeuralCore() {
  const nodes = [[85,65],[150,38],[220,75],[285,40],[55,150],[125,130],[205,145],[285,125],[85,235],[155,260],[230,225],[300,255],[150,195],[225,190]];
  const links = [[0,1],[1,2],[2,3],[0,4],[1,5],[2,6],[3,7],[4,5],[5,6],[6,7],[4,8],[5,9],[6,10],[7,11],[8,9],[9,10],[10,11],[5,12],[6,12],[6,13],[10,13],[12,13]];
  return (
    <div className="neural-visual">
      <div className="neural-orbit orbit-one" /><div className="neural-orbit orbit-two" /><div className="neural-orbit orbit-three" />
      <svg viewBox="0 0 360 300" className="neural-svg">
        <defs><linearGradient id="networkLine" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#22d3ee" /><stop offset="100%" stopColor="#8b5cf6" /></linearGradient><filter id="nodeGlow"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter></defs>
        {links.map(([a,b],i)=><line key={i} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke="url(#networkLine)" strokeWidth="1.4" opacity=".48" className="network-link" />)}
        {nodes.map(([x,y],i)=><g key={i} filter="url(#nodeGlow)"><circle cx={x} cy={y} r={i%3===0?5:3.5} fill={i%2===0?"#38dff5":"#a78bfa"} className="network-node" style={{animationDelay:`${i*.16}s`}} /></g>)}
      </svg>
      <div className="core-center"><div className="core-ring"><BrainCircuit size={43} strokeWidth={1.3} /></div><span>RF MODEL</span></div>
    </div>
  );
}

function PageHeading({ eyebrow, title, description, icon: Icon }) {
  return <section className="welcome-section page-welcome"><div><div className="eyebrow">{Icon&&<Icon size={14}/>} {eyebrow}</div><h1>{title}</h1>{description&&<p>{description}</p>}</div><div className="model-chip"><Cpu size={17}/><div><small>ACTIVE CANDIDATE</small><strong>Random Forest</strong></div></div></section>;
}

function OverviewPage() {
  return <>
    <PageHeading eyebrow="INTELLIGENT MODEL OBSERVABILITY" title={<>Model <span>Intelligence</span> Center</>} description="Observe model behavior. Detect drift. Anticipate degradation." icon={Zap}/>
    <section className="metrics-grid">{metrics.map(m=>{const Icon=m.icon;return <div className="metric-card" key={m.label}><div className="metric-top"><span>{m.label}</span><Icon size={18}/></div><strong className="metric-value">{m.value}</strong><small>{m.detail}</small></div>;})}</section>
    <section className="observatory-grid">
      <div className="panel neural-panel"><div className="panel-heading"><div><div className="eyebrow">NEURAL NETWORK VISUALIZATION</div><h2>Model Core</h2></div><span className="core-tag"><span/> MODEL LOADED</span></div><NeuralCore/><div className="core-footer"><div><span>MODEL TYPE</span><strong>Random Forest</strong></div><div><span>FEATURE INPUTS</span><strong>10 signals</strong></div><div><span>ENVIRONMENT</span><strong>Local evaluation</strong></div></div></div>
      <div className="panel signal-panel"><div className="panel-heading"><div><div className="eyebrow">MONITORING LAYER</div><h2>Signal Network</h2></div><Waves size={19} className="muted-icon"/></div><div className="signal-list">{signals.map(s=>{const Icon=s.icon;return <div className="signal-item" key={s.name}><div className={`signal-icon ${s.color}`}><Icon size={19}/></div><div className="signal-copy"><strong>{s.name}</strong><small>Monitoring input</small></div><span className="signal-type">{s.value}</span></div>;})}</div><div className="signal-note"><Activity size={16}/><span>Signals are displayed from the project's monitoring feature set.</span></div></div>
    </section>
  </>;
}

function DriftScannerPage() {
  const [threshold,setThreshold]=useState("0.20");
  const [values,setValues]=useState({avg_psi:"0.17",max_psi:"0.24",missing_rate:"0.02",low_confidence_rate:"0.12"});
  const [scan,setScan]=useState(null);
  const [history,setHistory]=useState([]);
  const [error,setError]=useState("");
  const update=(key,value)=>setValues(old=>({...old,[key]:value}));
  function runScan(e){
    e.preventDefault();
    const parsed=Object.fromEntries(Object.entries(values).map(([k,v])=>[k,Number(v)]));
    if(Object.values(parsed).some(v=>!Number.isFinite(v)||v<0||(v>1&&(v!==parsed.max_psi&&v!==parsed.avg_psi)))){
      setError("Enter valid non-negative numeric values. Rates must be between 0 and 1.");return;
    }
    if(parsed.missing_rate>1||parsed.low_confidence_rate>1){setError("Rate values must be between 0 and 1.");return;}
    setError("");
    const cutoff=Number(threshold);
    const findings=[
      {name:"Average PSI",value:parsed.avg_psi,limit:cutoff,unit:"",status:parsed.avg_psi>=cutoff?"warning":"normal"},
      {name:"Maximum PSI",value:parsed.max_psi,limit:cutoff,unit:"",status:parsed.max_psi>=cutoff?"warning":"normal"},
      {name:"Missing rate",value:parsed.missing_rate,limit:0.05,unit:"%",status:parsed.missing_rate>=0.05?"warning":"normal"},
      {name:"Low-confidence rate",value:parsed.low_confidence_rate,limit:0.20,unit:"%",status:parsed.low_confidence_rate>=0.20?"warning":"normal"},
    ];
    const result={id:Date.now(),date:new Date().toLocaleString(),findings,alerts:findings.filter(x=>x.status==="warning").length};
    setScan(result);setHistory(old=>[result,...old].slice(0,5));
  }
  return <>
    <PageHeading eyebrow="MODEL INPUT MONITORING" title="Drift Scanner" description="Run a configurable PSI and data-quality check against supplied monitoring values." icon={Radar}/>
    <section className="panel drift-page-panel">
      <div className="panel-heading"><div><div className="eyebrow">CONFIGURABLE SCAN</div><h2>Monitoring Signal Check</h2></div><Radar size={21} className="muted-icon"/></div>
      <div className="drift-disclaimer"><AlertTriangle size={16}/> Manual scenario scanner: values are entered by you. This page does not currently read live reference/current feature distributions from a monitoring pipeline.</div>
      <form className="drift-form" onSubmit={runScan}>
        <label className="risk-field">Average PSI<input type="number" min="0" step="0.001" value={values.avg_psi} onChange={e=>update("avg_psi",e.target.value)}/><small>Population Stability Index across monitored features</small></label>
        <label className="risk-field">Maximum PSI<input type="number" min="0" step="0.001" value={values.max_psi} onChange={e=>update("max_psi",e.target.value)}/><small>Highest observed feature PSI</small></label>
        <label className="risk-field">Missing-value rate<input type="number" min="0" max="1" step="0.001" value={values.missing_rate} onChange={e=>update("missing_rate",e.target.value)}/><small>Enter a decimal from 0 to 1</small></label>
        <label className="risk-field">Low-confidence rate<input type="number" min="0" max="1" step="0.001" value={values.low_confidence_rate} onChange={e=>update("low_confidence_rate",e.target.value)}/><small>Enter a decimal from 0 to 1</small></label>
        <label className="risk-field">PSI warning threshold<select value={threshold} onChange={e=>setThreshold(e.target.value)}><option value="0.10">0.10 · Sensitive</option><option value="0.20">0.20 · Standard</option><option value="0.25">0.25 · Relaxed</option></select><small>PSI thresholds are configurable heuristics</small></label>
        <button className="risk-predict-button" type="submit"><Radar size={17}/> Run drift scan</button>
      </form>
      {error&&<p className="risk-error">{error}</p>}
      {scan&&<div className="drift-results"><div className="drift-result-title"><div><div className="eyebrow">LATEST SCAN RESULT</div><h3>{scan.alerts?`${scan.alerts} signal(s) need review`:"No threshold breaches detected"}</h3></div><span className={scan.alerts?"drift-status-warning":"drift-status-normal"}>{scan.alerts?"REVIEW":"WITHIN LIMITS"}</span></div><div className="drift-findings">{scan.findings.map(f=><div className="drift-finding" key={f.name}><span>{f.name}</span><strong>{f.value.toFixed(3)}</strong><small>Limit: {f.limit.toFixed(3)}</small><b className={f.status==="warning"?"finding-warning":"finding-normal"}>{f.status==="warning"?"Review":"Normal"}</b></div>)}</div><small className="drift-time">Scan completed: {scan.date}</small></div>}
    </section>
    <section className="panel drift-history-panel"><div className="panel-heading"><div><div className="eyebrow">SESSION LOG</div><h2>Recent scans</h2></div><button className="alerts-refresh" onClick={()=>setHistory([])} title="Clear session history"><RefreshCw size={15}/></button></div>{history.length?history.map(h=><div className="drift-history-row" key={h.id}><span>{h.date}</span><strong>{h.alerts} warning(s)</strong><span>{h.findings.length} signals checked</span></div>):<p className="alerts-description">No scans in this browser session yet. Run a scan to create a record.</p>}</section>
  </>;
}

function PerformancePage(){return <><PageHeading eyebrow="MODEL QUALITY TRACKING" title="Performance Signals" description="Review historical model performance and the trained degradation classifier's feature signals." icon={ChartNoAxesCombined}/><section className="performance-section"><PerformanceChart/></section><section className="importance-section"><FeatureImportance/></section></>;}
function RiskPage(){return <><PageHeading eyebrow="PREDICTIVE MODEL ANALYSIS" title="Risk Prediction" description="Submit monitoring signals to estimate the probability of model degradation." icon={Gauge}/><section className="risk-radar-section"><RiskRadar/></section></>;}

function AlertsPanel(){
  const [history,setHistory]=useState([]);const [loading,setLoading]=useState(true);const [error,setError]=useState("");
  async function loadAlerts(){try{setError("");const r=await fetch("http://127.0.0.1:8000/api/degradation/history");if(!r.ok)throw new Error("Unable to retrieve prediction history.");const d=await r.json();setHistory(d.history||[]);}catch(e){setError(e.message||"Could not connect to the backend.");}finally{setLoading(false);}}
  useEffect(()=>{loadAlerts();},[]);
  const bad=history.filter(x=>x.prediction===1).length,good=history.filter(x=>x.prediction===0).length;
  return <section className="panel alerts-panel"><div className="panel-heading"><div><div className="eyebrow">INTELLIGENT NOTIFICATIONS</div><h2>Alert Center</h2></div><button className="alerts-refresh" onClick={()=>{setLoading(true);loadAlerts();}} disabled={loading} title="Refresh alerts"><RefreshCw size={16} className={loading?"alerts-spinning":""}/></button></div><p className="alerts-description">Recent predictions saved by the degradation model.</p><div className="alert-summary-grid"><div className="alert-summary-card"><Activity size={18}/><span>RECENT PREDICTIONS</span><strong>{history.length}</strong></div><div className="alert-summary-card alert-summary-danger"><AlertTriangle size={18}/><span>DEGRADATION ALERTS</span><strong>{bad}</strong></div><div className="alert-summary-card alert-summary-safe"><CheckCircle2 size={18}/><span>NORMAL PREDICTIONS</span><strong>{good}</strong></div></div><div className="alerts-list-heading"><div><BellRing size={16}/><strong>Recent Prediction Alerts</strong></div><span>LAST 5 RECORDS</span></div>{loading?<div className="alerts-message">Loading prediction alerts...</div>:error?<div className="alerts-message alerts-error"><AlertTriangle size={17}/>{error}</div>:!history.length?<div className="alerts-message">No prediction records available. Run a prediction first.</div>:<div className="alerts-list">{history.map(x=>{const bad=x.prediction===1;return <div className={`alert-record ${bad?"alert-record-danger":"alert-record-safe"}`} key={x.id}><div className="alert-record-icon">{bad?<AlertTriangle size={19}/>:<CheckCircle2 size={19}/>}</div><div className="alert-record-details"><strong>{bad?"Degradation Predicted":"No Degradation Predicted"}</strong><span>{x.status}</span><small><Clock3 size={12}/>{x.created_at}</small></div><div className="alert-record-probability"><strong>{(x.degradation_probability*100).toFixed(2)}%</strong><span>PROBABILITY</span></div></div>;})}</div>}<div className="alerts-footer"><Activity size={14}/><span>These are saved model predictions, not independent production monitoring events.</span></div></section>;
}
function AlertsPage(){return <><PageHeading eyebrow="INTELLIGENT NOTIFICATIONS" title="Alert Center" description="Review recent degradation predictions saved by the backend." icon={BellRing}/><section className="alerts-section"><AlertsPanel/></section></>;}

function ModelInsightsPage(){
  return <><PageHeading eyebrow="MODEL LAB / INSIGHTS" title="Model Insights" description="Understand the selected degradation classifier using its held-out test evaluation." icon={Layers3}/><section className="metrics-grid">{[{label:"TEST F1",value:"0.8780",detail:"Held-out test split"},{label:"PR-AUC",value:"0.9560",detail:"Held-out test split"},{label:"ROC-AUC",value:"0.9481",detail:"Held-out test split"},{label:"ACCURACY",value:"88.89%",detail:"1260 test observations"}].map(x=><div className="metric-card" key={x.label}><div className="metric-top"><span>{x.label}</span><Gauge size={18}/></div><strong className="metric-value">{x.value}</strong><small>{x.detail}</small></div>)}</section><div className="panel lab-info-panel"><h2>Selected model: RandomForestClassifier</h2><p>The classifier was trained and evaluated on controlled simulated monitoring scenarios. Its test metrics describe performance on the held-out synthetic scenario split, not guaranteed real-world performance.</p><div className="lab-note"><Database size={17}/> Model artifact: <code>models/degradation_prediction_rf.joblib</code></div><div className="lab-note"><ShieldCheck size={17}/> Test confusion matrix: 616 true negatives, 39 false positives, 101 false negatives, 504 true positives.</div></div></>;
}
function ExperimentsPage(){
  const rows=[{name:"Random Forest",f1:"0.8834",pr:"0.9524",roc:"0.9447",role:"Selected candidate"},{name:"Logistic Regression",f1:"0.8774",pr:"0.9393",roc:"0.9189",role:"Baseline"}];
  return <><PageHeading eyebrow="MODEL LAB / EXPERIMENTS" title="Experiments" description="Compare the documented validation results for the degradation classifier candidates." icon={GitBranch}/><div className="panel lab-info-panel"><h2>Candidate comparison · Validation split</h2><div className="lab-table-wrap"><table className="lab-table"><thead><tr><th>Model</th><th>F1</th><th>PR-AUC</th><th>ROC-AUC</th><th>Role</th></tr></thead><tbody>{rows.map(r=><tr key={r.name}><td>{r.name}</td><td>{r.f1}</td><td>{r.pr}</td><td>{r.roc}</td><td>{r.role}</td></tr>)}</tbody></table></div><p>Validation results are from the controlled synthetic scenario dataset. The selected Random Forest's separate held-out test F1 is 0.8780.</p></div></>;
}
function FeatureExplorerPage(){
  const [query,setQuery]=useState("");
  const shown=featureData.filter(([name])=>name.includes(query.toLowerCase()));
  return <><PageHeading eyebrow="MODEL LAB / FEATURE EXPLORER" title="Feature Explorer" description="Search the ten input signals and inspect their global Random Forest importance." icon={Boxes}/><div className="panel lab-info-panel"><div className="feature-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search monitoring feature..."/></div><div className="feature-explorer-list">{shown.map(([name,value],i)=><div className="feature-explorer-row" key={name}><span>{name}</span><div className="feature-bar-track"><div className="feature-bar-fill" style={{width:`${value/0.3266*100}%`}}/></div><strong>{value.toFixed(4)}</strong></div>)}</div><p>Importance is a global model-level association, not a causal explanation for an individual prediction.</p></div></>;
}
function ConfigurationPage(){
  const [psi,setPsi]=useState("0.20");const [missing,setMissing]=useState("0.05");const [saved,setSaved]=useState(false);
  return <><PageHeading eyebrow="MODEL LAB / CONFIGURATION" title="Configuration" description="Set local review thresholds used by the Drift Scanner page." icon={Settings2}/><div className="panel lab-info-panel"><h2><SlidersHorizontal size={18}/> Monitoring thresholds</h2><div className="config-grid"><label className="risk-field">PSI warning threshold<select value={psi} onChange={e=>{setPsi(e.target.value);setSaved(false);}}><option value="0.10">0.10 · Sensitive</option><option value="0.20">0.20 · Standard</option><option value="0.25">0.25 · Relaxed</option></select></label><label className="risk-field">Missing-value warning rate<select value={missing} onChange={e=>{setMissing(e.target.value);setSaved(false);}}><option value="0.02">2%</option><option value="0.05">5%</option><option value="0.10">10%</option></select></label></div><button className="risk-predict-button" onClick={()=>setSaved(true)}>Save local settings</button>{saved&&<p className="config-saved"><CheckCircle2 size={16}/> Settings saved for this page session. These settings are not persisted to the backend.</p>}<p>These are local UI thresholds. They do not change the trained model or backend prediction behavior.</p></div></>;
}

const pageNames={"/":"OVERVIEW","/drift-scanner":"DRIFT SCANNER","/performance":"PERFORMANCE SIGNALS","/risk-prediction":"RISK PREDICTION","/alerts":"ALERT CENTER","/model-insights":"MODEL INSIGHTS","/experiments":"EXPERIMENTS","/feature-explorer":"FEATURE EXPLORER","/configuration":"CONFIGURATION"};

function AppLayout(){
  const location=useLocation();const navigate=useNavigate();const [bright,setBright]=useState(()=>localStorage.getItem("nw-theme")==="bright");
  useEffect(()=>{document.documentElement.dataset.theme=bright?"bright":"dark";localStorage.setItem("nw-theme",bright?"bright":"dark");},[bright]);
  const currentPage=pageNames[location.pathname]||"OVERVIEW";
  const goHome=()=>navigate("/");
  return <div className={`app-shell ${bright?"theme-bright":"theme-dark"}`}>
    <aside className="sidebar">
      <button type="button" className="brand brand-link brand-button" onClick={goHome} aria-label="VK home"><div className="brand-icon vk-brand">VK</div><div><h2>NEURAL<span>WATCH</span></h2><small>MODEL OBSERVATORY</small></div></button>
      <div className="nav-label">INTELLIGENCE</div>
      <nav className="sidebar-nav">
        <NavLink end to="/" className={({isActive})=>`nav-item ${isActive?"active":""}`}><Command size={18}/> Observatory</NavLink>
        <NavLink to="/drift-scanner" className={({isActive})=>`nav-item ${isActive?"active":""}`}><Radar size={18}/> Drift scanner</NavLink>
        <NavLink to="/performance" className={({isActive})=>`nav-item ${isActive?"active":""}`}><Activity size={18}/> Performance signals</NavLink>
        <NavLink to="/risk-prediction" className={({isActive})=>`nav-item ${isActive?"active":""}`}><Gauge size={18}/> Risk prediction</NavLink>
        <NavLink to="/alerts" className={({isActive})=>`nav-item ${isActive?"active":""}`}><CircleAlert size={18}/> Alert center</NavLink>
      </nav>
      <div className="nav-label second-label">MODEL LAB</div>
      <nav className="sidebar-nav">
        <NavLink to="/model-insights" className={({isActive})=>`nav-item ${isActive?"active":""}`}><Layers3 size={18}/> Model insights</NavLink>
        <NavLink to="/experiments" className={({isActive})=>`nav-item ${isActive?"active":""}`}><GitBranch size={18}/> Experiments</NavLink>
        <NavLink to="/feature-explorer" className={({isActive})=>`nav-item ${isActive?"active":""}`}><Boxes size={18}/> Feature explorer</NavLink>
        <NavLink to="/configuration" className={({isActive})=>`nav-item ${isActive?"active":""}`}><Settings2 size={18}/> Configuration</NavLink>
      </nav>
      <div className="sidebar-bottom"><div className="system-status"><span className="status-dot"/><div><strong>OBSERVATORY READY</strong><small>Local model workspace</small></div></div><div className="version">NEURAL WATCH · V1.1</div></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div className="breadcrumb">WORKSPACE <span>/</span> <b>{currentPage}</b></div><div className="topbar-right"><button type="button" className="theme-toggle" onClick={()=>setBright(v=>!v)} title={bright?"Switch to dark mode":"Switch to bright mode"} aria-label={bright?"Switch to dark mode":"Switch to bright mode"}>{bright?<Moon size={17}/>:<Sun size={17}/>}<span>{bright?"BRIGHT":"DARK"} MODE</span></button><button type="button" className="avatar vk-avatar" onClick={goHome} title="Go to Observatory">VK</button></div></header>
      <div className="route-page"><Routes>
        <Route path="/" element={<OverviewPage/>}/><Route path="/drift-scanner" element={<DriftScannerPage/>}/><Route path="/performance" element={<PerformancePage/>}/><Route path="/risk-prediction" element={<RiskPage/>}/><Route path="/alerts" element={<AlertsPage/>}/><Route path="/model-insights" element={<ModelInsightsPage/>}/><Route path="/experiments" element={<ExperimentsPage/>}/><Route path="/feature-explorer" element={<FeatureExplorerPage/>}/><Route path="/configuration" element={<ConfigurationPage/>}/><Route path="*" element={<Navigate to="/" replace/>}/>
      </Routes></div>
      <footer className="footer"><span>NEURAL WATCH <span className="footer-separator">/</span> AI MODEL OBSERVATORY</span><span>Historical evaluation + controlled monitoring scenarios · Not live production telemetry</span></footer>
    </main>
  </div>;
}
export default function App(){return <BrowserRouter><AppLayout/></BrowserRouter>;}
