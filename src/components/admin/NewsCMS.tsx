import { useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, Eye, EyeOff } from 'lucide-react';
import Modal from '@/components/Modal';
import { supabase } from '@/lib/supabase';
import type { NewsArticle } from '@/lib/types';
import { NEWS_CATEGORIES } from '@/lib/constants';
import { formatDate } from '@/lib/format';
import { logAudit } from '@/lib/audit';

interface Props {
  articles: NewsArticle[];
  actorLabel: string;
  onChanged: () => void;
}

interface FormState {
  title: string;
  excerpt: string;
  content: string;
  category: string;
  image_url: string;
  published: boolean;
}

const EMPTY: FormState = {
  title: '',
  excerpt: '',
  content: '',
  category: 'Community',
  image_url: '',
  published: true,
};

export default function NewsCMS({ articles, actorLabel, onChanged }: Props) {
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<NewsArticle | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [error, setError] = useState('');

  function openCreate() {
    setEditing(null);
    setForm(EMPTY);
    setError('');
    setShowForm(true);
  }

  function openEdit(article: NewsArticle) {
    setEditing(article);
    setForm({
      title: article.title,
      excerpt: article.excerpt,
      content: article.content,
      category: article.category,
      image_url: article.image_url || '',
      published: article.published,
    });
    setError('');
    setShowForm(true);
  }

  async function save() {
    if (!form.title.trim() || !form.excerpt.trim() || !form.content.trim()) {
      setError('Title, excerpt and content are required.');
      return;
    }
    setSaving(true);
    const payload = {
      title: form.title.trim(),
      excerpt: form.excerpt.trim(),
      content: form.content.trim(),
      category: form.category,
      image_url: form.image_url.trim() || null,
      published: form.published,
    };
    const { error: dbError } = editing
      ? await supabase.from('news').update(payload).eq('id', editing.id)
      : await supabase.from('news').insert(payload);
    setSaving(false);
    if (dbError) {
      setError(dbError.message);
      return;
    }
    await logAudit(
      editing ? 'update_news' : 'create_news',
      'news',
      payload.title,
      actorLabel
    );
    setShowForm(false);
    onChanged();
  }

  async function togglePublished(article: NewsArticle) {
    const { error: dbError } = await supabase
      .from('news')
      .update({ published: !article.published })
      .eq('id', article.id);
    if (dbError) return;
    await logAudit(
      article.published ? 'unpublish_news' : 'publish_news',
      'news',
      article.title,
      actorLabel
    );
    onChanged();
  }

  async function remove(article: NewsArticle) {
    if (!window.confirm(`Delete "${article.title}"? This cannot be undone.`)) return;
    setDeleting(article.id);
    const { error: dbError } = await supabase.from('news').delete().eq('id', article.id);
    setDeleting(null);
    if (dbError) return;
    await logAudit('delete_news', 'news', article.title, actorLabel);
    onChanged();
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">News Articles</h1>
        <button onClick={openCreate} className="btn-primary text-sm">
          <Plus className="w-4 h-4" /> New Article
        </button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {articles.map((article) => (
          <div key={article.id} className="card p-5 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <span className="badge bg-primary-50 text-primary-700">{article.category}</span>
              <span
                className={`badge ${
                  article.published ? 'bg-success-100 text-success-700' : 'bg-slate-100 text-slate-500'
                }`}
              >
                {article.published ? 'Published' : 'Draft'}
              </span>
            </div>
            <h3 className="font-semibold text-slate-900 mb-1">{article.title}</h3>
            <p className="text-xs text-slate-400">{formatDate(article.created_at)}</p>
            <p className="text-sm text-slate-500 mt-2 line-clamp-2 flex-1">{article.excerpt}</p>
            <div className="flex items-center gap-1.5 mt-4 pt-4 border-t border-slate-100">
              <button
                onClick={() => togglePublished(article)}
                className="btn-ghost text-xs px-2.5 py-1.5"
                title={article.published ? 'Unpublish' : 'Publish'}
              >
                {article.published ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {article.published ? 'Unpublish' : 'Publish'}
              </button>
              <button onClick={() => openEdit(article)} className="btn-ghost text-xs px-2.5 py-1.5">
                <Pencil className="w-3.5 h-3.5" /> Edit
              </button>
              <button
                onClick={() => remove(article)}
                disabled={deleting === article.id}
                className="btn-ghost text-xs px-2.5 py-1.5 text-error-600 hover:bg-error-50"
              >
                {deleting === article.id ? (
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
        <Modal title={editing ? 'Edit Article' : 'New Article'} onClose={() => setShowForm(false)}>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="input"
                placeholder="Article headline"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="select"
                >
                  {NEWS_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Image URL</label>
                <input
                  type="url"
                  value={form.image_url}
                  onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                  className="input"
                  placeholder="https://..."
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Excerpt *</label>
              <textarea
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                className="input min-h-[70px] resize-y"
                placeholder="Short summary shown on cards"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Content *</label>
              <textarea
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="input min-h-[140px] resize-y"
                placeholder="Full article text"
              />
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
                className="w-5 h-5 rounded border-slate-300 text-primary-600 focus:ring-primary-600"
              />
              <span className="text-sm font-medium text-slate-700">Publish immediately</span>
            </label>
            {error && <p className="text-sm text-error-600">{error}</p>}
            <div className="flex justify-end gap-3 pt-2">
              <button onClick={() => setShowForm(false)} className="btn-outline">Cancel</button>
              <button onClick={save} disabled={saving} className="btn-primary">
                {saving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : editing ? 'Save Changes' : 'Create Article'}
              </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
