'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { v4 as uuidv4 } from 'uuid';
import { 
  GripVertical, Edit2, Trash2, Plus, X,
  Linkedin, Instagram, Twitter, MessageCircle, Phone, Mail, Globe, Youtube, Github, Palette, Dribbble, Link2
} from 'lucide-react';

const PLATFORMS = [
  { id: 'linkedin', label: 'LinkedIn', icon: Linkedin, placeholder: 'linkedin.com/in/username' },
  { id: 'instagram', label: 'Instagram', icon: Instagram, placeholder: '@username' },
  { id: 'twitter', label: 'Twitter/X', icon: Twitter, placeholder: '@username' },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, placeholder: '+91 98765 43210' },
  { id: 'phone', label: 'Phone', icon: Phone, placeholder: '+91 98765 43210' },
  { id: 'email', label: 'Email', icon: Mail, placeholder: 'you@example.com' },
  { id: 'website', label: 'Website', icon: Globe, placeholder: 'yourwebsite.com' },
  { id: 'youtube', label: 'YouTube', icon: Youtube, placeholder: 'youtube.com/@channel' },
  { id: 'github', label: 'GitHub', icon: Github, placeholder: 'github.com/username' },
  { id: 'behance', label: 'Behance', icon: Palette, placeholder: 'behance.net/username' },
  { id: 'dribbble', label: 'Dribbble', icon: Dribbble, placeholder: 'dribbble.com/username' },
  { id: 'custom', label: 'Custom Link', icon: Link2, placeholder: 'https://...' },
];

const getPlatformIcon = (platformId) => {
  const platform = PLATFORMS.find(p => p.id === platformId);
  return platform?.icon || Link2;
};

export default function LinksPage() {
  const [profile, setProfile] = useState(null);
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingLink, setEditingLink] = useState(null);
  const [selectedPlatform, setSelectedPlatform] = useState(null);
  const [linkValue, setLinkValue] = useState('');
  const [linkLabel, setLinkLabel] = useState('');
  const [saving, setSaving] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const supabase = createClient();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // Fetch profile
    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', user.id)
      .single();
    
    setProfile(profileData);

    // Fetch links
    if (profileData) {
      const { data: linksData } = await supabase
        .from('profile_links')
        .select('*')
        .eq('profile_id', profileData.id)
        .order('display_order');
      setLinks(linksData || []);
    }

    setLoading(false);
  };

  const handleToggleActive = async (link) => {
    const newActive = !link.is_active;
    await supabase
      .from('profile_links')
      .update({ is_active: newActive })
      .eq('id', link.id);
    
    setLinks(links.map(l => l.id === link.id ? { ...l, is_active: newActive } : l));
  };

  const handleDelete = async (linkId) => {
    if (!confirm('Delete this link?')) return;
    
    await supabase
      .from('profile_links')
      .delete()
      .eq('id', linkId);
    
    setLinks(links.filter(l => l.id !== linkId));
  };

  const openAddModal = () => {
    setEditingLink(null);
    setSelectedPlatform(null);
    setLinkValue('');
    setLinkLabel('');
    setShowModal(true);
  };

  const openEditModal = (link) => {
    setEditingLink(link);
    setSelectedPlatform(PLATFORMS.find(p => p.id === link.platform) || PLATFORMS[PLATFORMS.length - 1]);
    setLinkValue(link.value);
    setLinkLabel(link.label || '');
    setShowModal(true);
  };

  const handleSaveLink = async () => {
    if (!selectedPlatform || !linkValue.trim()) return;
    
    setSaving(true);

    try {
      if (editingLink) {
        // Update existing link
        await supabase
          .from('profile_links')
          .update({
            platform: selectedPlatform.id,
            value: linkValue.trim(),
            label: linkLabel.trim() || selectedPlatform.label,
          })
          .eq('id', editingLink.id);
        
        setLinks(links.map(l => l.id === editingLink.id ? {
          ...l,
          platform: selectedPlatform.id,
          value: linkValue.trim(),
          label: linkLabel.trim() || selectedPlatform.label,
        } : l));
      } else {
        // Create new link
        const newLink = {
          id: uuidv4(),
          profile_id: profile.id,
          platform: selectedPlatform.id,
          value: linkValue.trim(),
          label: linkLabel.trim() || selectedPlatform.label,
          display_order: links.length,
          is_active: true,
        };

        await supabase.from('profile_links').insert(newLink);
        setLinks([...links, newLink]);
      }

      setShowModal(false);
    } catch (error) {
      console.error('Save error:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDragStart = (index) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const newLinks = [...links];
    const draggedItem = newLinks[draggedIndex];
    newLinks.splice(draggedIndex, 1);
    newLinks.splice(index, 0, draggedItem);
    
    setLinks(newLinks);
    setDraggedIndex(index);
  };

  const handleDragEnd = async () => {
    setDraggedIndex(null);
    
    // Update display_order in database
    for (let i = 0; i < links.length; i++) {
      await supabase
        .from('profile_links')
        .update({ display_order: i })
        .eq('id', links[i].id);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse font-display text-xl text-ink">Loading...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl md:text-3xl text-ink">Manage Links</h1>
        <button
          onClick={openAddModal}
          className="bg-tavio-green text-white font-display px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-tavio-green-light transition-colors"
        >
          <Plus size={18} />
          Add Link
        </button>
      </div>

      {/* Links List */}
      <div className="bg-white rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
        {links.length === 0 ? (
          <div className="p-12 text-center">
            <Link2 size={48} className="text-gray-300 mx-auto mb-4" />
            <h3 className="font-display text-lg text-ink mb-2">No links yet</h3>
            <p className="font-body-light text-slate mb-6">
              Add links to your profile so people can connect with you
            </p>
            <button
              onClick={openAddModal}
              className="bg-tavio-green text-white font-display px-6 py-3 rounded-lg inline-flex items-center gap-2 hover:bg-tavio-green-light transition-colors"
            >
              <Plus size={18} />
              Add your first link
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[rgba(0,0,0,0.09)]">
            {links.map((link, index) => {
              const Icon = getPlatformIcon(link.platform);
              return (
                <div
                  key={link.id}
                  draggable
                  onDragStart={() => handleDragStart(index)}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDragEnd={handleDragEnd}
                  className={`p-4 flex items-center gap-4 ${
                    draggedIndex === index ? 'bg-tavio-green-pale' : 'hover:bg-gray-50'
                  } transition-colors cursor-move`}
                >
                  {/* Drag Handle */}
                  <div className="text-gray-400 cursor-grab active:cursor-grabbing">
                    <GripVertical size={20} />
                  </div>

                  {/* Platform Icon */}
                  <div className="w-10 h-10 rounded-lg bg-tavio-green-pale flex items-center justify-center">
                    <Icon size={20} className="text-tavio-green" />
                  </div>

                  {/* Link Info */}
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm text-ink">{link.label || link.platform}</p>
                    <p className="font-body-light text-xs text-slate truncate">{link.value}</p>
                  </div>

                  {/* Toggle Switch */}
                  <button
                    onClick={() => handleToggleActive(link)}
                    className={`w-12 h-6 rounded-full relative transition-colors ${
                      link.is_active ? 'bg-tavio-green' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                        link.is_active ? 'right-1' : 'left-1'
                      }`}
                    />
                  </button>

                  {/* Edit Button */}
                  <button
                    onClick={() => openEditModal(link)}
                    className="p-2 text-slate hover:text-ink transition-colors"
                  >
                    <Edit2 size={18} />
                  </button>

                  {/* Delete Button */}
                  <button
                    onClick={() => handleDelete(link.id)}
                    className="p-2 text-slate hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="p-4 border-b border-[rgba(0,0,0,0.09)] flex items-center justify-between">
              <h2 className="font-display text-lg text-ink">
                {editingLink ? 'Edit Link' : selectedPlatform ? 'Add Link' : 'Choose Platform'}
              </h2>
              <button onClick={() => setShowModal(false)} className="p-2 text-slate hover:text-ink">
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-4">
              {!selectedPlatform ? (
                // Platform Picker
                <div className="grid grid-cols-3 gap-3">
                  {PLATFORMS.map((platform) => {
                    const Icon = platform.icon;
                    return (
                      <button
                        key={platform.id}
                        onClick={() => setSelectedPlatform(platform)}
                        className="flex flex-col items-center gap-2 p-4 rounded-lg border border-[rgba(0,0,0,0.09)] hover:border-tavio-green hover:bg-tavio-green-pale transition-colors"
                      >
                        <Icon size={24} className="text-tavio-green" />
                        <span className="font-body text-xs text-ink text-center">{platform.label}</span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                // Link Form
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 bg-tavio-green-pale rounded-lg">
                    <selectedPlatform.icon size={24} className="text-tavio-green" />
                    <span className="font-display text-sm text-ink">{selectedPlatform.label}</span>
                    {!editingLink && (
                      <button
                        onClick={() => setSelectedPlatform(null)}
                        className="ml-auto text-slate hover:text-ink"
                      >
                        Change
                      </button>
                    )}
                  </div>

                  <div>
                    <label className="font-display text-sm text-ink mb-2 block">Value *</label>
                    <input
                      type="text"
                      value={linkValue}
                      onChange={(e) => setLinkValue(e.target.value)}
                      placeholder={selectedPlatform.placeholder}
                      className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green"
                    />
                  </div>

                  <div>
                    <label className="font-display text-sm text-ink mb-2 block">Label (optional)</label>
                    <input
                      type="text"
                      value={linkLabel}
                      onChange={(e) => setLinkLabel(e.target.value)}
                      placeholder={`e.g., Connect on ${selectedPlatform.label}`}
                      className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green"
                    />
                  </div>

                  <button
                    onClick={handleSaveLink}
                    disabled={!linkValue.trim() || saving}
                    className="w-full bg-tavio-green text-white font-display py-3 rounded-lg hover:bg-tavio-green-light transition-colors disabled:opacity-50"
                  >
                    {saving ? 'Saving...' : editingLink ? 'Update Link' : 'Add Link'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
