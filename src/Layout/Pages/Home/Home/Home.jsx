import Banner from '../Banner/Banner';
import Practices from '../Practices/Practices';
import Profile from '../Profile/Profile';
import TrustStats from '../TrustStats/TrustStats';
// import AppointmentForm from '../AppointmentForm/AppointmentForm';
import Awards from '../Awards/Awards';
import Reviews from '../Reviews/Reviews';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <Awards></Awards>
            <Practices></Practices>
            <Profile></Profile>
            <TrustStats></TrustStats>
            <Reviews></Reviews>
            {/* <AppointmentForm></AppointmentForm> */}
        </div>
    );
};

export default Home;