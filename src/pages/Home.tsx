import { ArrowRight, LayoutGrid } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div className="bg-brand-light min-h-screen text-brand-charcoal pt-[80px] lg:pt-[104px] xl:pt-[116px]">
            {/* SECTION 1 — Split Hero (Authentic Authority) */}
            <section className="grid grid-cols-1 lg:grid-cols-2 lg:min-h-[calc(100vh-104px)] xl:min-h-[calc(100vh-116px)] bg-white border-b border-brand-border">
                {/* Left: Copy & Metrics */}
                <div className="flex flex-col justify-center px-6 sm:px-12 lg:px-24 py-8 lg:py-0 order-last lg:order-first">
                    <div className="mb-6 lg:mb-12 mt-4 lg:mt-0">
                        <span className="text-[10px] sm:text-xs font-bold tracking-widest text-brand-steel uppercase bg-slate-100 px-3 py-1 border-l-2 border-brand-red">High-Capacity Export-Grade Systems</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-brand-charcoal mb-4 lg:mb-8 leading-[1.1] tracking-tight">
                        Precision Color Chemistry For Export.
                    </h1>

                    <p className="text-[15px] sm:text-[17px] font-medium text-brand-steel mb-8 lg:mb-12 max-w-xl leading-relaxed">
                        Serving global textile and industrial markets for decades. With state-of-the-art manufacturing infrastructure, Colourdye operates as the premier export-focused synthesis partner.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 mb-8 lg:mb-16 animate-fade-in">
                        <Link to="/contact" className="industrial-button flex items-center justify-center gap-2 w-full sm:w-auto">
                            Request Bulk Quote <ArrowRight size={18} />
                        </Link>
                        <button className="px-6 py-4 bg-transparent border border-brand-charcoal text-brand-charcoal font-bold tracking-wide transition-colors text-sm hover:bg-slate-50 flex items-center justify-center gap-2 w-full sm:w-auto">
                            Technical Documentation
                        </button>
                    </div>

                    {/* Proper Metrics Flex Container */}
                    <div className="grid grid-cols-2 lg:flex lg:flex-nowrap gap-4 lg:gap-12 pt-6 lg:pt-8 border-t border-brand-border">
                        {[
                            { val: 'Decades', label: 'Manufacturing Legacy' },
                            { val: 'High-Vol', label: 'Metric Ton Capacity' },
                            { val: 'Global', label: 'Export Presence' },
                            { val: '100%', label: 'Forward Integrated' }
                        ].map(m => (
                            <div key={m.label} className="group flex-shrink-0 bg-slate-50 lg:bg-transparent p-4 lg:p-0 border border-slate-200 lg:border-none">
                                <div className="text-2xl sm:text-3xl font-black text-brand-charcoal tracking-tight mb-1 group-hover:text-brand-red transition-colors">{m.val}</div>
                                <div className="text-[10px] sm:text-[11px] font-bold text-brand-steel uppercase tracking-widest leading-snug">{m.label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Structural Industrial Photography */}
                <div className="relative w-full h-[30vh] min-h-[220px] lg:min-h-0 lg:h-full bg-slate-100 order-first lg:order-last border-b border-brand-border lg:border-none">
                    {/* Close-up dyed yarn macro / precise industrial texture */}
                    <img src="/images/Sustainability-Environment.jpg" alt="Colourtex Facility Overview" className="absolute inset-0 w-full h-full object-cover" />
                </div>
            </section>

            {/* SECTION 2 — Authority & Scale (The Real Moat) */}
            <section className="py-24 bg-brand-light">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

                    <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
                        {/* Left: Authentic Lab Imagery */}
                        <div className="relative w-full overflow-hidden">
                            <img src="/images/Authority-Lab.jpg" alt="Industrial Chemistry Testing" className="w-full h-[300px] sm:h-[400px] lg:h-auto object-cover border border-brand-border shadow-sm grayscale hover:grayscale-0 transition-all duration-700" />
                        </div>

                        {/* Right: 3 Pillars */}
                        <div className="lg:py-12 mt-8 lg:mt-0">
                            <span className="text-brand-steel font-bold uppercase tracking-widest text-xs mb-4 block border-l-2 border-brand-red pl-3">Quality Validation</span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-brand-charcoal mb-4 lg:mb-6 tracking-tight">Technical Authority at Scale.</h2>
                            <p className="text-[15px] sm:text-[17px] font-medium text-brand-steel mb-10 lg:mb-12 leading-relaxed">
                                Colourdye R&D is constantly engaged in product and process development and optimization to achieve international legal compliance as well as stringent ecological specifications of brands and retailers.
                            </p>

                            <div className="space-y-6 lg:space-y-8">
                                {[
                                    { title: 'Leadership Vision', desc: 'Our people are our real assets; they are the future of Colourdye. Learn more about our capabilities.' },
                                    { title: 'Sustainability Commitment', desc: 'Together, we are making the world a better place to live. Learn more about our environmental initiatives.' },
                                    { title: 'Global Capability', desc: 'Read more about the company, management and its core values.' }
                                ].map((pillar, i) => (
                                    <div key={i} className="group bg-white lg:bg-transparent p-6 lg:p-0 border border-slate-200 lg:border-none shadow-sm lg:shadow-none">
                                        <h3 className="text-lg lg:text-[19px] font-black text-brand-charcoal tracking-tight mb-2 group-hover:text-brand-red transition-colors">{pillar.title}</h3>
                                        <p className="text-brand-steel font-medium text-[14px] sm:text-[15px] leading-relaxed">{pillar.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* SECTION 3 — Core Product Architecture */}
            <section className="bg-brand-charcoal py-24 text-white">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

                    <div className="mb-10 lg:mb-16 grid lg:grid-cols-2 justify-between items-end gap-6 lg:gap-12">
                        <div>
                            <span className="text-brand-red font-bold uppercase tracking-widest text-xs mb-4 block border-l-2 border-brand-red pl-3">Engineered Systems</span>
                            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 lg:mb-6 tracking-tight">Industrial Dye Technologies</h2>
                            <p className="text-[15px] sm:text-[17px] font-medium text-slate-400 max-w-xl leading-relaxed">
                                Comprehensive product range for Textile, Leather and Non-textile applications. Colouration solution for all types of fabrics.
                            </p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 lg:gap-6">
                        {[
                            { title: 'Aqueous Pigments', sub: 'Emulsion Systems', img: '/images/About-Us-CSR.jpg', tech: 'High-Fastness Pigment Systems' },
                            { title: 'Digital Architectures', sub: 'Strategic Alliance', img: '/images/Sustainability-Certification.jpg', tech: 'Digital Textile Print Formulations' },
                            { title: 'Reactive Systems', sub: 'Cellulosic Fibers', img: '/images/About-Us-Quality.jpg', tech: 'Deep Shade Reactive Dyeing' },
                            { title: 'Specialty Auxiliaries', sub: 'Textile Processing', img: '/images/Sustainability-OHS.jpg', tech: 'Precision Dyeing Chemistry' }
                        ].map(app => (
                            <Link to="/products" key={app.title} className="group flex flex-col sm:flex-row bg-slate-900 border border-slate-800 hover:border-brand-red transition-all overflow-hidden">
                                <div className="sm:w-2/5 h-32 sm:h-auto overflow-hidden relative border-b sm:border-b-0 sm:border-r border-slate-800">
                                    <div className="absolute inset-0 bg-cover bg-center opacity-40 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" style={{ backgroundImage: `url('${app.img}')` }}></div>
                                </div>
                                <div className="sm:w-3/5 p-6 lg:p-8 flex flex-col justify-center relative">
                                    <div className="text-brand-red font-bold uppercase tracking-widest text-[10px] sm:text-[11px] mb-2">{app.sub}</div>
                                    <h3 className="text-2xl sm:text-3xl font-black text-white mb-3 tracking-tight group-hover:text-brand-red transition-colors">{app.title}</h3>
                                    <p className="text-[14px] text-brand-steel font-medium mb-6 leading-relaxed border-l-2 border-slate-700 pl-3">{app.tech}</p>
                                    <div className="flex items-center text-xs font-bold uppercase tracking-widest text-brand-steel group-hover:text-white transition-colors gap-2 mt-auto">
                                        View Specifications <ArrowRight size={14} />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                </div>
            </section>

            {/* SECTION 4 — Manufacturing Backbone */}
            <section className="py-24 bg-white border-y border-brand-border">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
                    <span className="text-brand-steel font-semibold uppercase tracking-widest text-xs mb-4 block">Manufacturing Scale</span>
                    <h2 className="text-4xl lg:text-5xl font-bold mb-8 tracking-tight max-w-4xl mx-auto text-brand-charcoal">
                        Backward-Integrated Supply Security.
                    </h2>
                    <p className="text-[17px] text-brand-steel mb-16 max-w-3xl mx-auto leading-relaxed">
                        We don't rely on third-party supply chains. Colourdye commands the exact synthesis from essential intermediates to finished dyes, neutralizing global market volatilities for our partners.
                    </p>

                    <div className="grid md:grid-cols-3 gap-8 text-left">
                        {[
                            { val: 'Mass Scale', unit: 'Metric Tons', label: 'Annual Production Capacity' },
                            { val: 'Multiple', unit: 'Dedicated Facilities', label: 'Manufacturing Infrastructure' },
                            { val: '100%', unit: 'Process Control', label: 'Backward Integration' }
                        ].map(stat => (
                            <div key={stat.label} className="pt-8 border-t-2 border-slate-200">
                                <div className="text-brand-red font-semibold uppercase tracking-widest text-[11px] mb-4 flex items-center gap-2">
                                    <LayoutGrid size={14} /> {stat.label}
                                </div>
                                <div className="text-5xl font-bold tracking-tighter mb-2 text-brand-charcoal leading-none">{stat.val}</div>
                                <div className="text-brand-steel text-sm font-medium">{stat.unit}</div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* SECTION 5 — Compliance & Sustainability */}
            <section className="py-16 lg:py-24 border-y border-brand-border lg:border-none bg-white lg:bg-brand-charcoal text-brand-charcoal lg:text-white">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12">

                    <div className="mb-10 lg:mb-16">
                        <span className="text-brand-red font-bold uppercase tracking-widest text-xs mb-4 block border-l-2 border-brand-red pl-3">Global Standards</span>
                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 lg:mb-6 tracking-tight">Regulatory Compliance.</h2>
                        <p className="text-[15px] sm:text-[17px] font-medium text-slate-600 lg:text-slate-400 max-w-3xl leading-relaxed">
                            Management at Colourdye is fully committed to sustaining Environment and Nature. A dedicated environmental professional team at Colourdye has developed and implemented an active environmental management program.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                        {[
                            { title: 'Chemical Traceability', desc: 'Level 3 Conformance', img: '/images/ZDHC-oog5an97ewhompi9xv50h3t56mkcpkrcrtg9b0vg8w.png' },
                            { title: 'Eco Certification', desc: 'Global Standard', img: '/images/ECO-PASSPORT-LOGO-r68m0yq0u37oactna8j8htnjv8oh00ey6jg6w02zgg.png' },
                            { title: 'Sustainability Partner', desc: 'Traceable Config', img: '/images/BLUESIGN-oog5flujhfa5wmauz0c4muqq1u43c2gcsdeihlineo.png' },
                            { title: 'Organic Processing', desc: 'Global Organic Standard', img: '/images/gots-logo_web_2018-r4j1w5mztjauz4wc61kxhqdl3k4klr4z07cchxvr40.png' }
                        ].map(comp => (
                            <div key={comp.title} className="p-6 lg:p-8 bg-slate-50 lg:bg-slate-900 border border-slate-200 lg:border-slate-800 hover:border-brand-red transition-colors flex flex-row lg:flex-col items-center lg:items-start text-left gap-4 lg:gap-0 mt-2 lg:mt-0">
                                <div className="lg:mb-6 bg-white p-2 border border-slate-200 lg:border-none rounded shrink-0">
                                    <img src={comp.img} alt={comp.title} className="h-10 lg:h-10 w-auto object-contain" />
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-black lg:font-semibold text-brand-charcoal lg:text-white text-[17px] lg:text-[19px] tracking-tight mb-1 lg:mb-2">{comp.title}</h4>
                                    <p className="text-[10px] sm:text-[11px] text-brand-steel uppercase tracking-widest font-bold">{comp.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* SECTION 6 — Lead Generation Banner */}
            <section className="py-24 lg:py-32 bg-brand-light text-center border-b border-brand-border">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-4 lg:mb-6 tracking-tight text-brand-charcoal">Require Industrial Volumes?</h2>
                    <p className="text-[15px] sm:text-[17px] font-medium text-brand-steel mb-12 lg:mb-12 leading-relaxed px-4 sm:px-0">Connect directly with our technical sales division for bulk pricing, distributorship applications, or custom shade formulation.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto">
                        <Link to="/contact" className="industrial-button w-full sm:w-auto py-5 lg:py-4 px-10 text-[15px] shadow-md">
                            Submit Direct Inquiry
                        </Link>
                        <Link to="/contact" className="px-8 py-5 lg:py-4 bg-white border border-slate-300 text-brand-charcoal font-bold tracking-wide transition-colors text-[15px] hover:border-brand-charcoal w-full sm:w-auto shadow-sm flex items-center justify-center">
                            Apply as Distributor
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;
