import { Mail, Phone, MapPin, Send, ShieldCheck, FileText, Globe, Building2, Beaker } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
    const [inquiryType, setInquiryType] = useState('Bulk Procurement');

    return (
        <div className="bg-slate-50 min-h-[calc(100vh-100px)] pt-[80px] lg:pt-[104px] xl:pt-[116px] pb-20">

            {/* Industrial Page Header */}
            <div className="bg-brand-charcoal border-b-8 border-brand-red mb-12">
                <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-16 lg:py-24">
                    <div className="flex gap-4 items-center mb-6">
                        <span className="w-12 h-1 bg-brand-red"></span>
                        <span className="text-brand-red font-bold uppercase tracking-widest text-sm flex items-center gap-2">
                            Global Contact Center
                        </span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-white mb-6 uppercase tracking-tight">Direct Sales & Support</h1>
                    <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">
                        Connect with our technical sales division for bulk procurement, formulation support, or global distribution inquiries.
                    </p>
                </div>
            </div>

            <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
                <div className="grid xl:grid-cols-3 gap-12">

                    {/* Form Area */}
                    <div className="xl:col-span-2">

                        {/* Segmentation Tabs */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8">
                            {[
                                { name: 'Bulk Procurement', icon: <Building2 size={16} /> },
                                { name: 'Technical Support', icon: <Beaker size={16} /> },
                                { name: 'Export Inquiry', icon: <Globe size={16} /> },
                                { name: 'Distributorship', icon: <FileText size={16} /> }
                            ].map(type => (
                                <button
                                    key={type.name}
                                    onClick={() => setInquiryType(type.name)}
                                    className={`flex flex-col items-center justify-center p-4 border transition-all text-xs font-bold tracking-widest uppercase ${inquiryType === type.name
                                        ? 'bg-brand-charcoal text-white border-brand-charcoal shadow-sm'
                                        : 'bg-white text-slate-500 border-slate-200 hover:border-brand-red hover:text-brand-red'
                                        }`}
                                >
                                    <span className="mb-2">{type.icon}</span>
                                    <span className="text-center">{type.name}</span>
                                </button>
                            ))}
                        </div>

                        <div className="bg-white border border-slate-200 shadow-sm p-8 md:p-12">
                            <h2 className="text-2xl font-black text-brand-charcoal mb-8 border-b border-slate-200 pb-4 flex items-center gap-3 uppercase tracking-widest">
                                <span className="w-2 h-6 bg-brand-red inline-block"></span>
                                Submit {inquiryType} Request
                            </h2>

                            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                {/* Dynamic Fields based on Segmentation */}
                                <div className="bg-slate-50 border border-slate-200 p-6 mb-8 border-l-4 border-l-brand-red">
                                    {inquiryType === 'Bulk Procurement' && (
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-xs font-bold text-brand-steel uppercase tracking-widest mb-2">Target Volume (Monthly)</label>
                                                <select className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:ring-1 focus:ring-brand-red focus:border-brand-red transition-all outline-none bg-white font-bold text-brand-charcoal text-sm">
                                                    <option>Less than 1,000 KG</option>
                                                    <option>1,000 - 5,000 KG</option>
                                                    <option>5,000 - 20,000 KG</option>
                                                    <option>20,000+ KG (FCL)</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-brand-steel uppercase tracking-widest mb-2">Product Class Interest</label>
                                                <select className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:ring-1 focus:ring-brand-red focus:border-brand-red transition-all outline-none bg-white font-bold text-brand-charcoal text-sm">
                                                    <option>Reactive Dyes</option>
                                                    <option>Disperse Dyes</option>
                                                    <option>Specialty Chemicals</option>
                                                    <option>Organic Intermediates</option>
                                                </select>
                                            </div>
                                        </div>
                                    )}

                                    {inquiryType === 'Export Inquiry' && (
                                        <div className="grid md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-xs font-bold text-brand-steel uppercase tracking-widest mb-2">Destination Country</label>
                                                <input type="text" placeholder="e.g. Bangladesh, Turkey, Brazil" className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:ring-1 focus:ring-brand-red focus:border-brand-red transition-all outline-none font-bold text-brand-charcoal text-sm" required />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-bold text-brand-steel uppercase tracking-widest mb-2">Preferred Incoterm</label>
                                                <select className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:ring-1 focus:ring-brand-red focus:border-brand-red transition-all outline-none bg-white font-bold text-brand-charcoal text-sm">
                                                    <option>CIF (Cost, Insurance, Freight)</option>
                                                    <option>FOB (Free on Board)</option>
                                                    <option>EXW (Ex Works)</option>
                                                </select>
                                            </div>
                                        </div>
                                    )}

                                    {(inquiryType === 'Technical Support' || inquiryType === 'Distributorship') && (
                                        <div className="text-sm text-brand-steel font-bold leading-relaxed">
                                            Please provide detailed context regarding your current technical challenges or distributorship coverage area in the message field below. Our chemical engineers or regional directors will be in contact within 24 hours.
                                        </div>
                                    )}
                                </div>

                                {/* Standard Corporate Form Fields */}
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-brand-steel uppercase tracking-widest mb-2">First Name *</label>
                                        <input type="text" className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:ring-1 focus:ring-brand-red focus:border-brand-red font-bold text-brand-charcoal transition-all outline-none" required />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-brand-steel uppercase tracking-widest mb-2">Last Name *</label>
                                        <input type="text" className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:ring-1 focus:ring-brand-red focus:border-brand-red font-bold text-brand-charcoal transition-all outline-none" required />
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-bold text-brand-steel uppercase tracking-widest mb-2">Corporate Email *</label>
                                        <input type="email" placeholder="name@company.com" className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:ring-1 focus:ring-brand-red focus:border-brand-red font-bold text-brand-charcoal transition-all outline-none" required />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-bold text-brand-steel uppercase tracking-widest mb-2">Direct Phone</label>
                                        <input type="tel" className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:ring-1 focus:ring-brand-red focus:border-brand-red font-bold text-brand-charcoal transition-all outline-none" />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-brand-steel uppercase tracking-widest mb-2">Full Company Name *</label>
                                    <input type="text" className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:ring-1 focus:ring-brand-red focus:border-brand-red font-bold text-brand-charcoal transition-all outline-none" required />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-brand-steel uppercase tracking-widest mb-2">Detailed Message *</label>
                                    <textarea rows={5} className="w-full px-4 py-3 border border-slate-300 rounded-sm focus:ring-1 focus:ring-brand-red focus:border-brand-red font-mono text-xs text-brand-charcoal font-bold transition-all outline-none resize-y" placeholder="Please specify your requirements, CAS numbers, or application process..." required></textarea>
                                </div>

                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-t border-slate-200 pt-8 mt-8">
                                    {/* reCAPTCHA Mockup */}
                                    <div className="bg-slate-50 border border-slate-200 p-3 rounded-sm flex items-center gap-4">
                                        <input type="checkbox" className="w-5 h-5 border-slate-300 rounded-sm text-brand-red focus:ring-brand-red" />
                                        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-steel">Security Verify</span>
                                        <ShieldCheck className="text-green-600" size={16} />
                                    </div>

                                    <button type="submit" className="industrial-button flex items-center justify-center gap-2">
                                        Submit Secure Inquiry <Send size={16} />
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Contact Information Panel */}
                    <div className="xl:col-span-1 space-y-8">
                        <div className="bg-brand-charcoal text-white p-8 border-t-8 border-brand-red shadow-xl relative overflow-hidden">
                            {/* Graphic background */}
                            <div className="absolute top-0 right-0 w-48 h-48 bg-slate-800 rounded-bl-[150px] opacity-20 z-0"></div>

                            <h3 className="text-xl font-black mb-8 relative z-10 uppercase tracking-widest border-b border-slate-700 pb-4">Global Headquarters</h3>

                            <div className="space-y-6 relative z-10">
                                <div className="flex items-start gap-4">
                                    <MapPin className="text-brand-red mt-1 shrink-0" size={20} />
                                    <div>
                                        <h4 className="font-bold text-slate-400 mb-1 text-xs uppercase tracking-widest">Head Office</h4>
                                        <p className="text-white text-sm leading-loose font-medium">
                                            100 Industrial Parkway<br />
                                            Metropolis – 10001<br />
                                            Manufacturing District, Global
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <MapPin className="text-brand-red mt-1 shrink-0" size={20} />
                                    <div>
                                        <h4 className="font-bold text-slate-400 mb-1 text-xs uppercase tracking-widest">Registered Office</h4>
                                        <p className="text-white text-sm leading-loose font-medium">
                                            Technology Park, Zone 4<br />
                                            Innovation Hub – 20002<br />
                                            Production District, Global
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <Phone className="text-brand-red mt-1 shrink-0" size={20} />
                                    <div>
                                        <h4 className="font-bold text-slate-400 mb-1 text-xs uppercase tracking-widest">Sales & Corporate Desk</h4>
                                        <p className="text-white text-sm leading-loose font-medium">
                                            +1 800 555-0199<br />
                                            +1 800 555-0200
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <Mail className="text-brand-red mt-1 shrink-0" size={20} />
                                    <div>
                                        <h4 className="font-bold text-slate-400 mb-1 text-xs uppercase tracking-widest">Email Directory</h4>
                                        <p className="text-white text-sm leading-loose font-medium flex flex-col gap-1">
                                            <span><span className="text-slate-500 w-20 inline-block text-xs uppercase">General:</span> info@colourdye.demo</span>
                                            <span><span className="text-slate-500 w-20 inline-block text-xs uppercase">Export:</span> export@colourdye.demo</span>
                                            <span><span className="text-slate-500 w-20 inline-block text-xs uppercase">Tech:</span> support@colourdye.demo</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Credibility / Trust Block */}
                        <div className="bg-white border border-slate-200 p-6 shadow-sm">
                            <h4 className="font-black text-brand-charcoal mb-4 uppercase tracking-widest text-sm border-b border-slate-100 pb-3">Procurement Security</h4>
                            <p className="text-sm text-brand-steel mb-6 leading-relaxed font-medium">
                                All communications are protected under strict corporate NDA protocols. Our specialized global sales directors respond to manufacturing inquiries within 24 hours.
                            </p>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="flex items-center justify-center gap-2 border border-slate-200 p-3 bg-slate-50 text-xs font-bold text-brand-charcoal uppercase tracking-widest">
                                    <ShieldCheck size={16} className="text-green-600" /> Data Secure
                                </div>
                                <div className="flex items-center justify-center gap-2 border border-slate-200 p-3 bg-slate-50 text-xs font-bold text-brand-charcoal uppercase tracking-widest">
                                    <Globe size={16} className="text-brand-red" /> Global Network
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
