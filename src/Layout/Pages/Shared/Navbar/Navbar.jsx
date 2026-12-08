import { MdOutlineMenuOpen } from "react-icons/md";
import logo from '../../../../assets/logo.png';
import { Link } from "react-router-dom";

const subList = <>
    <li><Link to='/'>Breach of Contract</Link></li>
    <li><Link to='/'>Civil Defense</Link></li>
    <li><Link to='/'>General Negligance</Link></li>
    <li><Link to='/'>Personal Injury</Link></li>
    <li><Link to='/'>Subrogation</Link></li>
    <li><Link to='/'>Professional Malpractice</Link></li>
</>

const Navbar = () => {
    return (
        <div>
            <div class="navbar fixed top-0 left-0 right-0 z-50 text-white bg-[#3d405b]/50 p-3 md:p-5 text-md md:text-xl">
                <div class="navbar-start">
                    <div class="dropdown">
                        <div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
                            <MdOutlineMenuOpen className="text-2xl text-white" />
                        </div>
                        <ul
                            tabindex="-1"
                            class="menu menu-sm dropdown-content rounded-box z-1 mt-3 bg-[#3d405b] p-2 shadow">
                            <li><Link to='/'>Home</Link></li>
                            <li><Link to='/about'>About</Link></li>
                            <li>
                                <a>Services</a>
                                <ul class="p-2">
                                    {subList}
                                </ul>
                            </li>
                            <li><Link to='/'>Resources</Link></li>
                            <li><Link to='/appointment'>Contact</Link></li>
                        </ul>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                        <Link to='/'><img src={logo} alt="Logo" className="w-25 md:w-30" /></Link>
                        <h5>Harrity Law</h5>
                    </div>
                </div>
                <div class="navbar-center hidden lg:flex">
                    <ul class="menu menu-horizontal px-1 text-md md:text-xl">
                        <li><Link to='/'>Home</Link></li>
                        <li><Link to='/about'>About</Link></li>
                        <li>
                            <details>
                                <summary>Services</summary>
                                <ul class="p-2 z-1 bg-[#3d405b]">
                                    {subList}
                                </ul>
                            </details>
                        </li>
                        <li><Link to='/'>Resources</Link></li>
                        <li><Link to='/appointment'>Contact</Link></li>
                    </ul>
                </div>
                <div class="navbar-end">
                    <Link to='/appointment'>
                        <a
                            className="hidden sm:inline-flex btn border-none bg-[#fed9b7] px-8 text-base font-bold uppercase text-[#3d405b] hover:bg-[#f3c59a] sm:w-auto"
                        >
                            Appointment
                        </a>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Navbar;