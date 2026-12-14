import React, { useState } from 'react';
import { Instagram, Mail, MapPin, Phone, Share2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CLOTHING_CATEGORIES, COLLECTIONS } from '../data/catalog';
import { StarSparkleIcon } from './icons/WhimsicalMotifs';

export const Footer: React.FC = () => {
  const { navigate, subscribedEmail, subscribeNewsletter } = useStore();
  const [emailInput, setEmailInput] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await subscribeNewsletter(emailInput, 'footer');
      setStatusMessage('You are on the Clishq dispatch list.');
      setEmailInput('');
    } catch (err) {
      setStatusMessage(err instanceof Error ? err.message : 'Please enter a valid email.');
    }
  };

  const handleSocialClick = (platform: string, handle: string) => {
    setSocialNotice(`${platform}: ${handle}`);
    window.setTimeout(() => setSocialNotice(null), 3000);
  };

  return (
    <footer className="bg-[#362420] text-[#FAF6F2]">
      <div className="chrome-hairline w-full" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Brand Logo + Contact Info + Social Media */}
          <div className="md:col-span-4 space-y-4">
            <button
              type="button"
              onClick={() => navigate({ view: 'home' })}
              className="font-calligraphy text-5xl sm:text-6xl text-chrome-silver cursor-pointer leading-none block py-1"
            >
              Clishq
            </button>
            <p className="text-sm text-[#FAF6F2]/80 leading-relaxed max-w-sm">
              An experimental Y2K-inspired fashion label balancing deep chocolate brown, baby pink, off-white tailoring, and liquid silver hardware from ₹499 to ₹1,999.
            </p>

            {/* Contact Information */}
            <div className="pt-2 space-y-2 text-xs text-[#FAF6F2]/85">
              <a
                href="mailto:atelier@clishq.com"
                className="flex items-center gap-2 hover:text-[#E6B8C7] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#E6B8C7]" />
                <span>atelier@clishq.com</span>
              </a>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E6B8C7]" />
                <span className="tabular-nums">+91 22 4890 3120</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E6B8C7]" />
                <span>Studio 14, Chapel Road, Bandra West, Mumbai</span>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="pt-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleSocialClick('Instagram', '@clishq.atelier')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#49332E] chrome-ring text-xs text-[#FAF6F2] hover:bg-[#E6B8C7] hover:text-[#49332E] transition-colors cursor-pointer"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialClick('Pinterest', '@clishqarchive')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#49332E] chrome-ring text-xs text-[#FAF6F2] hover:bg-[#E6B8C7] hover:text-[#49332E] transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Pinterest</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSocialClick('TikTok', '@clishq.label')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#49332E] chrome-ring text-xs text-[#FAF6F2] hover:bg-[#E6B8C7] hover:text-[#49332E] transition-colors cursor-pointer"
                >
                  <StarSparkleIcon metallic className="w-3 h-3" />
                  <span>TikTok</span>
                </button>
              </div>
              {socialNotice && (
                <p className="mt-2 text-xs text-[#E6B8C7]">{socialNotice}</p>
              )}
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.22em] text-[#E6B8C7] font-semibold">
              Shop Categories
            </h4>
            <ul className="space-y-2 text-sm">
              {CLOTHING_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() =>
                      navigate({ view: 'shop', category: cat.slug, collection: 'all' })
                    }
                    className="text-[#FAF6F2]/85 hover:text-[#E6B8C7] transition-colors cursor-pointer text-left"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections & Pages */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.22em] text-[#E6B8C7] font-semibold">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              {COLLECTIONS.map((col) => (
                <li key={col.slug}>
                  <button
                    type="button"
                    onClick={() => navigate({ view: 'collections', focus: col.slug })}
                    className="text-[#FAF6F2]/85 hover:text-[#E6B8C7] transition-colors cursor-pointer text-left"
                  >
                    {col.title}
                  </button>
                </li>
              ))}
              <li className="pt-1">
                <button
                  type="button"
                  onClick={() => navigate({ view: 'lookbook' })}
                  className="text-[#E6B8C7] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  Campaign Lookbook
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigate({ view: 'about' })}
                  className="text-[#E6B8C7] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.22em] text-[#E6B8C7] font-semibold">
              Newsletter
            </h4>
            <p className="text-xs text-[#FAF6F2]/80 leading-relaxed">
              Early access to numbered drops, lookbook zines &amp; studio pop-up invites.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2.5">
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder={subscribedEmail || 'you@atelier.com'}
                className="w-full px-3.5 py-2.5 rounded-full bg-[#FAF6F2] border border-[#D8DFE8] text-sm text-[#000000] placeholder:text-[#49332E]/45 focus:outline-none focus:border-[#E6B8C7]"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-chrome-silver text-xs font-semibold uppercase tracking-[0.18em] transition-all cursor-pointer"
              >
                {subscribedEmail ? 'Update Subscription' : 'Subscribe'}
              </button>
            </form>
            {statusMessage && (
              <p className="text-xs text-[#E6B8C7]">{statusMessage}</p>
            )}
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#D8DFE8]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF6F2]/75">
          <p>© {new Date().getFullYear()} Clishq Independent Fashion Label.</p>
          <div className="flex items-center gap-4">
            <span>Complimentary shipping over ₹1,499</span>
            <span>·</span>
            <span>30-Day Atelier Returns</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
