"use client";

import { useMemo, useRef, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { QrCode, Link2, Wifi, Contact, Mail, Phone, MessageSquare, Download, Sparkles, SlidersHorizontal, ScanLine, ShieldCheck } from "lucide-react";

type QRType = "url" | "wifi" | "contact" | "email" | "phone" | "text";
const types: { id: QRType; label: string; icon: typeof Link2 }[] = [
  { id: "url", label: "Website", icon: Link2 },
  { id: "wifi", label: "Wi-Fi", icon: Wifi },
  { id: "contact", label: "Contact", icon: Contact },
  { id: "email", label: "Email", icon: Mail },
  { id: "phone", label: "Phone", icon: Phone },
  { id: "text", label: "Text", icon: MessageSquare },
];
const presets = ["#111827", "#536FFF", "#0F766E", "#B45309", "#BE185D", "#FFFFFF"];

export default function Home() {
  const [type, setType] = useState<QRType>("url");
  const [url, setUrl] = useState("https://eizoralabs.com");
  const [ssid, setSsid] = useState("Your Wi-Fi");
  const [password, setPassword] = useState("");
  const [security, setSecurity] = useState("WPA");
  const [hidden, setHidden] = useState(false);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [phone, setPhone] = useState("");
  const [text, setText] = useState("Hello there!");
  const [foreground, setForeground] = useState("#111827");
  const [background, setBackground] = useState("#FFFFFF");
  const [size, setSize] = useState("256");
  const [level, setLevel] = useState<"L" | "M" | "Q" | "H">("H");
  const [includeMargin, setIncludeMargin] = useState(true);
  const [caption, setCaption] = useState("SCAN ME");
  const [showCaption, setShowCaption] = useState(false);
  const [logo, setLogo] = useState<string>("");
  const [logoSize, setLogoSize] = useState(44);
  const [logoError, setLogoError] = useState("");
  const svgRef = useRef<HTMLDivElement>(null);

  const value = useMemo(() => {
    switch (type) {
      case "url": return url.trim() || "https://example.com";
      case "wifi": return `WIFI:T:${security};S:${ssid};P:${password};H:${hidden ? "true" : "false"};;`;
      case "contact": return `BEGIN:VCARD\nVERSION:3.0\nFN:${name}\nORG:${organization}\nTEL:${contactPhone}\nEMAIL:${contactEmail}\nEND:VCARD`;
      case "email": return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
      case "phone": return `tel:${phone.replace(/\s/g, "")}`;
      case "text": return text || "Your message";
    }
  }, [type, url, security, ssid, password, hidden, name, organization, contactPhone, contactEmail, email, subject, message, phone, text]);

  const handleLogoUpload = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) { setLogoError("Please choose an image file."); return; }
    if (file.size > 2 * 1024 * 1024) { setLogoError("Please use an image smaller than 2 MB."); return; }
    const reader = new FileReader();
    reader.onload = () => { setLogo(String(reader.result || "")); setLogoError(""); };
    reader.onerror = () => setLogoError("Could not read that image. Try another file.");
    reader.readAsDataURL(file);
  };

  const downloadSvg = () => {
    const svg = svgRef.current?.querySelector("svg");
    if (!svg) return;
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", size);
    clone.setAttribute("height", size);
    const source = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "eizora-qr-code.svg";
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const downloadPng = () => {
    const svg = svgRef.current?.querySelector("svg");
    if (!svg) return;
    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const source = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
    const objectUrl = URL.createObjectURL(blob);
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      const scale = 3;
      canvas.width = Number(size) * scale;
      canvas.height = Number(size) * scale;
      const context = canvas.getContext("2d");
      if (!context) return;
      context.fillStyle = background;
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(objectUrl);
      const link = document.createElement("a");
      link.download = "eizora-qr-code.png";
      link.href = canvas.toDataURL("image/png");
      link.click();
    };
    image.src = objectUrl;
  };

  const renderFields = () => {
    if (type === "url") return <div className="field"><label className="field-label">WEBSITE URL</label><input className="control" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://yourwebsite.com" /><div className="hint">Use the full URL, including https://</div></div>;
    if (type === "wifi") return <><div className="field"><label className="field-label">NETWORK NAME (SSID)</label><input className="control" value={ssid} onChange={e => setSsid(e.target.value)} placeholder="Your Wi-Fi network" /></div><div className="two-col"><div className="field"><label className="field-label">PASSWORD</label><input className="control" value={password} onChange={e => setPassword(e.target.value)} placeholder="Network password" /></div><div className="field"><label className="field-label">SECURITY</label><select className="control" value={security} onChange={e => setSecurity(e.target.value)}><option>WPA</option><option>WEP</option><option>nopass</option></select></div></div><div className="toggle-row"><span>Hidden network</span><button className={`switch ${hidden ? "on" : ""}`} onClick={() => setHidden(!hidden)} aria-label="Toggle hidden network" /></div></>;
    if (type === "contact") return <><div className="two-col"><div className="field"><label className="field-label">FULL NAME</label><input className="control" value={name} onChange={e => setName(e.target.value)} placeholder="Jane Smith" /></div><div className="field"><label className="field-label">COMPANY</label><input className="control" value={organization} onChange={e => setOrganization(e.target.value)} placeholder="Company name" /></div></div><div className="two-col"><div className="field"><label className="field-label">PHONE</label><input className="control" value={contactPhone} onChange={e => setContactPhone(e.target.value)} placeholder="+92..." /></div><div className="field"><label className="field-label">EMAIL</label><input className="control" value={contactEmail} onChange={e => setContactEmail(e.target.value)} placeholder="you@example.com" /></div></div></>;
    if (type === "email") return <><div className="field"><label className="field-label">RECIPIENT EMAIL</label><input className="control" value={email} onChange={e => setEmail(e.target.value)} placeholder="hello@example.com" /></div><div className="field"><label className="field-label">SUBJECT</label><input className="control" value={subject} onChange={e => setSubject(e.target.value)} placeholder="Let's talk" /></div><div className="field"><label className="field-label">MESSAGE</label><textarea className="control" value={message} onChange={e => setMessage(e.target.value)} placeholder="Write a message..." /></div></>;
    if (type === "phone") return <div className="field"><label className="field-label">PHONE NUMBER</label><input className="control" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+92 300 1234567" /></div>;
    return <div className="field"><label className="field-label">YOUR TEXT</label><textarea className="control" value={text} onChange={e => setText(e.target.value)} placeholder="Type anything..." /></div>;
  };

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand"><div className="brand-mark"><QrCode size={19} /></div><div>EIZORA<small>QR STUDIO</small></div></div>
        <div className="top-actions"><span className="status-dot" /><span className="status-text">Free workspace · No account needed</span><span style={{color:"#46536a"}}> / </span><span style={{fontWeight:700,color:"#aab8ff"}}>BETA</span></div>
      </header>
      <section className="hero">
        <div className="eyebrow">EIZORA LABS · CREATIVE TOOLS</div>
        <h1>Make every scan <span style={{color:"#8298ff"}}>count.</span></h1>
        <p>Build a QR code that looks as good as the experience behind it.</p>
      </section>
      <section className="workspace">
        <div className="panel">
          <div className="panel-head"><div><div className="panel-title">Create your QR code</div><div className="panel-sub">Start with what you want to share.</div></div><SlidersHorizontal size={17} color="#8493ad" /></div>
          <div className="panel-body">
            <label className="field-label">CONTENT TYPE</label>
            <div className="type-grid">{types.map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => setType(item.id)} className={`type-button ${type === item.id ? "active" : ""}`}><Icon size={17} /><span>{item.label}</span></button>; })}</div>
            {renderFields()}
            <div className="divider" />
            <div className="section-label"><strong>01 / Appearance</strong><span>Make it yours</span></div>
            <div className="two-col">
              <div className="field"><label className="field-label">QR COLOR</label><div className="color-row"><input className="color-input" type="color" value={foreground} onChange={e => setForeground(e.target.value)} /><input className="control color-value" value={foreground} onChange={e => setForeground(e.target.value)} /></div><div className="swatches">{presets.slice(0,5).map(c => <button key={c} className="swatch" style={{background:c}} onClick={() => setForeground(c)} aria-label={`Set QR color ${c}`} />)}</div></div>
              <div className="field"><label className="field-label">BACKGROUND</label><div className="color-row"><input className="color-input" type="color" value={background} onChange={e => setBackground(e.target.value)} /><input className="control color-value" value={background} onChange={e => setBackground(e.target.value)} /></div><div className="swatches">{["#FFFFFF","#F1F5F9","#FEF3C7","#E0E7FF","#111827"].map(c => <button key={c} className="swatch" style={{background:c}} onClick={() => setBackground(c)} aria-label={`Set background ${c}`} />)}</div></div>
            </div>
            <div className="two-col">
              <div className="field"><label className="field-label">EXPORT SIZE</label><select className="control" value={size} onChange={e => setSize(e.target.value)}><option value="256">256 × 256 px</option><option value="512">512 × 512 px</option><option value="1024">1024 × 1024 px</option><option value="2048">2048 × 2048 px</option></select></div>
              <div className="field"><label className="field-label">ERROR CORRECTION</label><select className="control" value={level} onChange={e => setLevel(e.target.value as "L"|"M"|"Q"|"H")}><option value="L">Low</option><option value="M">Medium</option><option value="Q">Quartile</option><option value="H">High (recommended)</option></select></div>
            </div>
            <div className="toggle-row"><span>Quiet zone / QR margin</span><button className={`switch ${includeMargin ? "on" : ""}`} onClick={() => setIncludeMargin(!includeMargin)} aria-label="Toggle QR margin" /></div>
            <div className="divider" />
            <div className="section-label"><strong>02 / Finishing touch</strong><span>Optional label</span></div>
            <div className="toggle-row" style={{marginTop:0,marginBottom:13}}><span>Show a caption beneath the QR</span><button className={`switch ${showCaption ? "on" : ""}`} onClick={() => setShowCaption(!showCaption)} aria-label="Toggle caption" /></div>
            {showCaption && <input className="control" value={caption} onChange={e => setCaption(e.target.value)} placeholder="SCAN ME" />}
            <div className="divider" />
            <div className="section-label"><strong>03 / Brand identity</strong><span>Put your mark on it</span></div>
            <div className="logo-upload-row">
              <label className="logo-upload" htmlFor="qr-logo"><Sparkles size={15} /> {logo ? "Replace logo" : "Upload your logo"}</label>
              <input id="qr-logo" className="visually-hidden" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={e => handleLogoUpload(e.target.files?.[0])} />
              {logo && <button className="remove-logo" type="button" onClick={() => { setLogo(""); const el = document.getElementById("qr-logo") as HTMLInputElement | null; if (el) el.value = ""; }}>Remove</button>}
            </div>
            <div className="hint">PNG, JPG, WebP or SVG · Maximum 2 MB. A transparent PNG works best.</div>
            {logoError && <div className="logo-error">{logoError}</div>}
            {logo && <div className="logo-size-control"><div className="toggle-row"><span>Logo size</span><strong>{logoSize}px</strong></div><input aria-label="Logo size" className="range-control" type="range" min="24" max="72" step="2" value={logoSize} onChange={e => setLogoSize(Number(e.target.value))} /></div>}
          </div>
        </div>
        <aside className="panel preview-panel">
          <div className="panel-head"><div><div className="panel-title">Live preview</div><div className="panel-sub">Your design, updated in real time.</div></div><span style={{fontSize:10,color:"#72d9a8",display:"flex",alignItems:"center",gap:6}}><span className="status-dot" /> LIVE</span></div>
          <div className="preview-stage">
            <div className="qr-card">
              <div className="qr-wrap" ref={svgRef}>
                <QRCodeSVG value={value} size={Number(size)} bgColor={background} fgColor={foreground} level={level} includeMargin={includeMargin} imageSettings={logo ? { src: logo, width: logoSize, height: logoSize, excavate: true } : undefined} style={{width:"100%",height:"auto"}} />
              </div>
              {showCaption && <div className="qr-caption">{caption || "SCAN ME"}</div>}
              <div className="qr-subcaption">POWERED BY EIZORA QR STUDIO</div>
            </div>
          </div>
          <div className="preview-meta"><span><ScanLine size={13} style={{display:"inline",verticalAlign:"middle",marginRight:6}} /> Scan-ready preview</span><span>{size} × {size} px</span></div>
          <div className="downloads"><button className="action-button primary" onClick={downloadPng}><Download size={14} /> Download PNG</button><button className="action-button" onClick={downloadSvg}><Download size={14} /> Export SVG</button></div>
          <div className="note"><ShieldCheck size={12} style={{display:"inline",verticalAlign:"middle",marginRight:5}} /> Your QR content stays in this browser. No account or upload required.</div>
        </aside>
      </section>
      <footer style={{textAlign:"center",padding:"0 20px 30px",color:"#4f5b70",fontSize:10,letterSpacing:".4px"}}><Sparkles size={12} style={{display:"inline",verticalAlign:"middle",marginRight:6}} /> WE BUILD. WE IMPROVE. WE GROW. <span style={{margin:"0 8px",color:"#30394a"}}>·</span> EIZORA LABS</footer>
    </main>
  );
}