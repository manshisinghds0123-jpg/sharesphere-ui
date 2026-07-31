import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Gift, Tag, Sparkles, FileText, CheckCircle2, AlertCircle, Loader2, UserCheck, Shield } from 'lucide-react';
import { donateItem } from '../services/api';
import { DonatePayload, DonatedItem } from '../types';

interface DonateSectionProps {
  currentUser: { name: string; email: string } | null;
  onItemDonated: (newItem: DonatedItem) => void;
  showToast: (type: 'success' | 'error' | 'info', title: string, msg: string) => void;
}

const CATEGORIES = [
  'Textbooks',
  'Electronics',
  'Furniture',
  'Clothing',
  'Lab Equipment',
  'Sports & Recreation',
  'Accessories',
  'Other'
];

const CONDITIONS = [
  'Brand New',
  'Like New',
  'Good',
  'Fair'
];

export const DonateSection: React.FC<DonateSectionProps> = ({
  currentUser,
  onItemDonated,
  showToast
}) => {
  const [formData, setFormData] = useState<DonatePayload>({
    item_name: '',
    category: 'Textbooks',
    condition: 'Like New',
    description: '',
    owner: currentUser?.name || '',
    donor_email: currentUser?.email || ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    // Validation
    if (!formData.item_name.trim()) {
      setError('Please enter the item name.');
      return;
    }
    if (!formData.category) {
      setError('Please select a category.');
      return;
    }
    if (!formData.condition) {
      setError('Please select item condition.');
      return;
    }
    if (!formData.description.trim() || formData.description.length < 10) {
      setError('Please provide a brief description (at least 10 characters).');
      return;
    }

    setLoading(true);

    const payload: DonatePayload = {
      ...formData,
      owner: currentUser?.name || formData.owner || 'Generous Donor',
      donor_email: currentUser?.email || formData.donor_email || ''
    };

    try {
      const response = await donateItem(payload);
      setLoading(false);

      if (response.success && response.data) {
        setSuccessMsg(response.message);
        showToast('success', 'Item Donated!', response.message);

        // Confetti celebration
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 }
        });

        onItemDonated(response.data);

        // Reset form
        setFormData({
          item_name: '',
          category: 'Textbooks',
          condition: 'Like New',
          description: '',
          owner: currentUser?.name || '',
          donor_email: currentUser?.email || ''
        });
      } else {
        setError(response.message);
        showToast('error', 'Donation Failed', response.message);
      }
    } catch (err: any) {
      setLoading(false);
      setError('Unexpected error communicating with backend.');
      showToast('error', 'Network Error', 'Failed to submit donation to live server.');
    }
  };

  return (
    <section id="donate" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-panel border-pink-500/30 text-xs font-semibold text-pink-300">
            <Gift className="w-4 h-4 text-pink-400" />
            <span>Community Giving</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-['Outfit'] tracking-tight">
            Donate an <span className="text-gradient-lavender">Item</span>
          </h2>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Pass forward your textbooks, electronics, or dorm essentials. Every donation directly empowers another student on campus.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Form Column */}
          <div className="lg:col-span-7 glass-panel rounded-3xl p-8 sm:p-10 border border-white/10 glow-border">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-2xl bg-rose-950/50 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-3 mb-6"
              >
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            {successMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-3 mb-6"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>{successMsg}</span>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Item Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">Item Name *</label>
                <div className="relative">
                  <Gift className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="item_name"
                    value={formData.item_name}
                    onChange={handleChange}
                    placeholder="e.g. Organic Chemistry Model Kit or 27-inch Monitor"
                    disabled={loading}
                    className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
                  />
                </div>
              </div>

              {/* Category & Condition */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">Category *</label>
                  <div className="relative">
                    <Tag className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      disabled={loading}
                      className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm appearance-none cursor-pointer"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat} className="bg-[#0f0f18] text-white">
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">Condition *</label>
                  <div className="relative">
                    <Sparkles className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <select
                      name="condition"
                      value={formData.condition}
                      onChange={handleChange}
                      disabled={loading}
                      className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm appearance-none cursor-pointer"
                    >
                      {CONDITIONS.map((cond) => (
                        <option key={cond} value={cond} className="bg-[#0f0f18] text-white">
                          {cond}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Donor Name optional if logged in */}
              {!currentUser && (
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">Your Name / Handle</label>
                  <div className="relative">
                    <UserCheck className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="owner"
                      value={formData.owner}
                      onChange={handleChange}
                      placeholder="e.g. Jordan Smith"
                      disabled={loading}
                      className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
                    />
                  </div>
                </div>
              )}

              {/* Description */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">Description *</label>
                <div className="relative">
                  <textarea
                    name="description"
                    rows={4}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Provide clear details regarding functionality, included accessories, or pickup location guidelines..."
                    disabled={loading}
                    className="w-full p-4 rounded-xl glass-input text-sm resize-none"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-6 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-violet-600 via-pink-600 to-cyan-500 hover:opacity-95 transition-all shadow-xl shadow-violet-600/30 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Publishing Donation to Live Backend...</span>
                  </>
                ) : (
                  <>
                    <Gift className="w-4 h-4" />
                    <span>Publish Item Donation</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Live Preview Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="text-xs font-semibold uppercase text-gray-400 tracking-wider flex items-center gap-2">
              <Shield className="w-4 h-4 text-violet-400" />
              <span>Real-Time Catalog Preview</span>
            </div>

            <div className="glass-panel rounded-3xl p-6 border border-violet-500/30 space-y-4 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">
                  {formData.category || 'Category'}
                </span>
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-md">
                  {formData.condition || 'Condition'}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white font-['Outfit']">
                {formData.item_name || 'Your Item Title Will Appear Here'}
              </h3>

              <p className="text-xs text-gray-300 leading-relaxed min-h-[60px]">
                {formData.description || 'Enter item details to preview how your donation card looks in the public campus catalog.'}
              </p>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-gray-400">
                <span>Donor: <strong className="text-white">{currentUser?.name || formData.owner || 'You'}</strong></span>
                <button
                  type="button"
                  disabled
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-violet-600/50 cursor-not-allowed opacity-80"
                >
                  Request Item
                </button>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10 text-xs text-gray-400 leading-relaxed">
              💡 <strong>Sharing Tip:</strong> Accurate descriptions and honest condition tags build trust on campus and help items find new homes quickly!
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
