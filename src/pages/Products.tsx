import { Filter, Search, Download, Microscope } from 'lucide-react';
import { Link } from 'react-router-dom';

const Products = () => {
    // Products reimagined through the lens of a Color Technology Company
    const products = [
        {
            id: "PR-TEX",
            name: 'Textile Dyes',
            hexPreview: '#DA251D',
            category: 'Dye Synthesis',
            shortDesc: 'Colouration solution for all types of fabrics.',
            applications: ['Disperse Dyes for Polyester', 'Reactive Dyes for Cellulosics', 'Acid / Metal Complex Dyes', 'Basic / Acrylic Dyes'],
            swatchImage: '/images/products/textiledye.jpg'
        },
        {
            id: "PR-PIG",
            name: 'Pigment Emulsion',
            hexPreview: '#FACC15',
            category: 'Emulsions',
            shortDesc: 'Eco-friendly Pigment Emulsion for textile application.',
            applications: ['Textile Print Systems', 'Eco-Friendly Print Formulations'],
            swatchImage: '/images/products/pigment-emulsion-1484028133-2679144.jpeg'
        },
        {
            id: "PR-SPC",
            name: 'Speciality Chemicals for Textiles',
            hexPreview: '#173A5E',
            category: 'Chemicals',
            shortDesc: 'Wide range of Eco-friendly chemicals for Textile application.',
            applications: ['Pretreatment', 'After Treatment', 'Dyeing & Printing', 'Finishing'],
            swatchImage: '/images/products/speciality.webp'
        },
        {
            id: "PR-LTH-D",
            name: 'Leather Dyes',
            hexPreview: '#78350F',
            category: 'Dye Synthesis',
            shortDesc: 'Exclusive range of performance dyes for Leather application.',
            applications: ['Performance Leather', 'Apparel Leather', 'Automotive Leather'],
            swatchImage: '/images/products/leather.jfif'
        },
        {
            id: "PR-LTH-C",
            name: 'Leather Chemicals',
            hexPreview: '#B45309',
            category: 'Chemicals',
            shortDesc: 'Dyeing auxiliaries and performance chemicals for Leather application.',
            applications: ['Dyeing Auxiliaries', 'Performance Finishes', 'Tanning Agents'],
            swatchImage: '/images/products/leather-chemicals.jpg'
        },
        {
            id: "PR-NON",
            name: 'Non-Textile Dyes',
            hexPreview: '#4338CA',
            category: 'Dye Synthesis',
            shortDesc: 'Exclusive Range of dyes for Engineering Plastics, Inks, and Coatings.',
            applications: ['Engineering Plastics', 'Brilliant Dyes for Inks & Coating', 'Dyes for Coloured Smokes'],
            swatchImage: '/images/products/nontextile.jfif'
        },
        {
            id: "PR-DIG",
            name: 'Digital Inks',
            hexPreview: '#0F766E',
            category: 'Inks',
            shortDesc: 'Digital Printing Inks for Textile transfer and direct printing.',
            applications: ['Polyester Digital Print', 'Cellulosics', 'Nylon', 'Silk & Transfer Printing'],
            swatchImage: '/images/products/ink.jfif'
        },
        {
            id: "PR-THK",
            name: 'Textile Printing Thickeners',
            hexPreview: '#64748B',
            category: 'Auxiliaries',
            shortDesc: 'Textile printing thickeners for polyester and cellulosics.',
            applications: ['Printex', 'Polyester Thickeners', 'Cellulosics Thickeners'],
            swatchImage: '/images/products/thickner.jfif'
        }
    ];

    return (
        <div className="bg-slate-50 min-h-[calc(100vh-100px)] pt-[80px] lg:pt-[104px] xl:pt-[116px] pb-20 relative overflow-hidden">

            {/* Hero Header */}
            <div className="bg-brand-charcoal border-b-8 border-brand-red mb-12 relative z-10 text-white">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
                    <div className="flex gap-4 items-center mb-6">
                        <span className="w-12 h-1 bg-brand-red"></span>
                        <span className="text-brand-red font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                            Color Technology Formulations
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black mb-6 tracking-tight leading-[1.05]">
                        Standardized Shade Portfolios.
                    </h1>
                    <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
                        Comprehensive product range for Textile, Leather and Non-textile applications. Navigate our exactingly formulated dye spectrums. Filter by specific textile substrate, technical fastness requirements, and environmental compliance scores to find the optimal chemistry for your mill.
                    </p>
                </div>
            </div>

            <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Scientific Filter Panel */}
                    <div className="w-full lg:w-72 shrink-0">
                        <div className="bg-white border text-sm border-slate-200 sticky top-28 shadow-sm">
                            <div className="bg-slate-100 border-b border-slate-200 p-4 flex items-center gap-2 font-bold text-brand-charcoal uppercase tracking-widest">
                                <Filter size={16} className="text-brand-red" /> Technical Selectors
                            </div>

                            {/* Added Textile Application Segmentation */}
                            <div className="p-5 border-b border-slate-200">
                                <h3 className="font-bold text-brand-steel mb-4 text-xs uppercase tracking-widest">Industry Segment</h3>
                                <ul className="space-y-3">
                                    {['All Segments', 'Textiles', 'Leather', 'Non-Textile & Inks'].map((cat, idx) => (
                                        <li key={cat}>
                                            <label className="flex items-start gap-3 cursor-pointer group">
                                                <input type="radio" name="application" defaultChecked={idx === 0} className="mt-0.5 w-4 h-4 text-brand-red focus:ring-brand-red border-slate-400" />
                                                <span className="text-brand-charcoal font-medium group-hover:text-brand-red transition-colors">{cat}</span>
                                            </label>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-5 border-b border-slate-200">
                                <h3 className="font-bold text-brand-steel mb-4 text-xs uppercase tracking-widest">Product Line</h3>
                                <ul className="space-y-3">
                                    {['Dye Synthesis', 'Chemicals', 'Auxiliaries', 'Emulsions'].map((sub) => (
                                        <li key={sub}>
                                            <label className="flex items-start gap-3 cursor-pointer group">
                                                <input type="checkbox" className="mt-0.5 w-4 h-4 text-brand-red rounded-sm focus:ring-brand-red border-slate-400" />
                                                <span className="text-brand-charcoal font-medium group-hover:text-brand-red transition-colors">{sub}</span>
                                            </label>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="p-5 bg-slate-50">
                                <h3 className="font-bold text-brand-steel mb-4 text-xs uppercase tracking-widest">Sustainability & MRSL</h3>
                                <ul className="space-y-3">
                                    <li>
                                        <label className="flex items-start gap-3 cursor-pointer">
                                            <input type="checkbox" defaultChecked className="mt-0.5 w-4 h-4 text-brand-charcoal rounded-sm focus:ring-brand-charcoal border-slate-400" />
                                            <span className="text-brand-charcoal font-bold">Level 3 Conformance</span>
                                        </label>
                                    </li>
                                    <li>
                                        <label className="flex items-start gap-3 cursor-pointer">
                                            <input type="checkbox" className="mt-0.5 w-4 h-4 text-brand-charcoal rounded-sm focus:ring-brand-charcoal border-slate-400" />
                                            <span className="text-brand-charcoal font-bold">Global Sustainability Standard</span>
                                        </label>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Database Grid */}
                    <div className="flex-grow">

                        {/* Search Top Bar */}
                        <div className="bg-white p-4 mb-6 flex flex-col sm:flex-row gap-4 justify-between items-center border border-slate-200 shadow-sm">
                            <div className="relative w-full sm:max-w-md">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="text"
                                    placeholder="Query by product code (e.g., RX-4002), color, or chemistry..."
                                    className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-sm focus:outline-none focus:border-brand-red font-medium text-sm transition-all shadow-inner"
                                />
                            </div>
                            <div className="flex gap-4 text-xs font-bold text-brand-steel uppercase tracking-widest items-center">
                                <span>{products.length} Validated Formulations</span>
                            </div>
                        </div>

                        {/* Technical Color formulation Cards */}
                        <div className="space-y-6">
                            {products.map((product) => (
                                <div key={product.id} className="bg-white border border-slate-200 overflow-hidden group shadow-sm hover:shadow-md transition-shadow relative">

                                    {/* Color Indicator Strip */}
                                    <div className="absolute left-0 top-0 bottom-0 w-2" style={{ backgroundColor: product.hexPreview }}></div>

                                    {/* Card Header & Visual Swatch */}
                                    <div className="flex flex-col md:flex-row border-b border-slate-200 pl-2">
                                        <div className="w-full md:w-48 h-32 md:h-auto bg-slate-100 flex-shrink-0 relative border-r border-slate-200">
                                            {/* Fabric closeup macro photography */}
                                            <div className="absolute inset-0 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700" style={{ backgroundImage: `url('${product.swatchImage}')` }}></div>
                                            <div className="absolute inset-0 bg-brand-charcoal/20 group-hover:bg-transparent transition-colors"></div>
                                        </div>

                                        <div className="p-6 flex-grow flex flex-col justify-center">
                                            <div className="flex flex-wrap items-center gap-3 mb-2">
                                                <span className="bg-slate-100 border border-slate-300 text-brand-charcoal text-xs font-mono font-bold px-2 py-1">{product.id}</span>
                                                <span className="text-xs font-bold uppercase tracking-widest text-brand-red">{product.category}</span>
                                            </div>
                                            <h3 className="text-3xl font-black text-brand-charcoal mb-4">
                                                {product.name}
                                            </h3>
                                            <div className="flex flex-wrap gap-2">
                                                {product.applications.map(app => (
                                                    <span key={app} className="bg-slate-50 border border-slate-200 text-brand-steel text-xs font-bold px-3 py-1 uppercase tracking-widest">
                                                        {app}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Primary Actions Desktop */}
                                        <div className="hidden md:flex flex-col justify-center gap-3 shrink-0 p-6 bg-slate-50 border-l border-slate-200 w-48">
                                            <Link to="/contact" className="industrial-button w-full text-center">
                                                Request Sample
                                            </Link>
                                            <button className="w-full px-5 py-3 bg-white text-brand-charcoal text-xs font-bold uppercase tracking-widest border border-slate-300 hover:border-brand-red hover:text-brand-red transition-colors flex items-center justify-center gap-2">
                                                <Download size={14} /> Get TDS
                                            </button>
                                        </div>
                                    </div>

                                    {/* Card Body - Portfolio Info */}
                                    <div className="p-6 pl-8 bg-white border-t border-slate-100">
                                        <h4 className="flex items-center gap-2 text-xs font-bold text-brand-steel mb-3 uppercase tracking-widest">
                                            <Microscope size={14} className="text-brand-red" /> Portfolio Overview
                                        </h4>
                                        <p className="text-brand-charcoal font-medium text-[15px] leading-relaxed max-w-4xl">
                                            {product.shortDesc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Footer Info instead of Pagination */}
                        <div className="mt-8 flex justify-between items-center bg-white p-4 border border-slate-200 shadow-sm">
                            <div className="text-xs font-bold uppercase tracking-widest text-brand-steel">Showing all {products.length} Product Portfolios</div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default Products;
