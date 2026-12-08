import profile from '../../../../assets/attorney .jpeg';

const Profile = () => {
    return (
        <div className='px-5 md:px-20 py-5 md:py-20 text-[#3d405b] bg-white'>
            <h1 className="text-center text-4xl md:text-5xl font-bold mb-5 md:mb-10">
                Our Attorney
            </h1>
            <div className='block md:flex items-center'>
                <div className='w-3/4 md:w-1/4 mx-auto'>
                    <div className="card shadow-md">
                        <figure>
                            <img
                                src={profile}
                                alt="Attorney" />
                        </figure>
                        <div className="card-body">
                            <h2 className="text-center text-xl font-semibold">
                                Thomas W. Harrity
                            </h2>
                        </div>
                    </div>
                </div>
                <div className='ml-0 md:ml-10 mt-4 md:mt-0 w-full md:w-3/4'>
                    <p className='text-md md:text-xl'>Thomas W. Harrity is an accomplished trial attorney with over 30 years of experience in civil litigation, having handled thousands of legal matters throughout Pennsylvania and New Jersey. His extensive expertise includes personal injury, general liability, product and professional liability, property damage, subrogation, insurance defense, workers' compensation, breach of contract, consumer protection, employment and family law, and criminal defense. He has significant experience in major jury trials, representing both individuals and corporations in state and federal courts, as well as appellate practice before the Pennsylvania Superior Court and the U.S. Court of Appeals for the Third Circuit. His notable legal contributions include the published case Jamison v. Johnson, 762 A.2d 3 (2001).
                    </p>
                    <a
                        href="#about"
                        className="btn mt-4 md:mt-8 border-none bg-[#fed9b7] px-8 text-base font-bold uppercase text-[#3d405b] shadow-lg hover:bg-[#f3c59a]"
                    >
                        Attorney Profile
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Profile;