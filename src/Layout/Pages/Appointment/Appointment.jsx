'use client';

import { useState } from 'react';
import img from '../../../assets/appointment.png';
/*
  Appointment: React + Tailwind + daisyUI (btn)
  Set `bgImage` to your law-related photo (gavel, scales of justice, law books).
  If it is empty or fails to load, the dark navy gradient shows instead.
*/

const field =
    'w-full rounded-md border-0 bg-white/10 px-4 py-3.5 text-[15px] text-white placeholder-white/45 outline-none transition duration-300 focus:bg-white/[0.16] focus:shadow-[0_0_0_3px_rgba(255,255,255,0.18)]';

const label = 'mb-2 block text-sm font-medium text-white/80';

const Appointment = ({
    bgImage = img,
    subheading = 'Share a few details and we will get back to you shortly.',
    onSubmit
}) => {
    const [values, setValues] = useState({ name: '', phone: '', email: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error

    const handleChange = e => setValues(v => ({ ...v, [e.target.name]: e.target.value }));

    const handleSubmit = async e => {
        e.preventDefault();
        setStatus('sending');
        try {
            if (onSubmit) await onSubmit(values);
            setStatus('sent');
            setValues({ name: '', phone: '', email: '', message: '' });
        } catch (_) {
            setStatus('error');
        }
    };

    return (
        <section
            className="relative isolate w-full overflow-hidden bg-[#3d405b] bg-cover bg-center px-4 py-28 md:px-6 md:py-40"
            style={bgImage ? { backgroundImage: `url(${bgImage})` } : undefined}
        >
            {/* navy overlay keeps the photo calm and the form readable */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#3d405b]/75 via-[#3d405b]/55 to-[#3d405b]/15" />

            <div className="mx-auto w-full max-w-lg">
                <div className="text-center">
                    <h2 className="text-4xl md:text-5xl font-semibold text-white">Book an <span className='text-[#fed9b7]'>Appointment</span></h2>
                    {subheading && <p className="mx-auto mt-3 max-w-md text-md md:text-xl leading-relaxed text-white">{subheading}</p>}
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mt-8 rounded-lg bg-[#3d405b]/25 p-6 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] backdrop-blur-md sm:mt-10 sm:p-9"
                >
                    <div className="space-y-5">
                        <div>
                            <label htmlFor="name" className={label}>
                                Full name
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                autoComplete="name"
                                placeholder="Your name"
                                value={values.name}
                                onChange={handleChange}
                                className={field}
                            />
                        </div>

                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                            <div>
                                <label htmlFor="phone" className={label}>
                                    Phone number
                                </label>
                                <input
                                    id="phone"
                                    name="phone"
                                    type="tel"
                                    required
                                    autoComplete="tel"
                                    placeholder="Your phone number"
                                    value={values.phone}
                                    onChange={handleChange}
                                    className={field}
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className={label}>
                                    Email address
                                </label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder="you@example.com"
                                    value={values.email}
                                    onChange={handleChange}
                                    className={field}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="message" className={label}>
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows={4}
                                required
                                placeholder="Tell us briefly how we can help"
                                value={values.message}
                                onChange={handleChange}
                                className={`${field} min-h-[120px] resize-y`}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={status === 'sending'}
                        className="btn mt-7 h-12 min-h-12 w-full rounded-md border-0 bg-[#3d405b] text-[15px] font-medium normal-case text-white shadow-lg shadow-[#3d405b]/40 transition duration-300 hover:-translate-y-0.5 hover:bg-[#3d405b]hover:shadow-xl active:translate-y-0 disabled:bg-[#3d405b] disabled:text-white/60"
                    >
                        {status === 'sending' ? 'Sending...' : 'Submit request'}
                    </button>

                    <div role="status" aria-live="polite">
                        {status === 'sent' && (
                            <p className="mt-4 text-center text-sm text-white/75">Thank you! We will contact you shortly.</p>
                        )}
                        {status === 'error' && (
                            <p className="mt-4 text-center text-sm text-white/75">Something went wrong. Please try again.</p>
                        )}
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Appointment;