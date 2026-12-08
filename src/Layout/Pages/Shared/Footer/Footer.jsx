import { FaFacebook, FaXTwitter, FaYoutube  } from "react-icons/fa6";
import { BsInstagram } from "react-icons/bs";
import { FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
    return (
        <div className='py-5 md:py-10 bg-[#3d405b]'>
            <footer className="footer sm:footer-horizontal text-white px-10 pt-10 pb-5">
                <nav>
                    <h6 className="footer-title">Helpful Links</h6>
                    <a className="link link-hover">The Philadelphia Bar Association</a>
                </nav>
                <nav>
                    <h6 className="footer-title">Helpful Forms</h6>
                    <a className="link link-hover">Client Information Sheet</a>
                    <a className="link link-hover">HIPAA Authorization for Release of Information</a>
                    <a className="link link-hover">Legal Power of Attorney</a>
                    <a className="link link-hover">Verification Generic</a>
                    <a className="link link-hover">Verification Plaintiff Interrogatory Responses</a>
                    <a className="link link-hover">List of Health Care Providers</a>
                </nav>
                <nav>
                    <h6 className="footer-title">Firm</h6>
                    <a className="link link-hover">Contact Info.</a>
                    <a className="link link-hover">Verdicts and Settlements</a>
                    <a className="link link-hover">Firm History</a>
                    <a className="link link-hover">Privacy Policy</a>
                </nav>
            </footer>
            <footer className="footer sm:footer-horizontal footer-center text-white p-4">
                <aside>
                    <p>Harrity and Associates · One Liberty Place,1650 Market Street, Suite 3600, Philadelphia, PA 19103</p>
                    <p>Tel: (215) 236 2427 Fax: (215) 236 3771</p>
                    <p>Copyright © {new Date().getFullYear()} - All right reserved by Harrity Law</p>
                    <div className="flex text-2xl gap-4 mt-3">
                        <FaFacebook/>
                        <BsInstagram/>
                        <FaXTwitter/>
                        <FaLinkedinIn/>
                        <FaYoutube/>
                    </div>
                </aside>
            </footer>
        </div>
    );
};

export default Footer;