'use client';

import { useEffect, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase, STORAGE_BUCKET, type Project } from '@/lib/supabase';
import MfaGate from '@/components/MfaGate';

type Notice = { type: 'ok' | 'err'; text: string } | null;

const EMPTY = { title: '', category: '', description: '', technologies: '', contribution: '', link: '' };
const input = 'w-full rounded-lg border border-white/10 bg-black/40 px-3 py-2 text-sm outline-none focus:border-accent';
const button = 'rounded-lg bg-accent px-4 py-2 text-sm font-bold text-black hover:bg-accent2 disabled:opacity-50';
const ghost = 'rounded-lg border border-white/15 px-3 py-2 text-sm hover:border-accent disabled:opacity-40';

export default function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [checked, setChecked] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState(EMPTY);
  const [file, setFile] = useState<File | null>(null);
  const [notice, setNotice] = useState<Notice>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setChecked(true);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session?.user?.app_metadata?.role === 'admin') {
      loadProjects();
    }
  }, [session]);

  async function loadProjects() {
    const { data, error } = await supabase.from('projects').select('*').order('sort_order');
    if (error) return setNotice({ type: 'err', text: error.message });
    setProjects((data ?? []) as Project[]);
  }

  async function login(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setNotice({ type: 'err', text: error.message });
  }

  async function uploadImage(f: File, folder: string) {
    const path = `${folder}/${Date.now()}-${f.name.replace(/\s+/g, '-')}`;
    const { error } = await supabase.storage.from(STORAGE_BUCKET).upload(path, f);
    if (error) throw error;
    return supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl;
  }

  async function addProject(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setNotice(null);
    try {
      const image_url = file ? await uploadImage(file, 'projects') : null;
      const { error } = await supabase.from('projects').insert({
        title: form.title,
        category: form.category,
        description: form.description,
        technologies: form.technologies.split(',').map((t) => t.trim()).filter(Boolean),
        contribution: form.contribution,
        link: form.link || null,
        image_url,
        published: true,
        sort_order: projects.length + 1,
      });
      if (error) throw error;
      setForm(EMPTY);
      setFile(null);
      setNotice({ type: 'ok', text: 'Project saved and published.' });
      await loadProjects();
    } catch (err) {
      setNotice({ type: 'err', text: err instanceof Error ? err.message : 'Save failed.' });
    } finally {
      setBusy(false);
    }
  }

  async function togglePublish(p: Project) {
    const { error } = await supabase.from('projects').update({ published: !p.published }).eq('id', p.id);
    if (error) setNotice({ type: 'err', text: error.message });
    else loadProjects();
  }

  async function removeProject(p: Project) {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    const { error } = await supabase.from('projects').delete().eq('id', p.id);
    if (error) setNotice({ type: 'err', text: error.message });
    else {
      setNotice({ type: 'ok', text: 'Project deleted.' });
      loadProjects();
    }
  }

  async function moveProject(index: number, dir: -1 | 1) {
    const a = projects[index];
    const b = projects[index + dir];
    if (!a || !b) return;
    await supabase.from('projects').update({ sort_order: b.sort_order }).eq('id', a.id);
    await supabase.from('projects').update({ sort_order: a.sort_order }).eq('id', b.id);
    loadProjects();
  }

  async function uploadResume(f: File) {
    setBusy(true);
    const { error } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload('resume.pdf', f, { upsert: true, contentType: 'application/pdf' });
    setBusy(false);
    setNotice(error ? { type: 'err', text: error.message } : { type: 'ok', text: 'Resume uploaded. The public site now uses it.' });
  }

  if (!checked) return <p className="p-10 text-zinc-400">Loading...</p>;

  if (!session) {
    return (
      <div className="mx-auto mt-24 w-[min(100%-2rem,24rem)]">
        <form onSubmit={login} className="glass space-y-4 p-8">
          <h1 className="text-2xl font-black">Admin login</h1>
          <input className={input} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input className={input} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button className={`${button} w-full`} disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</button>
          {notice && <p className="text-sm text-red-400">{notice.text}</p>}
        </form>
      </div>
    );
  }

  // Role check: only accounts with the server-set "admin" role may see the dashboard.
  if (session.user.app_metadata?.role !== 'admin') {
    return (
      <div className="glass mx-auto mt-24 w-[min(100%-2rem,24rem)] space-y-4 p-8 text-center">
        <p>This account is not authorised to manage this site.</p>
        <button className={ghost} onClick={() => supabase.auth.signOut()}>Sign out</button>
      </div>
    );
  }

  return (
    <MfaGate>
    <div className="mx-auto w-[min(100%-2rem,72rem)] space-y-10 py-10">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-black">Admin dashboard</h1>
        <button className={ghost} onClick={() => supabase.auth.signOut()}>Sign out</button>
      </div>

      {notice && (
        <p className={`rounded-lg p-3 text-sm ${notice.type === 'ok' ? 'bg-green-500/15 text-green-300' : 'bg-red-500/15 text-red-300'}`}>
          {notice.text}
        </p>
      )}

      <section className="glass space-y-4 p-6">
        <h2 className="text-xl font-bold">Resume PDF</h2>
        <input type="file" accept="application/pdf" disabled={busy} onChange={(e) => e.target.files?.[0] && uploadResume(e.target.files[0])} className="text-sm" />
      </section>

      <section className="glass space-y-4 p-6">
        <h2 className="text-xl font-bold">Add project</h2>
        <form onSubmit={addProject} className="grid gap-4 md:grid-cols-2">
          <input className={input} placeholder="Project title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className={input} placeholder="Category (e.g. IoT, HVAC)" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <textarea className={`${input} md:col-span-2`} rows={3} placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input className={input} placeholder="Technologies, comma separated" value={form.technologies} onChange={(e) => setForm({ ...form, technologies: e.target.value })} />
          <input className={input} placeholder="Project link (optional)" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} />
          <input className={`${input} md:col-span-2`} placeholder="My contribution" value={form.contribution} onChange={(e) => setForm({ ...form, contribution: e.target.value })} />
          <div className="md:col-span-2 flex flex-wrap items-center gap-4">
            <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="text-sm" />
            {file && <img src={URL.createObjectURL(file)} alt="Preview" className="h-20 rounded-lg object-cover" />}
          </div>
          <button className={`${button} md:col-span-2`} disabled={busy}>{busy ? 'Saving...' : 'Save project'}</button>
        </form>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold">Projects ({projects.length})</h2>
        {projects.map((p, i) => (
          <article key={p.id} className="glass flex flex-col gap-4 p-5 md:flex-row md:items-center">
            {p.image_url && <img src={p.image_url} alt="" className="h-20 w-32 rounded-lg object-cover" />}
            <div className="flex-1">
              <h3 className="font-bold">{p.title}</h3>
              <p className="text-xs text-zinc-400">{p.category} &middot; {p.published ? 'Published' : 'Hidden'}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className={ghost} disabled={i === 0} onClick={() => moveProject(i, -1)}>Up</button>
              <button className={ghost} disabled={i === projects.length - 1} onClick={() => moveProject(i, 1)}>Down</button>
              <button className={ghost} onClick={() => togglePublish(p)}>{p.published ? 'Hide' : 'Publish'}</button>
              <button className="rounded-lg border border-red-500/40 px-3 py-2 text-sm text-red-300 hover:bg-red-500/10" onClick={() => removeProject(p)}>Delete</button>
            </div>
          </article>
        ))}
      </section>
    </div>
    </MfaGate>
  );
}
