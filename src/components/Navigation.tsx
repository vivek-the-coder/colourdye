import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Search, Globe, FlaskConical, Factory, FileText, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navigation = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const closeMenu = () => {
        setMobileMenuOpen(false);
        setActiveDropdown(null);
    };

    // Mega Menu Architecture
    const menuStructure = {
        products: {
            name: 'Products & Systems',
            path: '/products',
            columns: [
                {
                    title: 'Dye Technologies',
                    links: ['Reactive Dyes (Cellulosics)', 'Disperse Dyes (Polyester)', 'Acid Dyes (Polyamide, Wool, Silk)', 'Basic Dyes (Acrylic)', 'Leather Dyes', 'Non-Textile Dyes']
                },
                {
                    title: 'Specialty Chemicals',
                    links: ['Pretreatment Chemicals', 'Dyeing Auxiliaries', 'Printing Thickeners', 'Finishing Agents', 'Digital Printing Inks', 'Pigment Emulsions']
                }
            ]
        },
        technical: {
            name: 'Technical Authority',
            path: '/technical',
            links: [
                { icon: <FlaskConical size={18} />, title: 'R&D Laboratories', desc: 'NABL-accredited formulation & shade matching.' },
                { icon: <Factory size={18} />, title: 'Continuous Dyeing Range', desc: 'Simulated industrial bulk validation.' },
                { icon: <FileText size={18} />, title: 'Documentation Portal', desc: 'Secure TDS & MSDS download center.' }
            ]
        },
        infrastructure: {
            name: 'Infrastructure & ESG',
            path: '/infrastructure',
            links: [
                { icon: <Factory size={18} />, title: 'Manufacturing Backbone', desc: '50,000+ MT capacity across 6 facilities.' },
                { icon: <Globe size={18} />, title: 'Global Export Network', desc: 'Servicing 80+ countries worldwide.' },
                { icon: <Leaf size={18} />, title: 'Compliance & ZLD', desc: 'ZDHC MRSL V3.1 & Zero Liquid Discharge.' }
            ]
        }
    };

    return (
        <header
            className={`fixed w-full top-0 z-50 transition-all duration-300 border-b ${isScrolled ? 'bg-white border-slate-200 shadow-sm py-2' : 'bg-brand-charcoal border-white/10 py-3 lg:py-4'}`}
        >
            <div className="max-w-[1400px] mx-auto px-4 lg:px-12">
                <div className="flex justify-between items-center">

                    {/* Industrial Logo */}
                    <Link to="/" className="flex items-center gap-3 group relative z-50" onClick={closeMenu}>
                        <div className={`w-12 h-12 flex items-center justify-center font-black text-2xl transition-colors ${isScrolled ? 'bg-brand-red text-white' : 'bg-brand-red text-white'}`}>
                            C
                        </div>
                        <div className="flex flex-col">
                            <span className={`font-black text-3xl tracking-tighter uppercase transition-colors ${isScrolled ? 'text-brand-charcoal' : 'text-white'}`}>
                                COLOURTEX
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Mega Navigation */}
                    <nav className="hidden xl:flex items-center gap-8 h-full">

                        {/* Products Dropdown */}
                        <div
                            className="relative h-full flex items-center group"
                            onMouseEnter={() => setActiveDropdown('products')}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button className={`flex items-center gap-1 font-bold text-sm uppercase tracking-widest transition-colors py-4 ${isScrolled ? 'text-brand-steel hover:text-brand-red' : 'text-slate-300 hover:text-white'}`}>
                                {menuStructure.products.name}
                                <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'products' ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Mega Panel */}
                            {activeDropdown === 'products' && (
                                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] bg-white border border-slate-200 shadow-2xl p-8 grid grid-cols-2 gap-8">
                                    {menuStructure.products.columns.map((col, idx) => (
                                        <div key={idx}>
                                            <h4 className="text-brand-charcoal font-bold border-b border-brand-red pb-2 mb-4 uppercase tracking-widest text-xs">{col.title}</h4>
                                            <ul className="space-y-3">
                                                {col.links.map(link => (
                                                    <li key={link}>
                                                        <Link to="/products" className="text-brand-steel hover:text-brand-red text-sm font-medium transition-colors">{link}</Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Technical Dropdown */}
                        <div
                            className="relative h-full flex items-center group"
                            onMouseEnter={() => setActiveDropdown('technical')}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button className={`flex items-center gap-1 font-bold text-sm uppercase tracking-widest transition-colors py-4 ${isScrolled ? 'text-brand-steel hover:text-brand-red' : 'text-slate-300 hover:text-white'}`}>
                                {menuStructure.technical.name}
                                <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'technical' ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Panel */}
                            {activeDropdown === 'technical' && (
                                <div className="absolute top-full left-1/2 -translate-x-1/2 w-[400px] bg-white border border-slate-200 shadow-2xl p-4">
                                    <div className="space-y-2">
                                        {menuStructure.technical.links.map((link, idx) => (
                                            <Link to="/products" key={idx} className="flex gap-4 p-4 hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group/item">
                                                <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center group-hover/item:bg-brand-red group-hover/item:text-white transition-colors text-brand-charcoal">
                                                    {link.icon}
                                                </div>
                                                <div>
                                                    <div className="text-brand-charcoal font-bold text-sm mb-1">{link.title}</div>
                                                    <div className="text-brand-steel text-xs">{link.desc}</div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Infrastructure Dropdown */}
                        <div
                            className="relative h-full flex items-center group"
                            onMouseEnter={() => setActiveDropdown('infra')}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button className={`flex items-center gap-1 font-bold text-sm uppercase tracking-widest transition-colors py-4 ${isScrolled ? 'text-brand-steel hover:text-brand-red' : 'text-slate-300 hover:text-white'}`}>
                                {menuStructure.infrastructure.name}
                                <ChevronDown size={14} className={`transition-transform ${activeDropdown === 'infra' ? 'rotate-180' : ''}`} />
                            </button>

                            {/* Panel */}
                            {activeDropdown === 'infra' && (
                                <div className="absolute top-full right-0 w-[400px] bg-white border border-slate-200 shadow-2xl p-4">
                                    <div className="space-y-2">
                                        {menuStructure.infrastructure.links.map((link, idx) => (
                                            <Link to="/about" key={idx} className="flex gap-4 p-4 hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group/item">
                                                <div className="w-10 h-10 bg-slate-100 rounded flex items-center justify-center group-hover/item:bg-brand-red group-hover/item:text-white transition-colors text-brand-charcoal">
                                                    {link.icon}
                                                </div>
                                                <div>
                                                    <div className="text-brand-charcoal font-bold text-sm mb-1">{link.title}</div>
                                                    <div className="text-brand-steel text-xs">{link.desc}</div>
                                                </div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Direct Link */}
                        <Link to="/about" className={`font-bold text-sm uppercase tracking-widest transition-colors py-4 ${isScrolled ? 'text-brand-steel hover:text-brand-red' : 'text-slate-300 hover:text-white'}`}>
                            About Us
                        </Link>
                    </nav>

                    {/* Actions */}
                    <div className="hidden xl:flex items-center gap-6">
                        <button className={`${isScrolled ? 'text-brand-charcoal hover:text-brand-red' : 'text-white hover:text-brand-red'} transition-colors`}>
                            <Search size={20} />
                        </button>
                        <div className={`w-px h-8 ${isScrolled ? 'bg-slate-200' : 'bg-white/20'}`}></div>
                        <Link
                            to="/contact"
                            className={`px-6 py-3 text-sm font-bold uppercase tracking-widest transition-all border ${isScrolled
                                ? 'bg-brand-red text-white border-brand-red hover:bg-brand-darkRed'
                                : 'bg-transparent text-white border-white hover:bg-white hover:text-brand-charcoal'
                                }`}
                        >
                            Global Inquiry
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <button
                        className={`xl:hidden p-2 z-50 ${isScrolled || mobileMenuOpen ? 'text-brand-charcoal' : 'text-white'}`}
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="xl:hidden fixed inset-0 top-0 bg-white z-40 pt-20 px-4 overflow-y-auto pb-12 w-full h-screen">
                    <div className="flex flex-col gap-6">

                        <div className="border-b border-slate-200 pb-4">
                            <h3 className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4">Products & Systems</h3>
                            <div className="grid gap-3 pl-4">
                                <Link to="/products" onClick={closeMenu} className="text-brand-charcoal font-bold">Textile Dyes</Link>
                                <Link to="/products" onClick={closeMenu} className="text-brand-charcoal font-bold">Specialty Chemicals</Link>
                                <Link to="/products" onClick={closeMenu} className="text-brand-charcoal font-bold">Leather Divisions</Link>
                            </div>
                        </div>

                        <div className="border-b border-slate-200 pb-4">
                            <h3 className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4">Technical Authority</h3>
                            <div className="grid gap-3 pl-4">
                                <Link to="/products" onClick={closeMenu} className="text-brand-charcoal font-bold">R&D Laboratories</Link>
                                <Link to="/products" onClick={closeMenu} className="text-brand-charcoal font-bold">Documentation Portal</Link>
                            </div>
                        </div>

                        <div className="border-b border-slate-200 pb-4">
                            <h3 className="text-brand-red font-bold uppercase tracking-widest text-sm mb-4">Company</h3>
                            <div className="grid gap-3 pl-4">
                                <Link to="/about" onClick={closeMenu} className="text-brand-charcoal font-bold">Infrastructure & Scale</Link>
                                <Link to="/about" onClick={closeMenu} className="text-brand-charcoal font-bold">Compliance (ZDHC / REACH)</Link>
                                <Link to="/about" onClick={closeMenu} className="text-brand-charcoal font-bold">About Colourtex</Link>
                            </div>
                        </div>

                        <div className="mt-8 pt-4 border-t-4 border-brand-red">
                            <Link
                                to="/contact"
                                className="w-full block py-4 text-center bg-brand-charcoal text-white font-bold uppercase tracking-widest hover:bg-brand-red transition-colors"
                                onClick={closeMenu}
                            >
                                Submit Global Inquiry
                            </Link>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navigation;
