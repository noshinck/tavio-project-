'use client';

import { useState, useEffect, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Camera, MapPin, Linkedin, Phone, Mail, Save, X, Plus } from 'lucide-react';

export default function ProfileEditPage() {
  const [user, setUser] = useState(null);
  const [userData, setUserData] = useState(null);
  const [profile, setProfile] = useState(null);
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);
  const [skills, setSkills] = useState([]);
  const [newSkill, setNewSkill] = useState('');
  const fileInputRef = useRef(null);
  const supabase = createClient();

  const [formData, setFormData] = useState({
    full_name: '',
    headline: '',
    job_title: '',
    company: '',
    location: '',
    bio: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;
      
      setUser(user);

      // Fetch user data
      const { data: userData } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single();
      
      setUserData(userData);

      // Fetch profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();
      
      if (profileData) {
        setProfile(profileData);
        setFormData({
          full_name: userData?.full_name || '',
          headline: profileData.headline || '',
          job_title: profileData.job_title || '',
          company: profileData.company || '',
          location: profileData.location || '',
          bio: profileData.bio || '',
        });
        // Parse skills from bio or separate field
        if (profileData.skills) {
          setSkills(JSON.parse(profileData.skills) || []);
        }
      } else {
        setFormData(prev => ({ ...prev, full_name: userData?.full_name || '' }));
      }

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

    fetchData();
  }, []);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAvatarUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setSaving(true);
      const fileExt = file.name.split('.').pop();
      const fileName = `${user.id}-${Date.now()}.${fileExt}`;
      const filePath = `avatars/${fileName}`;

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(filePath, file, { upsert: true });

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('avatars')
        .getPublicUrl(filePath);

      // Update user record
      await supabase
        .from('users')
        .update({ avatar_url: publicUrl })
        .eq('id', user.id);

      setUserData(prev => ({ ...prev, avatar_url: publicUrl }));
      setMessage({ type: 'success', text: 'Avatar updated!' });
    } catch (error) {
      console.error('Upload error:', error);
      setMessage({ type: 'error', text: 'Failed to upload avatar' });
    } finally {
      setSaving(false);
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const removeSkill = (skill) => {
    setSkills(skills.filter(s => s !== skill));
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      // Update user name
      await supabase
        .from('users')
        .update({ 
          full_name: formData.full_name,
          updated_at: new Date().toISOString()
        })
        .eq('id', user.id);

      // Update or create profile
      const profilePayload = {
        user_id: user.id,
        job_title: formData.job_title,
        company: formData.company,
        location: formData.location,
        bio: formData.bio,
        updated_at: new Date().toISOString(),
      };

      if (profile) {
        await supabase
          .from('profiles')
          .update(profilePayload)
          .eq('id', profile.id);
      } else {
        const { data } = await supabase
          .from('profiles')
          .insert(profilePayload)
          .select()
          .single();
        setProfile(data);
      }

      setMessage({ type: 'success', text: 'Profile saved successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (error) {
      console.error('Save error:', error);
      setMessage({ type: 'error', text: 'Failed to save profile' });
    } finally {
      setSaving(false);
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
      <h1 className="font-display text-2xl md:text-3xl text-ink mb-6">
        Edit Profile
      </h1>

      {message && (
        <div className={`mb-6 p-4 rounded-lg ${
          message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
        }`}>
          {message.text}
        </div>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Edit Form */}
        <div className="space-y-6">
          {/* Avatar Upload */}
          <div className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow">
            <label className="font-display text-sm text-ink mb-3 block">Profile Photo</label>
            <div className="flex items-center gap-4">
              <div
                onClick={() => fileInputRef.current?.click()}
                className="relative w-20 h-20 rounded-full cursor-pointer group"
              >
                {userData?.avatar_url ? (
                  <img
                    src={userData.avatar_url}
                    alt="Avatar"
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full rounded-full bg-tavio-green-pale flex items-center justify-center">
                    <span className="font-display text-2xl text-tavio-green">
                      {formData.full_name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                    </span>
                  </div>
                )}
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Camera size={24} className="text-white" />
                </div>
              </div>
              <div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="font-body text-sm text-tavio-green hover:underline"
                >
                  Upload new photo
                </button>
                <p className="font-body text-xs text-slate mt-1">JPG, PNG. Max 2MB.</p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                className="hidden"
              />
            </div>
          </div>

          {/* Basic Info */}
          <div className="bg-white p-6 rounded-lg border border-[rgba(0,0,0,0.09)] card-shadow space-y-4">
            <div>
              <label className="font-display text-sm text-ink mb-2 block">Full Name *</label>
              <input
                type="text"
                value={formData.full_name}
                onChange={(e) => handleInputChange('full_name', e.target.value)}
                className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="font-display text-sm text-ink mb-2 block">Job Title</label>
              <input
                type="text"
                value={formData.job_title}
                onChange={(e) => handleInputChange('job_title', e.target.value)}
                className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green"
                placeholder="Product Manager"
              />
            </div>

            <div>
              <label className="font-display text-sm text-ink mb-2 block">Company</label>
              <input
                type="text"
                value={formData.company}
                onChange={(e) => handleInputChange('company', e.target.value)}
                className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green"
                placeholder="Acme Inc."
              />
            </div>

            <div>
              <label className="font-display text-sm text-ink mb-2 block">Location</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green"
                placeholder="Bangalore, India"
              />
            </div>

            <div>
              <label className="font-display text-sm text-ink mb-2 block">
                Bio <span className="font-body text-slate">({formData.bio.length}/160)</span>
              </label>
              <textarea
                value={formData.bio}
                onChange={(e) => handleInputChange('bio', e.target.value.slice(0, 160))}
                rows={3}
                className="w-full px-4 py-3 border border-[rgba(0,0,0,0.09)] rounded-lg font-body focus:outline-none focus:border-tavio-green resize-none"
                placeholder="Tell people about yourself..."
              />
            </div>

            {/* Skills Tags */}
            <div>
              <label className="font-display text-sm text-ink mb-2 block">Skills</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {skills.map((skill, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-tavio-green-pale text-tavio-green rounded-full font-body text-sm"
                  >
                    {skill}
                    <button onClick={() => removeSkill(skill)}>
                      <X size={14} />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                  className="flex-1 px-4 py-2 border border-[rgba(0,0,0,0.09)] rounded-lg font-body text-sm focus:outline-none focus:border-tavio-green"
                  placeholder="Add a skill"
                />
                <button
                  onClick={addSkill}
                  className="px-4 py-2 bg-tavio-green-pale text-tavio-green rounded-lg hover:bg-tavio-green hover:text-white transition-colors"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            disabled={saving}
            className="w-full bg-tavio-green text-white font-display py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-tavio-green-light transition-colors disabled:opacity-50"
          >
            <Save size={20} />
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>

        {/* Live Preview */}
        <div className="lg:sticky lg:top-8">
          <h2 className="font-display text-lg text-ink mb-4">Live Preview</h2>
          <div className="flex justify-center">
            {/* Phone Frame */}
            <div className="relative">
              <div className="w-72 bg-ink rounded-[2.5rem] p-3 shadow-2xl">
                <div className="bg-ink rounded-[2rem] overflow-hidden">
                  {/* Notch */}
                  <div className="h-6 bg-ink flex items-center justify-center">
                    <div className="w-20 h-4 bg-black rounded-full"></div>
                  </div>
                  {/* Profile Content */}
                  <div className={`min-h-[500px] ${
                    profile?.theme === 'light' ? 'bg-cream' :
                    profile?.theme === 'forest' ? 'bg-tavio-green' : 'bg-ink'
                  }`}>
                    {/* Cover */}
                    <div className="h-20" style={{ backgroundColor: profile?.cover_color || '#2A5C45' }}></div>
                    <div className="px-4 pb-6">
                      {/* Avatar */}
                      <div className="flex justify-center -mt-10 mb-3">
                        {userData?.avatar_url ? (
                          <img
                            src={userData.avatar_url}
                            alt="Avatar"
                            className="w-20 h-20 rounded-full border-4 object-cover"
                            style={{ borderColor: profile?.theme === 'light' ? '#FAFAF8' : '#111111' }}
                          />
                        ) : (
                          <div
                            className="w-20 h-20 rounded-full bg-tavio-green-pale border-4 flex items-center justify-center"
                            style={{ borderColor: profile?.theme === 'light' ? '#FAFAF8' : '#111111' }}
                          >
                            <span className="font-display text-2xl text-tavio-green">
                              {formData.full_name?.split(' ').map(n => n[0]).join('').toUpperCase() || 'U'}
                            </span>
                          </div>
                        )}
                      </div>
                      {/* Name */}
                      <h3 className={`font-display text-xl text-center mb-1 ${
                        profile?.theme === 'light' ? 'text-ink' : 'text-white'
                      }`}>
                        {formData.full_name || 'Your Name'}
                      </h3>
                      <p className={`font-body-light text-sm text-center mb-1 ${
                        profile?.theme === 'light' ? 'text-slate' : 'text-gray-400'
                      }`}>
                        {formData.job_title}{formData.company && ` at ${formData.company}`}
                      </p>
                      {formData.location && (
                        <p className={`font-body-light text-xs text-center flex items-center justify-center gap-1 mb-3 ${
                          profile?.theme === 'light' ? 'text-slate' : 'text-gray-500'
                        }`}>
                          <MapPin size={12} />
                          {formData.location}
                        </p>
                      )}
                      {/* Bio */}
                      {formData.bio && (
                        <p className={`font-body text-sm text-center mb-4 ${
                          profile?.theme === 'light' ? 'text-ink' : 'text-gray-300'
                        }`}>
                          {formData.bio}
                        </p>
                      )}
                      {/* Sample Links */}
                      <div className="space-y-2">
                        {links.slice(0, 3).map((link, i) => (
                          <div
                            key={i}
                            className={`w-full py-3 px-4 rounded-lg flex items-center gap-3 ${
                              profile?.theme === 'light' ? 'bg-white border border-[rgba(0,0,0,0.09)]' : 'bg-white/10'
                            }`}
                          >
                            <span className={`font-body text-sm ${
                              profile?.theme === 'light' ? 'text-ink' : 'text-white'
                            }`}>
                              {link.label || link.platform}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
