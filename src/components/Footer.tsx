import { Link } from 'react-router-dom';
import { Phone, Mail, Linkedin, FlaskConical, Globe, FileText } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-brand-charcoal text-slate-400 pt-20 pb-8 border-t-8 border-brand-red">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-16">

                    {/* Company Info */}
                    <div className="lg:col-span-4">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-brand-red flex items-center justify-center text-white font-black text-xl">
                                C
                            </div>
                            <span className="font-black text-2xl text-white tracking-tighter uppercase whitespace-nowrap">
                                Colourtex
                            </span>
                        </div>
                        <p className="text-sm leading-relaxed mb-8 max-w-sm">
                            India's leading export-driven dye technology manufacturer since 1967. Engineering precise color chemistries for the global textile industry.
                        </p>

                        <div className="flex flex-col gap-4 text-sm font-bold">
                            <a href="tel:+912612890122" className="flex items-center gap-3 hover:text-white transition-colors">
                                <Phone size={16} className="text-brand-red" /> +91 261 2890122
                            </a>
                            <a href="mailto:info@colourtex.co.in" className="flex items-center gap-3 hover:text-white transition-colors">
                                <Mail size={16} className="text-brand-red" /> info@colourtex.co.in
                            </a>
                        </div>
                    </div>

                    {/* Products & Systems */}
                    <div className="lg:col-span-3">
                        <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-6 border-b border-white/10 pb-2">Products & Systems</h3>
                        <ul className="flex flex-col gap-3 text-sm">
                            <li><Link to="/products" className="hover:text-brand-red transition-colors flex justify-between group"><span>Reactive Dyes</span> <span className="text-white/20 group-hover:text-brand-red">&rarr;</span></Link></li>
                            <li><Link to="/products" className="hover:text-brand-red transition-colors flex justify-between group"><span>Disperse Dyes</span> <span className="text-white/20 group-hover:text-brand-red">&rarr;</span></Link></li>
                            <li><Link to="/products" className="hover:text-brand-red transition-colors flex justify-between group"><span>Acid Dyes</span> <span className="text-white/20 group-hover:text-brand-red">&rarr;</span></Link></li>
                            <li><Link to="/products" className="hover:text-brand-red transition-colors flex justify-between group"><span>Basic Dyes</span> <span className="text-white/20 group-hover:text-brand-red">&rarr;</span></Link></li>
                            <li><Link to="/products" className="hover:text-brand-red transition-colors flex justify-between group"><span>Textile Auxiliaries</span> <span className="text-white/20 group-hover:text-brand-red">&rarr;</span></Link></li>
                            <li><Link to="/products" className="hover:text-brand-red transition-colors flex justify-between group"><span>Leather Auxiliaries</span> <span className="text-white/20 group-hover:text-brand-red">&rarr;</span></Link></li>
                        </ul>
                    </div>

                    {/* Infrastructure & Technical */}
                    <div className="lg:col-span-2">
                        <h3 className="text-white font-bold text-sm uppercase tracking-widest mb-6 border-b border-white/10 pb-2">Authority</h3>
                        <ul className="flex flex-col gap-3 text-sm">
                            <li><Link to="/about" className="hover:text-white transition-colors flex gap-2 items-center"><FlaskConical size={14} /> R&D Labs</Link></li>
                            <li><Link to="/about" className="hover:text-white transition-colors flex gap-2 items-center"><Globe size={14} /> Global Network</Link></li>
                            <li><Link to="/about" className="hover:text-white transition-colors flex gap-2 items-center"><FileText size={14} /> Accreditations</Link></li>
                            <li><Link to="/about" className="hover:text-white transition-colors mt-2">Zero Liquid Discharge</Link></li>
                            <li><Link to="/about" className="hover:text-white transition-colors">ZDHC Conformance</Link></li>
                        </ul>
                    </div>

                    {/* Download Hub */}
                    <div className="lg:col-span-3 bg-slate-900 border border-slate-800 p-6 flex flex-col items-start h-min">
                        <h3 className="text-white font-bold text-sm mb-2 flex items-center gap-2">
                            <FileText size={16} className="text-brand-red" /> Documentation Portal
                        </h3>
                        <p className="text-xs mb-6 text-slate-500">Access Technical Data Sheets (TDS) and Material Safety Data Sheets (SDS) for all active formulations.</p>
                        <button className="w-full industrial-button py-3 text-xs flex justify-center items-center gap-2">
                            Access Document Center
                        </button>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-widest">
                    <p className="text-slate-500">&copy; {new Date().getFullYear()} COLOURTEX INDUSTRIES PVT. LTD.</p>
                    <div className="flex gap-6 text-slate-600">
                        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
                            <Linkedin size={16} /> LinkedIn
                        </a>
                        <Link to="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
