import LogoLoop from './LogoLoop';
import logo1 from '../../../../assets/awards/1m-harrity-web-143-t.png';
import logo2 from '../../../../assets/awards/2015-top40-pa-firm-harrity-143-t.png';
import logo3 from '../../../../assets/awards/images-removebg-preview.png';

const logos = [
    { src: logo1, alt: 'Company 1', href: 'https://company1.com' },
    { src: logo2, alt: 'Company 2', href: 'https://company2.com' },
    { src: logo3, alt: 'Company 3' }
];

const Awards = () => {
    return (
        <div className='bg-white'>
            <section className="py-6 md:py-10">
                <LogoLoop logos={logos} duration={25} logoHeight={100} gap={64} />
            </section>
        </div>
    );
};

export default Awards;