import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/Button';

// Newsletter — centered, two-col name + email, matches Magnolia's "Join our Newsletter"
const Newsletter = () => {
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks, ${form.firstName}! We'll be in touch soon.`);
    setForm({ firstName: '', lastName: '', email: '' });
  };

  const inputClass =
    'w-full border border-[#00211a] rounded-sm h-[38px] px-3 text-sm font-["Lato"] uppercase tracking-wider text-[#00211a] placeholder:text-[#451f13] placeholder:normal-case placeholder:tracking-normal bg-white outline-none focus:border-2 focus:border-[#00211a] transition-all';

  return (
    <section className="py-28 bg-[#fdf8f3]">
      <div className="max-w-xl mx-auto px-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-['Cormorant_Garamond'] text-[48px] font-semibold text-[#00211a] leading-tight mb-4">
            Join Our Newsletter
          </h2>
          <p className="text-[#4d2a05] font-['Jost'] text-base mb-10 leading-relaxed">
            Get the freshest Bakeaholic updates and offers right to your inbox!
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex gap-3">
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                placeholder="First Name"
                className={inputClass}
                required
              />
              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                className={inputClass}
              />
            </div>

            <div className="relative">
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email address"
                className={`${inputClass} pr-12 normal-case tracking-normal`}
                required
              />
              <button
                type="submit"
                className="absolute right-0 top-0 h-full px-3 text-[#00211a] hover:text-[#b32e4e] transition-colors"
                aria-label="Subscribe"
              >
                →
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
