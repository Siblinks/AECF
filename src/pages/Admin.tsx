import { useEffect, useState, useMemo } from 'react';
import {
  LayoutDashboard, Users, Newspaper, FolderKanban, BarChart3, FileText,
  Search, BadgeCheck, Flag, Check, X, Loader2, TrendingUp, MapPin, Award, Briefcase,
  Download, ScrollText, Activity, CalendarDays, Heart,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/lib/auth';
import type { AuditLog, IndigeneWithWard, NewsArticle, Project, Ward } from '@/lib/types';
import { PILLARS, getStatusInfo } from '@/lib/constants';
import StatusBadge from '@/components/StatusBadge';
import BarList from '@/components/admin/BarList';
import { formatDate, formatRelativeTime, getInitials } from '@/lib/format';
import NewsCMS from '@/components/admin/NewsCMS';
import ProjectsCMS from '@/components/admin/ProjectsCMS';
import { downloadCsv } from '@/lib/csv';
import { logAudit } from '@/lib/audit';

type Tab = 'overview' | 'users' | 'news' | 'projects' | 'analytics' | 'reports' | 'audit';

export default function Admin() {
  const { user } = useAuth();
  const [tab, setTab] = useState<Tab>('overview');
  const [indigenes, setIndigenes] = useState<IndigeneWithWard[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [wards, setWards] = useState<Ward[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [wardFilter, setWardFilter] = useState('all');
  const [qualFilter, setQualFilter] = useState('all');
  const [fieldFilter, setFieldFilter] = useState('all');
  const [genderFilter, setGenderFilter] = useState('all');
  const [ageFilter, setAgeFilter] = useState('all');
  const [maritalFilter, setMaritalFilter] = useState('all');
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
  async function fetchData() {
      const [indRes, newsRes, projRes, wardsRes, logsRes] = await Promise.all([
        supabase.from('indigenes').select('*, wards(*)').order('created_at', { ascending: false }),
        supabase.from('news').select('*').order('created_at', { ascending: false }),
        supabase.from('projects').select('*').order('created_at', { ascending: false }),
        supabase.from('wards').select('*').order('name'),
        supabase.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(200),
      ]);
      setIndigenes((indRes.data || []) as IndigeneWithWard[]);
      setNews(newsRes.data || []);
      setProjects(projRes.data || []);
      setWards(wardsRes.data || []);
      setAuditLogs(logsRes.data || []);
      setLoading(false);
    }
    fetchData();
  }, []);

  function refetch() {
    setLoading(true);
    fetchData();
  }

  function formatAuditAction(action: string): string {
    const words: Record<string, string> = {
      verify_user: 'verified', unverify_user: 'unverified',
      flag_user: 'flagged', unflag_user: 'unflagged',
      create_news: 'created a news article:', update_news: 'edited the news article:',
      publish_news: 'published the news article:', unpublish_news: 'unpublished the news article:',
      delete_news: 'deleted the news article:',
      create_project: 'created the project:', update_project: 'edited the project:',
      delete_project: 'deleted the project:', add_project_update: 'posted an update on the project:',
    };
    return words[action] || action.replace(/_/g, ' ');
  }

  async function updateIndigene(id: string, field: 'verified' | 'flagged', value: boolean) {
    setUpdating(id);
    await supabase.from('indigenes').update({ [field]: value }).eq('id', id);
    const target = indigenes.find((i) => i.id === id);
    if (target) {
      await logAudit(
        field === 'verified' ? (value ? 'verify_user' : 'unverify_user') : value ? 'flag_user' : 'unflag_user',
        'indigene',
        target.full_name,
        actorLabel
      );
    }
    setIndigenes((prev) => prev.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
    setUpdating(null);
  }

  const filteredIndigenes = indigenes.filter((i) => {
    const q = search.toLowerCase();
    const matchesSearch =
      !search ||
      i.full_name.toLowerCase().includes(q) ||
      (i.phone || '').includes(search) ||
      (i.profession_title || '').toLowerCase().includes(q);
    const matchesWard = wardFilter === 'all' || i.ward_id === wardFilter;
    const matchesQual = qualFilter === 'all' || i.qualification === qualFilter;
    const matchesField = fieldFilter === 'all' || i.field_of_study === fieldFilter;
    const matchesGender = genderFilter === 'all' || i.gender === genderFilter;
    const matchesAge = ageFilter === 'all' || ageGroup(i.date_of_birth) === ageFilter;
    const matchesMarital = maritalFilter === 'all' || i.marital_status === maritalFilter;
    return matchesSearch && matchesWard && matchesQual && matchesField && matchesGender && matchesAge && matchesMarital;
  });

  const knownQuals = useMemo(
    () => Array.from(new Set(indigenes.map((i) => i.qualification).filter(Boolean) as string[])).sort(),
    [indigenes]
  );
  const knownFields = useMemo(
    () => Array.from(new Set(indigenes.map((i) => i.field_of_study).filter(Boolean) as string[])).sort(),
    [indigenes]
  );

  function ageGroup(dob: string | null): string | null {
    if (!dob) return null;
    const birth = new Date(dob);
    if (isNaN(birth.getTime())) return null;
    const age = Math.floor((Date.now() - birth.getTime()) / (1000 * 60 * 60 * 24 * 365.25));
    if (age < 18) return 'Under 18';
    if (age < 26) return '18–25';
    if (age < 36) return '26–35';
    if (age < 46) return '36–45';
    if (age < 61) return '46–60';
    return '60+';
  }

  const knownGenders = useMemo(
    () => Array.from(new Set(indigenes.map((i) => i.gender).filter(Boolean) as string[])).sort(),
    [indigenes]
  );
  const knownMarital = useMemo(
    () => Array.from(new Set(indigenes.map((i) => i.marital_status).filter(Boolean) as string[])).sort(),
    [indigenes]
  );
  const AGE_GROUPS = ['Under 18', '18–25', '26–35', '36–45', '46–60', '60+'];

  // Analytics data
  const wardData = useMemo(() => {
    const counts: Record<string, number> = {};
    indigenes.forEach((i) => {
      const name = i.wards?.name || 'Unknown';
      counts[name] = (counts[name] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [indigenes]);

  const eduData = useMemo(() => {
    const counts: Record<string, number> = {};
    indigenes.forEach((i) => {
      const q = i.qualification || 'Unknown';
      counts[q] = (counts[q] || 0) + 1;
    });
    return Object.entries(counts);
  }, [indigenes]);

  const empData = useMemo(() => {
    const counts: Record<string, number> = {};
    indigenes.forEach((i) => {
      const s = i.employment_status || 'Unknown';
      counts[s] = (counts[s] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [indigenes]);

  const professionData = useMemo(() => {
    const counts: Record<string, number> = {};
    indigenes.forEach((i) => {
      const p = (i.profession_title || '').trim();
      if (p) counts[p] = (counts[p] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 8);
  }, [indigenes]);

  const genderData = useMemo(() => {
    const counts: Record<string, number> = {};
    indigenes.forEach((i) => {
      const g = i.gender || 'Not specified';
      counts[g] = (counts[g] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [indigenes]);

  const ageGroupData = useMemo(() => {
    const counts: Record<string, number> = {};
    let withoutDob = 0;
    indigenes.forEach((i) => {
      const group = ageGroup(i.date_of_birth);
      if (!group) { withoutDob += 1; return; }
      counts[group] = (counts[group] || 0) + 1;
    });
    const rows = AGE_GROUPS
      .filter((g) => counts[g])
      .map((g) => [g, counts[g]] as [string, number]);
    if (withoutDob) rows.push(['Not specified', withoutDob]);
    return rows;
  }, [indigenes]);

  const maritalData = useMemo(() => {
    const counts: Record<string, number> = {};
    indigenes.forEach((i) => {
      const m = i.marital_status || 'Not specified';
      counts[m] = (counts[m] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [indigenes]);

  const maxWardCount = Math.max(...wardData.map(([, c]) => c), 1);
  const maxEmpCount = Math.max(...empData.map(([, c]) => c), 1);

  const verifiedCount = indigenes.filter((i) => i.verified).length;
  const flaggedCount = indigenes.filter((i) => i.flagged).length;

  const actorLabel = user?.email || 'Admin';

  const REPORTS: { label: string; desc: string; icon: typeof Users; run: () => void }[] = [
    {
      label: 'Indigenes Report',
      desc: 'Full list of registered indigenes',
      icon: Users,
      run: () => downloadCsv('indigenes-report.csv', indigenes.map((i) => ({
        'Full Name': i.full_name, Phone: i.phone, Email: i.email || '',
        'House / Family Name': i.house_name || '', 'Home Address': i.home_address || '',
        Ward: i.wards?.name || '', Gender: i.gender || '',
        'Date of Birth': i.date_of_birth || '', 'Marital Status': i.marital_status || '',
        Qualification: i.qualification || '',
        'Field of Study': i.field_of_study || '', Discipline: i.discipline || '',
        'Employment Status': i.employment_status || '', Company: i.company || '',
        'Profession Title': i.profession_title || '',
        Skills: (i.skills || []).join('; '), Verified: i.verified ? 'Yes' : 'No',
        Flagged: i.flagged ? 'Yes' : 'No', 'Registered On': formatDate(i.created_at),
      }))),
    },
    {
      label: 'Projects Report',
      desc: 'Status of all community projects',
      icon: FolderKanban,
      run: () => downloadCsv('projects-report.csv', projects.map((p) => ({
        Title: p.title, Sector: p.sector, Status: getStatusInfo(p.status).label,
        'Progress (%)': p.progress, Location: p.location || '', Ward: wards.find((w) => w.id === p.ward_id)?.name || '',
        'Start Date': p.start_date || '', 'Target Date': p.target_date || '',
      }))),
    },
    {
      label: 'Ward Distribution',
      desc: 'Indigenes by ward',
      icon: MapPin,
      run: () => downloadCsv('ward-distribution.csv', wardData.map(([name, count]) => ({
        Ward: name, Indigenes: count,
      }))),
    },
    {
      label: 'Skills Report',
      desc: 'Skills and qualifications summary',
      icon: Award,
      run: () => {
        const skillCounts: Record<string, number> = {};
        indigenes.forEach((i) => (i.skills || []).forEach((s) => { skillCounts[s] = (skillCounts[s] || 0) + 1; }));
        downloadCsv('skills-report.csv', Object.entries(skillCounts)
          .sort((a, b) => b[1] - a[1])
          .map(([skill, count]) => ({ Skill: skill, Indigenes: count })));
      },
    },
    {
      label: 'News Report',
      desc: 'Published articles summary',
      icon: Newspaper,
      run: () => downloadCsv('news-report.csv', news.map((n) => ({
        Title: n.title, Category: n.category,
        Status: n.published ? 'Published' : 'Draft', 'Created On': formatDate(n.created_at),
      }))),
    },
    {
      label: 'Audit Report',
      desc: 'System activity logs',
      icon: FileText,
      run: () => downloadCsv('audit-report.csv', auditLogs.map((log) => ({
        Time: new Date(log.created_at).toLocaleString('en-NG'),
        Actor: log.actor_label, Action: log.action,
        Entity: log.entity, Item: log.entity_label, Details: log.details || '',
      }))),
    },
  ];

  const MENU: { key: Tab; label: string; icon: typeof LayoutDashboard }[] = [
    { key: 'overview', label: 'Overview', icon: LayoutDashboard },
    { key: 'users', label: 'User Verification', icon: Users },
    { key: 'news', label: 'News CMS', icon: Newspaper },
    { key: 'projects', label: 'Projects CMS', icon: FolderKanban },
    { key: 'analytics', label: 'Analytics', icon: BarChart3 },
    { key: 'reports', label: 'Reports', icon: FileText },
    { key: 'audit', label: 'Audit Logs', icon: ScrollText },
  ];

  return (
    <div className="pt-16 min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-60 bg-white border-r border-slate-200 fixed top-16 bottom-0 left-0 pt-6">
        <div className="px-4 mb-6">
          <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Admin Dashboard</h2>
        </div>
        <nav className="flex-1 px-3 space-y-1">
          {MENU.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                onClick={() => setTab(item.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  tab === item.key
                    ? 'bg-primary-50 text-primary-700'
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Tab Selector */}
      <div className="lg:hidden fixed top-16 left-0 right-0 z-30 bg-white border-b border-slate-200 overflow-x-auto scrollbar-hide">
        <div className="flex gap-1 px-3 py-2">
          {MENU.map((item) => (
            <button
              key={item.key}
              onClick={() => setTab(item.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                tab === item.key ? 'bg-primary-50 text-primary-700' : 'text-slate-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 lg:ml-60 section-padding py-6 lg:py-8 mt-12 lg:mt-0">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-6 h-6 animate-spin text-primary-600" />
          </div>
        ) : (
          <>
            {/* Overview */}
            {tab === 'overview' && (
              <div className="space-y-6">
                <h1 className="text-2xl font-bold text-slate-900">Overview</h1>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Indigenes', value: indigenes.length, icon: Users, color: 'bg-primary-100 text-primary-700' },
                    { label: 'Verified', value: verifiedCount, icon: BadgeCheck, color: 'bg-success-100 text-success-700' },
                    { label: 'Flagged', value: flaggedCount, icon: Flag, color: 'bg-error-100 text-error-600' },
                    { label: 'Active Projects', value: projects.filter((p) => p.status === 'ongoing').length, icon: FolderKanban, color: 'bg-secondary-100 text-secondary-700' },
                  ].map((stat) => {
                    const Icon = stat.icon;
                    return (
                      <div key={stat.label} className="card p-5">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wide">{stat.label}</p>
                            <p className="text-2xl font-bold text-slate-900 mt-2">{stat.value}</p>
                          </div>
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                            <Icon className="w-5 h-5" />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="grid lg:grid-cols-2 gap-6">
                  <div className="card p-6">
                    <h3 className="font-bold text-slate-900 mb-4">Recent Registrations</h3>
                    <div className="space-y-3">
                      {indigenes.slice(0, 5).map((i) => (
                        <div key={i.id} className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-xs font-bold">
                            {getInitials(i.full_name)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-slate-900 truncate">{i.full_name}</p>
                            <p className="text-xs text-slate-400">{i.wards?.name || '—'} • {formatDate(i.created_at)}</p>
                          </div>
                          {i.verified && <BadgeCheck className="w-4 h-4 text-primary-600" />}
                          {i.flagged && <Flag className="w-4 h-4 text-error-500" />}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="card p-6">
                    <h3 className="font-bold text-slate-900 mb-4">Project Status Summary</h3>
                    <div className="space-y-3">
                      {['proposed', 'planning', 'ongoing', 'completed'].map((status) => {
                        const count = projects.filter((p) => p.status === status).length;
                        const info = getStatusInfo(status);
                        return (
                          <div key={status} className="flex items-center justify-between">
                            <span className={`badge ${info.color}`}>{info.label}</span>
                            <span className="text-sm font-bold text-slate-700">{count}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                {/* Membership Charts */}
                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="card p-6">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary-600" /> Members by Ward
                    </h3>
                    <BarList data={wardData} barClass="from-primary-600 to-primary-500" labelWidth="w-24" emptyText="No members registered yet." />
                  </div>
                  <div className="card p-6">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Award className="w-4 h-4 text-primary-600" /> Members by Academic Level
                    </h3>
                    <BarList data={[...eduData].sort((a, b) => b[1] - a[1])} barClass="from-accent-600 to-accent-500" labelWidth="w-32" emptyText="No education data yet." />
                  </div>
                  <div className="card p-6">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-primary-600" /> Top Professions
                    </h3>
                    <BarList data={professionData} barClass="from-secondary-600 to-secondary-500" labelWidth="w-28" emptyText="No profession data yet." />
                  </div>
                </div>
              </div>
            )}

            {/* User Verification */}
            {tab === 'users' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <h1 className="text-2xl font-bold text-slate-900">User Verification</h1>
                  <div className="relative">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search by name, phone, or profession..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="input pl-10 w-full sm:w-72"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <select value={wardFilter} onChange={(e) => setWardFilter(e.target.value)} className="select flex-1 min-w-[150px]">
                    <option value="all">All Wards</option>
                    {wards.map((w) => (
                      <option key={w.id} value={w.id}>{w.name}</option>
                    ))}
                  </select>
                  <select value={qualFilter} onChange={(e) => setQualFilter(e.target.value)} className="select flex-1 min-w-[150px]">
                    <option value="all">All Qualifications</option>
                    {knownQuals.map((q) => (
                      <option key={q} value={q}>{q}</option>
                    ))}
                  </select>
                  <select value={fieldFilter} onChange={(e) => setFieldFilter(e.target.value)} className="select flex-1 min-w-[150px]">
                    <option value="all">All Fields of Study</option>
                    {knownFields.map((f) => (
                      <option key={f} value={f}>{f}</option>
                    ))}
                  </select>
                  <select value={genderFilter} onChange={(e) => setGenderFilter(e.target.value)} className="select flex-1 min-w-[140px]">
                    <option value="all">All Genders</option>
                    {knownGenders.map((g) => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                  <select value={ageFilter} onChange={(e) => setAgeFilter(e.target.value)} className="select flex-1 min-w-[130px]">
                    <option value="all">All Ages</option>
                    {AGE_GROUPS.map((a) => (
                      <option key={a} value={a}>{a}</option>
                    ))}
                  </select>
                  <select value={maritalFilter} onChange={(e) => setMaritalFilter(e.target.value)} className="select flex-1 min-w-[150px]">
                    <option value="all">All Marital Statuses</option>
                    {knownMarital.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                  {(wardFilter !== 'all' || qualFilter !== 'all' || fieldFilter !== 'all' || genderFilter !== 'all' || ageFilter !== 'all' || maritalFilter !== 'all' || search) && (
                    <button
                      onClick={() => { setWardFilter('all'); setQualFilter('all'); setFieldFilter('all'); setGenderFilter('all'); setAgeFilter('all'); setMaritalFilter('all'); setSearch(''); }}
                      className="btn-ghost text-sm"
                    >
                      <X className="w-4 h-4" /> Clear Filters
                    </button>
                  )}
                </div>
                <p className="text-sm text-slate-500">
                  {filteredIndigenes.length} of {indigenes.length} members shown
                </p>
                <div className="card overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100">
                          <th className="text-left px-4 py-3 font-semibold text-slate-600">Name</th>
                          <th className="text-left px-4 py-3 font-semibold text-slate-600 hidden sm:table-cell">Phone</th>
                          <th className="text-left px-4 py-3 font-semibold text-slate-600 hidden md:table-cell">Ward</th>
                          <th className="text-left px-4 py-3 font-semibold text-slate-600 hidden lg:table-cell">Profession</th>
                          <th className="text-center px-4 py-3 font-semibold text-slate-600">Status</th>
                          <th className="text-right px-4 py-3 font-semibold text-slate-600">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredIndigenes.length === 0 ? (
                          <tr>
                            <td colSpan={6} className="px-4 py-10 text-center text-slate-400 text-sm">
                              No members match the selected filters.
                            </td>
                          </tr>
                        ) : filteredIndigenes.map((i) => (
                          <tr key={i.id} className="border-b border-slate-50 hover:bg-slate-50/50">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 text-xs font-bold shrink-0">
                                  {getInitials(i.full_name)}
                                </div>
                                <div>
                                  <p className="font-medium text-slate-900">{i.full_name}</p>
                                  <p className="text-xs text-slate-400 sm:hidden">{i.phone}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-slate-600 hidden sm:table-cell">{i.phone}</td>
                            <td className="px-4 py-3 text-slate-600 hidden md:table-cell">{i.wards?.name || '—'}</td>
                            <td className="px-4 py-3 text-slate-600 hidden lg:table-cell">{i.profession_title || '—'}</td>
                            <td className="px-4 py-3 text-center">
                              <div className="flex items-center justify-center gap-1.5">
                                {i.verified && <span className="badge bg-success-100 text-success-700"><BadgeCheck className="w-3 h-3" /> Verified</span>}
                                {i.flagged && <span className="badge bg-error-100 text-error-600"><Flag className="w-3 h-3" /> Flagged</span>}
                                {!i.verified && !i.flagged && <span className="badge bg-slate-100 text-slate-500">Pending</span>}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex items-center justify-end gap-1.5">
                                {updating === i.id ? (
                                  <Loader2 className="w-4 h-4 animate-spin text-slate-400" />
                                ) : (
                                  <>
                                    {!i.verified && (
                                      <button
                                        onClick={() => updateIndigene(i.id, 'verified', true)}
                                        className="p-1.5 rounded-lg bg-success-50 text-success-600 hover:bg-success-100 transition-colors"
                                        title="Verify"
                                      >
                                        <Check className="w-4 h-4" />
                                      </button>
                                    )}
                                    {i.verified && (
                                      <button
                                        onClick={() => updateIndigene(i.id, 'verified', false)}
                                        className="p-1.5 rounded-lg bg-slate-50 text-slate-500 hover:bg-slate-100 transition-colors"
                                        title="Unverify"
                                      >
                                        <X className="w-4 h-4" />
                                      </button>
                                    )}
                                    <button
                                      onClick={() => updateIndigene(i.id, 'flagged', !i.flagged)}
                                      className={`p-1.5 rounded-lg transition-colors ${
                                        i.flagged
                                          ? 'bg-error-100 text-error-600 hover:bg-error-200'
                                          : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                                      }`}
                                      title={i.flagged ? 'Unflag' : 'Flag'}
                                    >
                                      <Flag className="w-4 h-4" />
                                    </button>
                                  </>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* News CMS */}
            {tab === 'news' && (
              <NewsCMS articles={news} actorLabel={actorLabel} onChanged={refetch} />
            )}

            {/* Projects CMS */}
            {tab === 'projects' && (
              <ProjectsCMS projects={projects} wards={wards} actorLabel={actorLabel} onChanged={refetch} />
            )}

            {/* Analytics */}
            {tab === 'analytics' && (
              <div className="space-y-6">
                <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
                {/* Ward Distribution - Bar Chart */}
                <div className="card p-6">
                  <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary-600" /> Indigenes by Ward
                  </h3>
                  <BarList data={wardData} barClass="from-primary-600 to-primary-500" labelWidth="w-24" emptyText="No members registered yet." />
                </div>

                <div className="grid lg:grid-cols-2 gap-6">
                  {/* Education Distribution - Pie-style */}
                  <div className="card p-6">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Award className="w-4 h-4 text-primary-600" /> Educational Distribution
                    </h3>
                    <div className="space-y-2">
                      {eduData.map(([qual, count], idx) => {
                        const total = indigenes.length || 1;
                        const pct = (count / total) * 100;
                        const colors = ['bg-primary-600', 'bg-secondary-600', 'bg-accent-600', 'bg-success-600', 'bg-error-500', 'bg-slate-400', 'bg-primary-400', 'bg-secondary-400'];
                        return (
                          <div key={qual} className="flex items-center gap-3">
                            <div className={`w-3 h-3 rounded-full ${colors[idx % colors.length]}`} />
                            <span className="text-sm text-slate-600 flex-1">{qual}</span>
                            <span className="text-sm font-bold text-slate-700">{count}</span>
                            <span className="text-xs text-slate-400 w-12 text-right">{pct.toFixed(0)}%</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Employment Status - Horizontal Bar */}
                  <div className="card p-6">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-primary-600" /> Employment Status & Skill Gaps
                    </h3>
                    <BarList data={empData} barClass="from-secondary-600 to-secondary-500" labelWidth="w-28" emptyText="No employment data yet." />
                  </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="card p-6">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Users className="w-4 h-4 text-primary-600" /> Gender Distribution
                    </h3>
                    <BarList data={genderData} barClass="from-primary-600 to-primary-500" labelWidth="w-28" emptyText="No gender data yet." />
                  </div>
                  <div className="card p-6">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-primary-600" /> Age Groups
                    </h3>
                    <BarList data={ageGroupData} barClass="from-accent-600 to-accent-500" labelWidth="w-28" emptyText="No age data yet." />
                  </div>
                  <div className="card p-6">
                    <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Heart className="w-4 h-4 text-primary-600" /> Marital Status
                    </h3>
                    <BarList data={maritalData} barClass="from-secondary-600 to-secondary-500" labelWidth="w-28" emptyText="No marital status data yet." />
                  </div>
                </div>
              </div>
            )}

            {/* Reports */}
            {tab === 'reports' && (
              <div className="space-y-4">
                <h1 className="text-2xl font-bold text-slate-900">Reports</h1>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {REPORTS.map((r) => {
                    const Icon = r.icon;
                    return (
                      <div key={r.label} className="card card-hover p-5">
                        <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center mb-3">
                          <Icon className="w-5 h-5 text-primary-700" />
                        </div>
                        <h3 className="font-semibold text-slate-900 mb-1">{r.label}</h3>
                        <p className="text-xs text-slate-500 mb-3">{r.desc}</p>
                        <button onClick={r.run} className="btn-primary text-xs px-3 py-1.5">
                          <Download className="w-3.5 h-3.5" /> Download CSV
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Audit Logs */}
            {tab === 'audit' && (
              <div className="space-y-4">
                <h1 className="text-2xl font-bold text-slate-900">Audit Logs</h1>
                <div className="card overflow-hidden">
                  {auditLogs.length === 0 ? (
                    <div className="p-10 text-center">
                      <ScrollText className="w-8 h-8 text-slate-300 mx-auto mb-3" />
                      <p className="text-sm text-slate-500">
                        No activity recorded yet. Admin actions will appear here.
                      </p>
                    </div>
                  ) : (
                    <div className="divide-y divide-slate-50">
                      {auditLogs.map((log) => (
                        <div key={log.id} className="flex items-start gap-3 px-5 py-3.5 hover:bg-slate-50/50 transition-colors">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0">
                            <Activity className="w-4 h-4 text-slate-500" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm text-slate-700">
                              <span className="font-semibold text-slate-900">{log.actor_label}</span>{' '}
                              {formatAuditAction(log.action)}{' '}
                              <span className="font-medium text-slate-900">{log.entity_label}</span>
                            </p>
                            {log.details && <p className="text-xs text-slate-400 mt-0.5 truncate">{log.details}</p>}
                          </div>
                          <span className="text-xs text-slate-400 shrink-0">
                            {formatRelativeTime(log.created_at)}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
