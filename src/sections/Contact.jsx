import React, { useState } from 'react';
import { CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { submitLead } from '../services/leadService';

/**
 * Contact Section
 * A lead generation section featuring a cinematic manifesto and a glassmorphism form
 * integrated with Appwrite.
 */
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    budget: '',
    vision: '',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic Validation
    if (!formData.name || !formData.email || !formData.vision) {
      setStatus('error');
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    try {
      await submitLead(formData);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err.message || 'Something went wrong. Please try again later.');
    }
  };

  return (
    <section id="contact" className="py-24 px-6 bg-brand-black">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Left Column: Manifesto Block */}
        <div className="space-y-8">
          <h2 className="text-5xl md:text-7xl font-display font-semibold text-brand-text leading-tight">
            Let's Create <br />
            Something Cinematic.
          </h2>

          <p className="text-brand-muted font-body text-lg max-w-lg">
            I partner with brands and creators who aren't afraid to push visual boundaries.
            Whether it's a global commercial campaign or an intimate brand story,
            the goal is always the same: absolute cinematic excellence.
          </p>

          <ul className="space-y-4">
            {[
              'Response within 24 hours',
              'Transparent, value-based pricing',
              'Worldwide projects welcome'
            ].map((text, i) => (
              <li key={i} className="flex items-center gap-3 text-brand-text font-body">
                <CheckCircle size={20} className="text-brand-gold" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: Form Card */}
        <div className="relative">
          <div className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 md:p-10">
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                <div className="bg-brand-gold/20 p-4 rounded-full">
                  <CheckCircle size={48} className="text-brand-gold" />
                </div>
                <h3 className="text-2xl font-display font-semibold text-brand-text">
                  Inquiry Received
                </h3>
                <p className="text-brand-muted font-body">
                  Your inquiry has been received. I'll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-brand-muted font-medium">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-brand-muted font-medium">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-brand-muted font-medium">Project Budget</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="form-input appearance-none bg-brand-surface text-brand-text [color-scheme:dark]"
                  >
                    <option value="" className="bg-brand-surface text-brand-text">Select a range</option>
                    <option value="Under $2,000" className="bg-brand-surface text-brand-text">Under $2,000</option>
                    <option value="$2,000 – $5,000" className="bg-brand-surface text-brand-text">$2,000 – $5,000</option>
                    <option value="$5,000 – $10,000" className="bg-brand-surface text-brand-text">$5,000 – $10,000</option>
                    <option value="$10,000+" className="bg-brand-surface text-brand-text">$10,000+</option>
                    <option value="Let's Discuss" className="bg-brand-surface text-brand-text">Let's Discuss</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-brand-muted font-medium">Project Vision *</label>
                  <textarea
                    name="vision"
                    value={formData.vision}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Tell me about your project, brand, and creative vision..."
                    className="form-input resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-4 rounded-lg bg-brand-gold text-brand-black font-body font-semibold hover:shadow-[0_0_20px_rgba(201,168,76,0.4)] hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Sending Inquiry...
                    </>
                  ) : (
                    'Send Inquiry'
                  )}
                </button>

                {status === 'error' && (
                  <div className="flex items-center gap-2 text-red-400 text-sm font-body mt-4">
                    <AlertCircle size={16} />
                    <span>{errorMsg}</span>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
