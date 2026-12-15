import "./Widgets.css";

// Product UI pieces used as imagery. Every number in them is sample data, not a client result.
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function BarChart({ title = "Installs", values = [58, 44, 34, 50, 92, 40, 62] }) {
  return (
    <div className="ui">
      <p className="ui__label">{title}</p>
      <div className="bars">
        {values.map((v, i) => <span key={i}><i style={{ height: `${v}%` }} />{days[i]}</span>)}
      </div>
    </div>
  );
}

export function LineChart({ title = "Visit statistics", badge = "Live" }) {
  return (
    <div className="ui">
      <p className="ui__label">{title}<span className="ui__badge">{badge}</span></p>
      <svg className="line" viewBox="0 0 200 72" preserveAspectRatio="none">
        <path d="M0 62 L28 58 L52 40 L80 41 L106 22 L134 32 L164 18 L200 8" />
      </svg>
    </div>
  );
}

export function Calendar() {
  return (
    <div className="ui">
      <p className="ui__label">Schedule</p>
      <div className="cal">
        {Array.from({ length: 28 }, (_, i) => <span key={i} className={i === 9 ? "is-on" : undefined}>{i + 1}</span>)}
      </div>
    </div>
  );
}

export function SignUp() {
  return (
    <div className="ui ui--form">
      <p className="ui__title">Create your workspace</p>
      <div className="sys-input">name@company.com</div>
      <div className="sys-input">Workspace name</div>
      <span className="mini mini--primary">Continue</span>
    </div>
  );
}

export function Strategy() {
  return (
    <div className="orbit">
      <span className="orbit__a">Product</span><span className="orbit__b">Customer</span><span className="orbit__c">Story</span>
      <div className="orbit__ring"><span>Strategy</span></div>
    </div>
  );
}

const glyphs = [
  "M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3z",
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z",
  "M4 4h16v16H12v-8H4z",
  "M12 2l10 10-10 10L2 12zm0 6l-4 4 4 4 4-4z",
  "M4 20V4h5l11 16h-5L9 11v9z",
  "M3 3h8v8H3zm10 10h8v8h-8zM17 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM7 13l4 8H3z",
  "M2 12a10 10 0 0 1 20 0h-6a4 4 0 0 0-8 0z",
  "M10 2h4v8h8v4h-8v8h-4v-8H2v-4h8z",
];

export function Marks() {
  return (
    <div className="icons">
      {glyphs.map((d) => <span key={d}><svg viewBox="0 0 24 24"><path d={d} fillRule="evenodd" /></svg></span>)}
    </div>
  );
}

export function Browser() {
  return (
    <div className="browser">
      <div className="browser__bar"><i /><i /><i /></div>
      <p className="browser__h">Ship your product with a brand people remember</p>
      <div className="sys-row"><span className="mini mini--primary">Start free</span><span className="mini">See demo</span></div>
      <div className="browser__cards"><span /><span /><span /></div>
    </div>
  );
}

export function Code() {
  return (
    <pre className="code">
      <code>
        <b>export default</b> <b>function</b> Page() {"{"}{"\n"}
        {"  "}<b>return</b> ({"\n"}
        {"    "}&lt;<em>Hero</em> title=<s>&quot;Launch day&quot;</s>{"\n"}
        {"          "}cta=<s>&quot;Book a call&quot;</s> /&gt;{"\n"}
        {"  "});{"\n"}
        {"}"}
      </code>
    </pre>
  );
}
