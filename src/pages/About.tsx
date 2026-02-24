import { Globe, MapPin, Factory, ShieldCheck, Leaf, FlaskConical, Award, Users } from 'lucide-react';

const About = () => {
    return (
        <div className="bg-slate-50 min-h-[calc(100vh-100px)] pt-[80px] lg:pt-[104px] xl:pt-[116px] pb-20">
            {/* Hero Section */}
            <div className="bg-brand-charcoal border-b-8 border-brand-red mb-16">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 sm:py-20 lg:py-24">
                    <div className="flex gap-4 items-center mb-4 sm:mb-6">
                        <span className="w-8 sm:w-12 h-1 bg-brand-red"></span>
                        <span className="text-brand-red font-bold uppercase tracking-widest text-xs sm:text-sm flex items-center gap-2">
                            Corporate Heritage
                        </span>
                    </div>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 uppercase tracking-tight">
                        Built for Global Scale.
                    </h1>
                    <p className="text-lg sm:text-xl text-slate-400 max-w-2xl leading-relaxed font-medium">
                        Colourdye operates one of the most advanced dyestuff manufacturing infrastructures globally. Backed by decades of relentless scaling, our production facilities serve the textile and leather chemistry sectors with unquestioned compliance.
                    </p>
                </div>
            </div>

            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
                {/* Legacy & Scale Section (WHITE) */}
                <div className="grid lg:grid-cols-2 gap-16 mb-24">
                    <div>
                        <h2 className="text-3xl font-black text-brand-charcoal mb-6 uppercase tracking-tight flex items-center gap-4">
                            <span className="w-2 h-8 bg-brand-red inline-block"></span>
                            Chairman's Message
                        </h2>
                        <h3 className="text-xl font-bold text-brand-charcoal mb-4">
                            Executive Leadership <br />
                            <span className="text-sm text-brand-steel uppercase tracking-widest">Board of Directors</span>
                        </h3>

                        <div className="space-y-6">
                            <div>
                                <h4 className="font-bold text-brand-charcoal uppercase tracking-widest text-xs mb-2 text-brand-red">Legacy</h4>
                                <p className="text-slate-600 leading-relaxed text-[15px] font-medium">
                                    We derive great satisfaction having steered this organization to its apex leadership in the industrial dyestuff sector. Today, our products serve as the definitive benchmark for industrial quality, consistency, and performance in global supply chains.
                                </p>
                            </div>

                            <div>
                                <h4 className="font-bold text-brand-charcoal uppercase tracking-widest text-xs mb-2 text-brand-red">Infrastructure</h4>
                                <p className="text-slate-600 leading-relaxed text-[15px] font-medium">
                                    Our five decades of sustained growth are rooted in prudent backward integration, relentless capacity expansion, and the development of a comprehensive, world-class manufacturing infrastructure.
                                </p>
                            </div>

                            <div>
                                <h4 className="font-bold text-brand-charcoal uppercase tracking-widest text-xs mb-2 text-brand-red">Vision</h4>
                                <p className="text-slate-600 leading-relaxed text-[15px] font-medium">
                                    Ecological commitments in dyestuff manufacture are paramount. We shall ensure strict compliance at every step, driven by our ultimate vision: to maintain Colourdye as an undisputed global market leader in textile and leather chemistry.
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-6 mt-8">
                            <div className="bg-slate-50 p-4 sm:p-6 border border-slate-200">
                                <Factory className="text-brand-red mb-3 sm:mb-4" size={32} />
                                <div className="text-2xl sm:text-3xl font-black text-brand-charcoal mb-1">Scale</div>
                                <div className="text-[10px] sm:text-xs font-bold text-brand-steel uppercase tracking-widest">Mega-Facilities</div>
                            </div>
                            <div className="bg-slate-50 p-4 sm:p-6 border border-slate-200">
                                <Users className="text-brand-red mb-3 sm:mb-4" size={32} />
                                <div className="text-2xl sm:text-3xl font-black text-brand-charcoal mb-1">Global</div>
                                <div className="text-[10px] sm:text-xs font-bold text-brand-steel uppercase tracking-widest">Technical Workforce</div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col h-full justify-center">
                        {/* Real industrial plant image from Colourtex */}
                        <div className="relative border-4 border-slate-200 shadow-sm bg-slate-50 overflow-hidden w-full aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:flex-1">
                            <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop" alt="Executive Leadership" className="absolute inset-0 w-full h-full object-cover grayscale contrast-125 bg-slate-100 p-4" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-white py-16 sm:py-20 border-y border-slate-200">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
                    {/* Integration of True Corporate Overview and Vision/Mission (LIGHT GREY CONTEXT) */}
                    <div className="grid lg:grid-cols-2 gap-16">
                        <div className="order-2 lg:order-1 relative">
                            <div className="w-full h-[300px] sm:h-[500px] bg-[url('https://images.unsplash.com/photo-1613665813446-82a78c468a1d?q=80&w=2058&auto=format&fit=crop')] bg-cover bg-center grayscale contrast-125 border-4 border-slate-100 shadow-sm"></div>
                        </div>
                        <div className="order-1 lg:order-2">
                            <h2 className="text-2xl sm:text-3xl font-black text-brand-charcoal mb-4 sm:mb-6 uppercase tracking-tight flex items-center gap-3 sm:gap-4">
                                <span className="w-2 h-6 sm:h-8 bg-brand-red inline-block"></span>
                                Company Overview
                            </h2>
                            <p className="text-slate-600 leading-relaxed text-[15px] mb-4 sm:mb-6 font-medium">
                                Founded on principles of chemical precision and export scale, Colourdye commenced dyestuff manufacturing by prioritizing backward integration. Today, our manufacturing capabilities represent the apex of industrial chemistry processing.
                            </p>
                            <p className="text-slate-600 leading-relaxed text-[15px] mb-6 font-medium">
                                Colourdye owes its immense strength to its foundational infrastructure, featuring captive surface water reservoirs, co-generation turbines, dedicated landfill sites, and formidable supply chain independence established over decades of excellence.
                            </p>

                            <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mt-8 sm:mt-12">
                                <div className="bg-brand-charcoal p-6 border-l-4 border-brand-red text-white shadow-md">
                                    <h3 className="font-black text-xl mb-2 tracking-tight">Our Vision</h3>
                                    <p className="text-[15px] text-slate-300 leading-relaxed font-medium">To be the undisputed global market leader in Textile and Leather Dye chemistry.</p>
                                </div>
                                <div className="bg-brand-charcoal p-6 border-l-4 border-brand-red text-white shadow-md">
                                    <h3 className="font-black text-xl mb-2 tracking-tight">Our Mission</h3>
                                    <p className="text-[15px] text-slate-300 leading-relaxed font-medium">To achieve sustainable growth alongside total customer confidence through unwavering care of Environment and Ecology.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ZLD Section (DARK) */}
            <div className="bg-brand-charcoal text-white py-16 sm:py-20 border-b-8 border-brand-red">
                <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
                    <div className="max-w-3xl">
                        <div className="flex gap-3 items-center mb-4 sm:mb-6">
                            <Leaf className="text-brand-red" size={24} />
                            <span className="text-brand-red font-bold uppercase tracking-widest text-[10px] sm:text-sm">Environmental Infrastructure</span>
                        </div>
                        <h2 className="text-2xl sm:text-4xl font-black mb-4 sm:mb-6 uppercase tracking-tight">Zero Liquid Discharge (ZLD)</h2>
                        <p className="text-slate-300 leading-relaxed mb-8 text-base sm:text-lg">
                            Scale requires responsibility. Colourdye has invested heavily in state-of-the-art effluent treatment methodologies. Our primary facilities operate on a strict Zero Liquid Discharge mandate, recovering and reusing the vast majority of process water.
                        </p>
                        <ul className="space-y-4">
                            {[
                                'Co-generation power infrastructure',
                                'Advanced reverse osmosis and multiple effect evaporators',
                                'Dedicated landfill facilities engineered to international environmental standards',
                                'Global sustainability standard compliant formulations'
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <ShieldCheck className="text-brand-red shrink-0 mt-1" size={20} />
                                    <span className="text-slate-300 font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-20">
                {/* Global Reach Map Concept (WHITE) */}
                <div className="text-center mb-12 sm:mb-16">
                    <h2 className="text-2xl sm:text-3xl font-black text-brand-charcoal mb-4 uppercase tracking-tight">Global Export Network</h2>
                    <p className="text-slate-600 max-w-2xl mx-auto font-medium px-4 sm:px-0 text-[15px]">Exporting premium industrial technology to formulation hubs across the Americas, Europe, and Asia.</p>
                </div>

                <div className="bg-slate-50 border border-slate-200 p-4 sm:p-8 shadow-inner mb-16 sm:mb-20 relative overflow-hidden min-h-[300px] sm:min-h-[400px] flex items-center justify-center">
                    {/* Abstract Map Representation */}
                    <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
                        <Globe size={400} strokeWidth={0.5} className="text-brand-charcoal sm:hidden" />
                        <Globe size={600} strokeWidth={0.5} className="text-brand-charcoal hidden sm:block" />
                    </div>

                    <div className="relative z-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full max-w-6xl">
                        {[
                            { region: 'Asia Pacific', focus: 'Primary Textile Hubs', status: 'Direct Supply & Technical Centers', metric: '15+ Countries' },
                            { region: 'Americas', focus: 'Performance & Tech Textiles', status: 'Strategic Distribution Network', metric: '8+ Core Hubs' },
                            { region: 'EMEA', focus: 'Sustainable & Fashion Formulations', status: 'Compliance & Export Processing', metric: '20+ Compliance Zones' }
                        ].map((zone, i) => (
                            <div key={i} className="bg-white border border-slate-300 p-6 sm:p-8 shadow-sm relative group hover:border-brand-red transition-colors flex flex-col justify-between z-10">
                                <div className="flex justify-between items-start mb-6">
                                    <MapPin className="text-brand-red opacity-80 group-hover:opacity-100 transition-opacity" size={28} />
                                    <span className="text-brand-red font-black text-[10px] sm:text-xs uppercase tracking-widest bg-red-50/50 px-3 py-1.5 border border-red-100">{zone.metric}</span>
                                </div>
                                <div>
                                    <h3 className="font-black text-brand-charcoal text-xl sm:text-2xl mb-2">{zone.region}</h3>
                                    <div className="text-[10px] sm:text-xs font-bold text-brand-steel uppercase tracking-widest mb-4 pb-4 border-b border-slate-200">{zone.focus}</div>
                                </div>
                                <p className="text-sm sm:text-[15px] font-medium text-slate-600 leading-relaxed">{zone.status}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* R&D and Quality (GREY CARDS) */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                    <div className="bg-brand-charcoal text-white p-6 sm:p-8 border-t-4 border-brand-red shadow-md flex flex-col justify-between group overflow-hidden relative">
                        <div className="absolute -right-4 -top-4 opacity-[0.05] group-hover:opacity-10 transition-opacity">
                            <FlaskConical size={120} />
                        </div>
                        <div>
                            <div className="text-brand-red font-black mb-1 uppercase tracking-widest text-xs">Quality</div>
                            <h3 className="text-xl sm:text-2xl font-black mb-6 uppercase tracking-tight leading-none text-white">NABL Accredited<br />Control</h3>
                        </div>
                        <p className="text-slate-400 text-[15px] leading-relaxed font-medium relative z-10 border-t border-white/10 pt-4 mt-8">
                            Uncompromising commitment to consistency through highly advanced instrumentation and world-class spectral testing.
                        </p>
                    </div>

                    <div className="bg-slate-50 p-6 sm:p-8 border border-slate-200 shadow-sm hover:border-brand-red transition-colors flex flex-col justify-between group overflow-hidden relative">
                        <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Award size={120} className="text-brand-charcoal" />
                        </div>
                        <div>
                            <div className="text-brand-red font-black mb-1 uppercase tracking-widest text-xs">ISO</div>
                            <h3 className="text-xl sm:text-2xl font-black mb-6 uppercase tracking-tight leading-none text-brand-charcoal">Triple System<br />Certification</h3>
                        </div>
                        <p className="text-slate-600 text-[15px] leading-relaxed font-medium relative z-10 border-t border-slate-200 pt-4 mt-8">
                            <b>ISO 9001</b> (Quality), <b>ISO 14001</b> (Environment), and <b>ISO 45001</b> (Health & Safety) Certified Facilities.
                        </p>
                    </div>

                    <div className="bg-slate-50 p-6 sm:p-8 border border-slate-200 shadow-sm hover:border-brand-red transition-colors flex flex-col justify-between group overflow-hidden relative sm:col-span-2 lg:col-span-1">
                        <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            <ShieldCheck size={120} className="text-brand-charcoal" />
                        </div>
                        <div>
                            <div className="text-brand-red font-black mb-1 uppercase tracking-widest text-xs">Ethics</div>
                            <h3 className="text-xl sm:text-2xl font-black mb-6 uppercase tracking-tight leading-none text-brand-charcoal">Responsible Care<br />Initiative</h3>
                        </div>
                        <p className="text-slate-600 text-[15px] leading-relaxed font-medium relative z-10 border-t border-slate-200 pt-4 mt-8">
                            Voluntary global chemical industry commitment driving continuous improvement in precise chemical management.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
