// Replace with your own image, e.g. import bg from '../../assets/services-bg.jpg';
const bgImage =
    'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1600&q=60';

// Shared wrapper for all icons
const Icon = ({ children }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-14 w-14"
        aria-hidden="true"
    >
        {children}
    </svg>
);

const services = [
    {
        title: 'Breach of Contract',
        text: 'We help clients enforce agreements and recover damages when the other party fails to meet their contractual obligations.',
        // Document with an X
        icon: (
            <Icon>
                <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                <path d="M14 3v5h5" />
                <path d="M9.5 12.5l5 5M14.5 12.5l-5 5" />
            </Icon>
        ),
    },
    {
        title: 'Civil Defense',
        text: 'We defend individuals and businesses against civil claims, protecting your rights and your finances at every stage.',
        // Shield with check
        icon: (
            <Icon>
                <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z" />
                <path d="M9 12l2 2 4-4" />
            </Icon>
        ),
    },
    {
        title: 'General Negligence',
        text: 'When carelessness causes harm, we hold the responsible party accountable and fight for the compensation you deserve.',
        // Warning triangle
        icon: (
            <Icon>
                <path d="M12 3.5l9.5 16.5h-19z" />
                <path d="M12 10v4" />
                <path d="M12 17h.01" />
            </Icon>
        ),
    },
    {
        title: 'Personal Injury',
        text: 'We represent people injured through the fault of others, guiding them from medical bills to a fair settlement or verdict.',
        // Bandage
        icon: (
            <Icon>
                <rect x="2" y="8.5" width="20" height="7" rx="3.5" transform="rotate(-45 12 12)" />
                <path d="M10.5 10.5h.01M13.5 13.5h.01M10.5 13.5h.01M13.5 10.5h.01" />
            </Icon>
        ),
    },
    {
        title: 'Professional Malpractice',
        text: 'We handle claims against professionals whose negligent advice or services caused you financial or personal harm.',
        // Briefcase with exclamation
        icon: (
            <Icon>
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
                <path d="M12 11v3" />
                <path d="M12 17h.01" />
            </Icon>
        ),
    },
    {
        title: 'Subrogation',
        text: 'We help insurers recover claim payments from the parties responsible for the loss, efficiently and with clear results.',
        // Two arrows swapping direction
        icon: (
            <Icon>
                <path d="M17 3l4 4-4 4" />
                <path d="M21 7H8" />
                <path d="M7 21l-4-4 4-4" />
                <path d="M3 17h13" />
            </Icon>
        ),
    },
];

const Practices = () => {
    return (
        <section className="bg-white">
            <div className="px-5 pb-8 md:pb-16 lg:pb-20 pt-5">
                <div className="mx-auto max-w-4xl text-center">
                    {/* Heading */}
                    <h2 className="text-4xl font-bold leading-[1.05] tracking-tight text-[#3d405b] sm:text-4xl md:text-5xl">
                        Boutique Law, built on Personal Service.
                    </h2>

                    {/* Text */}
                    <div className="mx-auto mt-8 max-w-3xl space-y-4 text-md md:text-xl leading-relaxed text-[#3d405b] sm:text-base md:text-lg">
                        <p>
                            The Law Offices of Thomas W. Harrity, L.L.C. was founded in January 2003 by
                            Thomas W. Harrity. Before founding his own firm, Mr. Harrity practiced in private law firms and
                            served as claims litigation counsel for State Firm. Our mission is to furnish superior legal service to clients personally and directly, without the overhead and rigid hierarchy of large law firms.
                        </p>
                    </div>

                    {/* Button */}
                    <a
                        href="#about"
                        className="btn mt-8 border-none bg-[#fed9b7] px-8 text-base font-bold uppercase text-[#3d405b] shadow-lg hover:bg-[#f3c59a]"
                    >
                        About Us
                    </a>
                </div>
            </div>
            <div className="px-4 pb-5 sm:px-6 lg:px-10">
                <div className="relative isolate mx-auto overflow-hidden rounded-3xl">
                    {/* Background image + #3d405b color overlay */}
                    <img
                        src={bgImage}
                        alt=""
                        className="absolute inset-0 -z-20 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 -z-10 bg-[#3d405b]/90"></div>

                    <div className="px-5 py-12 sm:px-8 md:px-10 lg:px-14 lg:py-16">
                        {/* Heading */}
                        <div className="mx-auto max-w-3xl text-center">
                            <h2 className="text-4xl font-bold text-white sm:text-5xl lg:text-6xl">
                                Our <span className="text-[#fed9b7]">Practice</span> Areas
                            </h2>
                            <p className="mt-4 text-md md:text-xl leading-relaxed text-white sm:text-base">
                                Comprehensive legal services backed by experience, dedication, and a commitment to achieving the best possible outcomes for our clients.
                            </p>
                        </div>

                        {/* Cards: 1 column on mobile, 2 columns from tablet up */}
                        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:gap-6">
                            {services.map((service) => (
                                <div
                                    key={service.title}
                                    className="group flex flex-col items-start rounded-2xl border border-[#fed9b7] p-6 text-white transition-colors duration-300 hover:bg-[#fed9b7] hover:text-[#3d405b] sm:p-8"
                                >
                                    <div className="text-[#fed9b7] transition-colors duration-300 group-hover:text-[#3d405b]">
                                        {service.icon}
                                    </div>

                                    <h3 className="mt-4 text-2xl font-semibold">{service.title}</h3>

                                    <p className="mt-2 flex-1 text-sm leading-relaxed sm:text-base">
                                        {service.text}
                                    </p>

                                    <a
                                        href="#"
                                        className="btn btn-sm mt-5 border-none bg-[#3d405b] px-5 text-white hover:bg-[#2f3147]"
                                    >
                                        Learn More
                                    </a>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Practices;