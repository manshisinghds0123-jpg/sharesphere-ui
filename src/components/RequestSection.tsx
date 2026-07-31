import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { SendHorizontal, User, Mail, Phone, GraduationCap, FileText, CheckCircle2, AlertCircle, Loader2, Package } from 'lucide-react';
import { requestItem } from '../services/api';
import { RequestItemPayload, DonatedItem } from '../types';

interface RequestSectionProps {
  currentUser: { name: string; email: string } | null;
  selectedItem: DonatedItem | null;
  availableItems: DonatedItem[];
  showToast: (type: 'success' | 'error' | 'info', title: string, msg: string) => void;
}

export const RequestSection: React.FC<RequestSectionProps> = ({
  currentUser,
  selectedItem,
  availableItems,
  showToast
}) => {
  const [formData, setFormData] = useState<RequestItemPayload>({
    item_id: selectedItem?.id || '',
    item_name: selectedItem?.item_name || '',
    requester_name: currentUser?.name || '',
    requester_email: currentUser?.email || '',
    requester_phone: '',
    college: '',
    reason: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (selectedItem) {
      setFormData((prev) => ({
        ...prev,
        item_id: selectedItem.id,
        item_name: selectedItem.item_name
      }));
    }
  }, [selectedItem]);

  useEffect(() => {
    if (currentUser) {
      setFormData((prev) => ({
        ...prev,
        requester_name: prev.requester_name || currentUser.name,
        requester_email: prev.requester_email || currentUser.email
      }));
    }
  }, [currentUser]);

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
      setError('Please enter or select an item name to request.');
      return;
    }
    if (!formData.requester_name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!formData.requester_email.trim() || !formData.requester_email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!formData.requester_phone.trim()) {
      setError('Please enter your phone number.');
      return;
    }
    if (!formData.college.trim()) {
      setError('Please enter your college or university.');
      return;
    }
    if (!formData.reason.trim() || formData.reason.length < 8) {
      setError('Please enter a short reason for your request (at least 8 characters).');
      return;
    }

    setLoading(true);

    try {
      const response = await requestItem(formData);
      setLoading(false);

      if (response.success) {
        setSuccessMsg(response.message);
        showToast('success', 'Request Sent!', response.message);

        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });

        // Reset form
        setFormData({
          item_id: '',
          item_name: '',
          requester_name: currentUser?.name || '',
          requester_email: currentUser?.email || '',
          requester_phone: '',
          college: '',
          reason: ''
        });
      } else {
        setError(response.message);
        showToast('error', 'Request Failed', response.message);
      }
    } catch (err: any) {
      setLoading(false);
      setError('Network error submitting request to backend.');
      showToast('error', 'Error', 'Failed to communicate with live server.');
    }
  };

  return (
    <section id="request" className="py-24 relative z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-white/10 relative overflow-hidden glow-border">
          <div className="absolute -bottom-10 -right-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-xl mx-auto space-y-8">
            {/* Header */}
            <div className="text-center space-y-3">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300">
                <SendHorizontal className="w-6 h-6" />
              </div>
              <h2 className="text-3xl font-extrabold text-white font-['Outfit'] tracking-tight">
                Request an <span className="text-gradient-cyan">Item</span>
              </h2>
              <p className="text-xs sm:text-sm text-gray-300">
                Send a direct request to the donor for textbooks, tech, or essential supplies.
              </p>
            </div>

            {/* Error & Success Alerts */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-2xl bg-rose-950/50 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-3"
              >
                <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            {successMsg && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-2xl bg-emerald-950/50 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>{successMsg}</span>
              </motion.div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Item Name / Selection */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Requested Item Name *</label>
                <div className="relative">
                  <Package className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="item_name"
                    value={formData.item_name}
                    onChange={handleChange}
                    placeholder="Type or select an item from catalog..."
                    disabled={loading}
                    className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
                  />
                </div>
              </div>

              {/* Quick Dropdown if items exist */}
              {availableItems.length > 0 && (
                <div>
                  <label className="block text-[11px] text-gray-400 mb-1">Or Pick From Available Catalog:</label>
                  <select
                    onChange={(e) => {
                      const selected = availableItems.find((i) => String(i.id) === e.target.value);
                      if (selected) {
                        setFormData((prev) => ({
                          ...prev,
                          item_id: selected.id,
                          item_name: selected.item_name
                        }));
                      }
                    }}
                    className="w-full px-3 py-2 rounded-xl glass-input text-xs bg-[#0f0f1a]"
                  >
                    <option value="">-- Choose an Available Item --</option>
                    {availableItems.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.item_name} ({item.category} • {item.condition})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Requester Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Your Full Name *</label>
                <div className="relative">
                  <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="requester_name"
                    value={formData.requester_name}
                    onChange={handleChange}
                    placeholder="e.g. Taylor Swift"
                    disabled={loading}
                    className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
                  />
                </div>
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">Your Email Address *</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      name="requester_email"
                      value={formData.requester_email}
                      onChange={handleChange}
                      placeholder="taylor@college.edu"
                      disabled={loading}
                      className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">Your Phone Number *</label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="requester_phone"
                      value={formData.requester_phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 012-3456"
                      disabled={loading}
                      className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* College */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">College / University *</label>
                <div className="relative">
                  <GraduationCap className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    name="college"
                    value={formData.college}
                    onChange={handleChange}
                    placeholder="e.g. UC Berkeley"
                    disabled={loading}
                    className="w-full pl-10 pr-4 py-3 rounded-xl glass-input text-sm"
                  />
                </div>
              </div>

              {/* Reason */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">Reason for Request *</label>
                <textarea
                  name="reason"
                  rows={3}
                  value={formData.reason}
                  onChange={handleChange}
                  placeholder="Explain why you need this item and your preferred campus pickup arrangements..."
                  disabled={loading}
                  className="w-full p-4 rounded-xl glass-input text-sm resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-2xl text-sm font-bold text-white bg-gradient-to-r from-cyan-600 via-violet-600 to-pink-500 hover:opacity-95 transition-all shadow-xl shadow-cyan-600/25 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting Request to Live Backend...</span>
                  </>
                ) : (
                  <>
                    <SendHorizontal className="w-4 h-4" />
                    <span>Submit Item Request</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
};
