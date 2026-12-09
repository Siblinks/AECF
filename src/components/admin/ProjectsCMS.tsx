import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, MessageSquarePlus } from 'lucide-react';
import Modal from '@/components/Modal';
import { supabase } from '@/lib/supabase';
import type { Project, ProjectUpdate, Ward } from '@/lib/types';
import { PILLARS, getStatusInfo, PROJECT_STATUSES } from '@/lib/constants';
import StatusBadge from '@/components/StatusBadge';
import { formatDate } from '@/lib/format';
import { logAudit } from '@/lib/audit';

interface Props {
  projects: Project[];
  wards: Ward[];
  actorLabel: string;
  onChanged: () => void;
}

interface FormState {
  title: string;
  description: string;
  location: string;
  ward_id: string;
  sector: string;
  status: string;
  progress: number;
  start_date: string;
  target_date: string;
}

const EMPTY: FormState = {
  title: '',
  description: '',
  location: '',
  ward_id: '',
  sector: 'Agriculture',
  status: 'proposed',
  progress: 0,
  start_date: '',
  target_date: '',
};

export default function ProjectsCMS({ projects, wards, actorLabel, onChanged }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [error, setError] = useState('');

  const [updatesFor, setUpdatesFor] = useState<Project | null>(null);
  const [updates, setUpdates] = useState<ProjectUpdate[]>([]);
  const [updatesLoading, setUpdatesLoading] = useState(false);
  const [newUpdate, setNewUpdate] = useState('');
  const [postingUpdate, setPostingUpdate] = useState(false);

  useEffect(() => {
    async function load() {
      if (!updatesFor) return;
      setUpdatesLoading(true);
      const { data } = await supabase
        .from('project_updates')
        .select('*')
        .eq('project_id', updatesFor.id)
        .order('created_at', { ascending: false });
      setUpdates(data || []);
      setUpdatesLoading(false);
    }
    load();
  }, [updatesFor]);

  function openCreate() {
    setEditing(null);
    setForm(EMPTY);
    setError('');
    setShowForm(true);
  }

  function openEdit(p: Project) {
    setEditing(p);
    setForm({
      title: p.title,
      description: p.description,
      location: p.location || '',
      ward_id: p.ward_id || '',
      sector: p.sector,
      status: p.status,
      progress: p.progress,
      start_date: p.start_date || '',
      target_date: p.target_date || '',
    });
    setError('');
    setShowForm(true);
  }

  async function save() {
    if (!form.title.trim() || !form.description.trim()) {
      setError('Title and description are required.');
      return;
    }
    setSaving(true);
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      location: form.location.trim() || null,
      ward_id: form.ward_id || null,
      sector: form.sector,
      status: form.status,
      progress: Math.max(0, Math.min(100, Number(form.progress) || 0)),
      start_date: form.start_date || null,
      target_date: form.target_date || null,
    };
    const { error: dbError } = editing
      ? await supabase.from('projects').update(payload).eq('id', editing.id)
      : await supabase.from('projects').insert(payload);
    setSaving(false);
    if (dbError) {
      setError(dbError.message);
      return;
    }
    await logAudit(
      editing ? 'update_project' : 'create_project',
      'project',
      payload.title,
      actorLabel
    );
    setShowForm(false);
    onChanged();
  }

  async function remove(p: Project) {
    if (!window.confirm(`Delete "${p.title}"? This cannot be undone.`)) return;
    setDeleting(p.id);
    const { error: dbError } = await supabase.from('projects').delete().eq('id', p.id);
    setDeleting(null);
    if (dbError) return;
    await logAudit('delete_project', 'project', p.title, actorLabel);
    onChanged();
  }

  async function postUpdate() {
    if (!updatesFor || !newUpdate.trim()) return;
    setPostingUpdate(true);
    const { error: dbError } = await supabase.from('project_updates').insert({
      project_id: updatesFor.id,
      update_text: newUpdate.trim(),
    });
    setPostingUpdate(false);
    if (dbError) return;
    await logAudit(
      'add_project_update',
      'project_update',
      updatesFor.title,
      actorLabel,
      newUpdate.trim().slice(0, 140)
    );
    setNewUpdate('');
    const { data } = await supabase
      .from('project_updates')
      .select('*')
      .eq('project_id', updatesFor.id)
      .order('created_at', { ascending: false });
    setUpdates(data || []);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Projects</h1>
        <button onClick={openCreate} className="btn-primary text-sm">
          <Plus className="w-4 h-4" /> New Project
        </button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {projects.map((p) => (
          <div key={p.id} className="card p-5 flex flex-col">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold text-slate-900">{p.title}</h3>
              <StatusBadge status={p.status} />
            </div>
            <p className="text-sm text-slate-500 mb-3 line-clamp-2 flex-1">{p.description}</p>
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>{p.location || '—'}</span>
              <span className="font-semibold text-primary-600">{p.progress}%</span>
            </div>
            <div className="flex items-center gap-1.5 pt-3 border-t border-slate-100">
              <button
                onClick={() => { setUpdatesFor(p); setNewUpdate(''); }}
                className="btn-ghost text-xs px-2.5 py-1.5"
              >
                <MessageSquarePlus className="w-3.5 h-3.5" /> Updates
              </button>
              <button onClick={() => openEdit(p)} className="btn-ghost text-xs px-2.5 py-1.5">
                <Pencil className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                onClick={() => remove(p)}
                disabled={deleting === p.id}
                className="btn-ghost text-xs px-2.5 py-1.5 text-error-600 hover:bg-error-50"
              >
                {deleting === p.id ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Trash2 className="w-3.5 h-3.5" />
                )}{' '}
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <Modal title={editing ? 'Edit Project' : 'New Project'} onClose={() => setShowForm(false)}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="input"
                placeholder="Project name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Description *</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="input min-h-[90px] resize-y"
                placeholder="What this project does for the community"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Sector</label>
                <select
                  value={form.sector}
                  onChange={(e) => setForm({ ...form, sector: e.target.value })}
                  className="select"
                >
                  {PILLARS.map((pillar) => (
                    <option key={pillar.key} value={pillar.key}>{pillar.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Status</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="select"
                >
                  {PROJECT_STATUSES.map((s) => (
                    <option key={s.key} value={s.key}>{s.label}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Location</label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="input"
                  placeholder="e.g. Agaie Central"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Ward</label>
                <select
                  value={form.ward_id}
                  onChange={(e) => setForm({ ...form, ward_id: e.target.value })}
                  className="select"
                >
                  <option value="">No specific ward</option>
                  {wards.map((w) => (
                    <option key={w.id} value={w.id}>{w.name}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Start Date</label>
                <input
                  type="date"
                  value={form.start_date}
                  onChange={(e) => setForm({ ...form, start_date: e.target.value })}
                  className="input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Target Date</label>
                <input
                  type="date"
                  value={form.target_date}
                  onChange={(e) => setForm({ ...form, target_date: e.target.value })}
                  className="input"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Progress: {form.progress}%
              </label>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={form.progress}
                onChange={(e) => setForm({ ...form, progress: Number(e.target.value) })}
                className="w-full accent-primary-600"
              />
            </div>
            {error && <p className="text-sm text-error-600">{error}</p>}
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setShowForm(false)} className="btn-outline">Cancel</button>
              <button onClick={save} disabled={saving} className="btn-primary">
                {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : editing ? 'Save Changes' : 'Create Project'}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {updatesFor && (
        <Modal title={`Updates — ${updatesFor.title}`} onClose={() => setUpdatesFor(null)}>
          <div className="space-y-4">
            <div className="flex gap-2">
              <input
                type="text"
                value={newUpdate}
                onChange={(e) => setNewUpdate(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && postUpdate()}
                className="input flex-1"
                placeholder="Add a progress update..."
              />
              <button onClick={postUpdate} disabled={postingUpdate || !newUpdate.trim()} className="btn-primary shrink-0">
                {postingUpdate ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Post'}
              </button>
            </div>
            {updatesLoading ? (
              <div className="flex justify-center py-6">
                <Loader2 className="w-5 h-5 animate-spin text-primary-600" />
              </div>
            ) : updates.length === 0 ? (
              <p className="text-sm text-slate-400 text-center py-6">No updates yet.</p>
            ) : (
              <div className="space-y-3">
                {updates.map((u) => (
                  <div key={u.id} className="bg-slate-50 rounded-xl p-3">
                    <p className="text-sm text-slate-700">{u.update_text}</p>
                    <p className="text-xs text-slate-400 mt-1">{formatDate(u.created_at)}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Modal>
      )}
    </div>
  );
}
