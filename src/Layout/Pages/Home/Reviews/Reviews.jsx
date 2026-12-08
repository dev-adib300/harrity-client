const reviews = [
    {
        name: 'Marnus Stephen',
        text: 'We had a great time collaborating with the team. They have my highest recommendation!',
        photo: 'https://i.pravatar.cc/150?img=12', // replace with your client photo
    },
    {
        name: 'Andrew Jettpace',
        text: "The team drastically improved our product's user experience and increased our business outreach.",
        photo: 'https://i.pravatar.cc/150?img=33',
    },
    {
        name: 'Stacy Stone',
        text: 'I absolutely loved working with the team. Complete experts at what they do!',
        photo: 'https://i.pravatar.cc/150?img=47',
    },
];

const QuoteIcon = () => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-7 w-7 shrink-0 text-[#3d405b]"
        aria-hidden="true"
    >
        <path d="M9.5 5C6.5 6 4 8.9 4 12.5V19h6.5v-6.5H7c0-2 1-3.6 3-4.5zm10 0c-3 1-5.5 3.9-5.5 7.5V19h6.5v-6.5H17c0-2 1-3.6 3-4.5z" />
    </svg>
);

const Reviews = () => {
    return (
        <section className="relative overflow-hidden bg-white px-5 py-10 md:py-30">
            {/* Curved peach shape behind the cards (desktop only) */}
            <div className="absolute -bottom-48 -right-40 hidden h-[140%] w-[60%] rounded-full bg-gradient-to-br from-[#fed9b7]/40 to-[#fed9b7] lg:block"></div>

            <div className="relative mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
                {/* Left: text */}
                <div>
                    <h2 className="text-3xl font-bold leading-tight text-[#3d405b] sm:text-4xl md:text-5xl">
                        Read what our clients love about us
                    </h2>

                    <div className="mt-6 max-w-lg space-y-3 text-sm leading-relaxed text-[#3d405b] sm:text-base">
                        <p>
                            Individuals and businesses trust us to guide them through complex
                            legal matters with clarity and care.
                        </p>
                        <p>
                            We have helped clients across Pennsylvania and New Jersey reach
                            results they can rely on.
                        </p>
                    </div>

                    <a
                        href="#stories"
                        className="btn mt-8 border-none bg-[#3d405b] px-8 text-base font-bold text-white hover:bg-[#2f3147]"
                    >
                        Read our success stories
                    </a>
                </div>

                {/* Right: review cards (peach panel on mobile/tablet, transparent on desktop) */}
                <div className="space-y-4 rounded-3xl bg-[#fed9b7] p-4 sm:p-6 lg:space-y-5 lg:bg-transparent lg:p-0">
                    {reviews.map((review) => (
                        <div
                            key={review.name}
                            className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-lg sm:gap-5 sm:p-6"
                        >
                            <img
                                src={review.photo}
                                alt={review.name}
                                className="h-14 w-14 shrink-0 rounded-full object-cover sm:h-16 sm:w-16"
                            />

                            <div className="flex min-w-0 flex-1 gap-3">
                                <QuoteIcon />
                                <div className="flex-1">
                                    <p className="text-sm italic leading-relaxed text-[#3d405b] sm:text-base">
                                        {review.text}
                                    </p>
                                    <p className="mt-3 text-right text-sm font-semibold text-[#3d405b]">
                                        - {review.name}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Reviews;