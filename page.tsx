import Link from "next/link";
import { LockKeyhole, ShieldAlert } from "lucide-react";

export default function AdminPage() {
  return <main className="admin-shell">
    <div className="admin-card">
      <div className="admin-mark">MK<span>.</span></div>
      <div className="section-label">PRIVATE AREA</div>
      <h1>Admin dashboard</h1>
      <p className="admin-intro">This dashboard will manage portfolio projects, articles, skills and contact messages.</p>
      <div className="setup-notice"><ShieldAlert size={20}/><div><strong>Backend setup required</strong><span>Secure sign-in is not enabled yet. Connect the database and configure authentication before using this area.</span></div></div>
      <div className="admin-fields"><label>Email address<input type="email" placeholder="admin@example.com" disabled/></label><label>Password<input type="password" placeholder="••••••••••" disabled/></label><button disabled><LockKeyhole size={16}/> Authentication not configured</button></div>
      <Link href="/" className="back-link">← Back to portfolio</Link>
    </div>
  </main>;
}