import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Trash2 } from 'lucide-react';
import { api } from '../services/api';
import { useToast } from '../context/ToastContext';

export function BannersPage() {
  const qc = useQueryClient();
  const { addToast } = useToast();
  const [form, setForm] = useState({
    title: '',
    eyebrow: '',
    heading: '',
    subheading: '',
    description: '',
    ctaLabel: 'Explore Collections',
    ctaLink: '/collections/fabrics',
    desktopUrl: '/images/hero-silk.jpg',
    displayOrder: 1,
  });

  const { data } = useQuery({
    queryKey: ['admin-banners'],
    queryFn: async () => (await api.get('/banners')).data.data,
  });

  const createMutation = useMutation({
    mutationFn: (payload) => api.post('/banners', payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-banners'] });
      addToast('Hero banner created');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/banners/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-banners'] }),
  });

  return (
    <div className="space-y-8">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#AD9065]">Editorial</p>
        <h1 className="font-serif text-3xl text-[#282521]">Hero Banners</h1>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          createMutation.mutate({
            title: form.title,
            eyebrow: form.eyebrow,
            heading: form.heading,
            subheading: form.subheading,
            description: form.description,
            ctaLabel: form.ctaLabel,
            ctaLink: form.ctaLink,
            desktopImage: { url: form.desktopUrl },
            mobileImage: { url: form.desktopUrl },
            displayOrder: Number(form.displayOrder),
          });
        }}
        className="bg-[#FFFFFF] border border-[#282521]/10 p-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs"
      >
        <input
          required
          placeholder="Internal Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="px-3 py-2 border border-[#282521]/20"
        />
        <input
          required
          placeholder="Heading"
          value={form.heading}
          onChange={(e) => setForm({ ...form, heading: e.target.value })}
          className="px-3 py-2 border border-[#282521]/20"
        />
        <input
          placeholder="Image URL"
          value={form.desktopUrl}
          onChange={(e) => setForm({ ...form, desktopUrl: e.target.value })}
          className="px-3 py-2 border border-[#282521]/20"
        />
        <button
          type="submit"
          className="sm:col-span-3 justify-self-start px-6 py-2.5 bg-[#282521] text-[#F8F5EF] uppercase tracking-[0.16em] hover:bg-[#AD9065]"
        >
          Add Banner
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {(data?.banners || []).map((b) => (
          <div key={b._id} className="bg-[#FFFFFF] border border-[#282521]/10 p-4 flex gap-4">
            <img src={b.desktopImage?.url} alt="" className="w-28 h-20 object-cover bg-[#E4D7C5]" />
            <div className="flex-1 text-xs">
              <p className="font-serif text-lg">{b.heading}</p>
              <p className="text-[#282521]/60">{b.title}</p>
            </div>
            <button
              type="button"
              onClick={() => deleteMutation.mutate(b._id)}
              className="text-[#282521]/50 hover:text-red-700 self-start"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function HomepageCmsPage() {
  const qc = useQueryClient();
  const { addToast } = useToast();
  const { data } = useQuery({
    queryKey: ['admin-homepage'],
    queryFn: async () => (await api.get('/homepage')).data.data,
  });

  const saveMutation = useMutation({
    mutationFn: ({ key, payload }) => api.put(`/homepage/${key}`, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-homepage'] });
      addToast('Homepage section updated');
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#AD9065]">Content Management</p>
        <h1 className="font-serif text-3xl text-[#282521]">Homepage CMS</h1>
      </div>

      <div className="space-y-4">
        {(data?.sections || []).map((sec) => (
          <SectionEditor key={sec.key} section={sec} onSave={(payload) => saveMutation.mutate({ key: sec.key, payload })} />
        ))}
      </div>
    </div>
  );
}

function SectionEditor({ section, onSave }) {
  const [title, setTitle] = useState(section.title || '');
  const [body, setBody] = useState(section.body || '');
  const [isVisible, setIsVisible] = useState(section.isVisible);

  return (
    <div className="bg-[#FFFFFF] border border-[#282521]/10 p-6 space-y-4 text-xs">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-xl uppercase tracking-[0.06em]">{section.key.replace('_', ' ')}</h3>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={isVisible}
            onChange={(e) => setIsVisible(e.target.checked)}
          />
          Visible on Storefront
        </label>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Section Heading"
          className="px-3 py-2 border border-[#282521]/20"
        />
        <input
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Description / Body"
          className="px-3 py-2 border border-[#282521]/20"
        />
      </div>
      <button
        type="button"
        onClick={() => onSave({ title, body, isVisible })}
        className="px-5 py-2 bg-[#282521] text-[#F8F5EF] uppercase tracking-[0.14em] hover:bg-[#AD9065]"
      >
        Save Section
      </button>
    </div>
  );
}

export function CollectionsPage() {
  const qc = useQueryClient();
  const { addToast } = useToast();
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');

  const { data } = useQuery({
    queryKey: ['admin-collections'],
    queryFn: async () => (await api.get('/collections')).data.data,
  });

  const createMutation = useMutation({
    mutationFn: (payload) => api.post('/collections', payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-collections'] });
      setTitle('');
      setSubtitle('');
      addToast('Collection saved');
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#AD9065]">Curation</p>
        <h1 className="font-serif text-3xl text-[#282521]">Editorial Collections</h1>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          createMutation.mutate({
            title,
            subtitle,
            slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
            isFeatured: true,
          });
        }}
        className="bg-[#FFFFFF] border border-[#282521]/10 p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs"
      >
        <input
          required
          placeholder="Collection Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="px-3 py-2 border border-[#282521]/20"
        />
        <input
          placeholder="Subtitle"
          value={subtitle}
          onChange={(e) => setSubtitle(e.target.value)}
          className="px-3 py-2 border border-[#282521]/20"
        />
        <button
          type="submit"
          className="px-5 py-2 bg-[#282521] text-[#F8F5EF] uppercase tracking-[0.16em]"
        >
          Add Collection
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {(data?.collections || []).map((col) => (
          <div key={col._id} className="bg-[#FFFFFF] border border-[#282521]/10 p-5">
            <h3 className="font-serif text-xl">{col.title}</h3>
            <p className="text-xs text-[#282521]/65 mt-1">{col.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReviewsPage() {
  const qc = useQueryClient();
  const { addToast } = useToast();
  const { data } = useQuery({
    queryKey: ['admin-reviews'],
    queryFn: async () => (await api.get('/admin/reviews')).data.data,
  });

  const modMutation = useMutation({
    mutationFn: ({ id, status }) => api.patch(`/admin/reviews/${id}`, { status }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['admin-reviews'] });
      addToast('Review updated');
    },
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#AD9065]">Moderation</p>
        <h1 className="font-serif text-3xl text-[#282521]">Product Reviews</h1>
      </div>

      <div className="bg-[#FFFFFF] border border-[#282521]/10 divide-y divide-[#282521]/8">
        {(data?.reviews || []).length === 0 ? (
          <p className="p-8 text-center text-xs text-[#282521]/60">No reviews submitted yet.</p>
        ) : (
          (data?.reviews || []).map((r) => (
            <div key={r._id} className="p-5 flex items-center justify-between gap-4 text-xs">
              <div>
                <p className="font-medium">
                  {r.authorName} · {r.rating}/5 — {r.product?.name}
                </p>
                <p className="text-[#282521]/75 mt-1">{r.comment}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => modMutation.mutate({ id: r._id, status: 'approved' })}
                  className="px-3 py-1.5 border border-[#282521]/20 hover:bg-[#282521] hover:text-white"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() => modMutation.mutate({ id: r._id, status: 'rejected' })}
                  className="px-3 py-1.5 border border-red-200 text-red-700"
                >
                  Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export function SettingsPage() {
  const { addToast } = useToast();
  const [form, setForm] = useState(null);

  const { data } = useQuery({
    queryKey: ['admin-settings'],
    queryFn: async () => (await api.get('/settings')).data.data.settings,
  });

  useEffect(() => {
    if (data && !form) setForm(data);
  }, [data, form]);

  const saveMutation = useMutation({
    mutationFn: (payload) => api.put('/settings', payload),
    onSuccess: () => addToast('Website settings saved'),
    onError: () => addToast('Failed to save settings', 'error'),
  });

  if (!form) return <p className="text-xs text-[#282521]/60">Loading settings...</p>;

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#AD9065]">Configuration</p>
        <h1 className="font-serif text-3xl text-[#282521]">Website Settings</h1>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          saveMutation.mutate(form);
        }}
        className="bg-[#FFFFFF] border border-[#282521]/10 p-6 space-y-5 text-xs"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block uppercase tracking-[0.14em] mb-1">Brand Name</label>
            <input
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className="w-full px-3 py-2 border border-[#282521]/20"
            />
          </div>
          <div>
            <label className="block uppercase tracking-[0.14em] mb-1">WhatsApp Number</label>
            <input
              value={form.whatsappNumber}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              className="w-full px-3 py-2 border border-[#282521]/20"
            />
          </div>
          <div>
            <label className="block uppercase tracking-[0.14em] mb-1">Contact Email</label>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-3 py-2 border border-[#282521]/20"
            />
          </div>
          <div>
            <label className="block uppercase tracking-[0.14em] mb-1">Tax Rate (%)</label>
            <input
              type="number"
              value={form.taxRatePercent}
              onChange={(e) => setForm({ ...form, taxRatePercent: Number(e.target.value) })}
              className="w-full px-3 py-2 border border-[#282521]/20"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-7 py-3 bg-[#282521] text-[#F8F5EF] uppercase tracking-[0.18em] hover:bg-[#AD9065]"
        >
          Save Settings
        </button>
      </form>
    </div>
  );
}
