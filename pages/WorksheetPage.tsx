import React, { useState } from 'react';
import { BUSINESS } from '../businessConfig';

interface Printer {
    nickname: string;
    manufacturer: string;
    model: string;
    department: string;
}

const WorksheetPage: React.FC = () => {
    const [companyName, setCompanyName] = useState('');
    const [location, setLocation] = useState('');
    const [contactName, setContactName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const [notes, setNotes] = useState('');
    const [printers, setPrinters] = useState<Printer[]>([{ nickname: '', manufacturer: '', model: '', department: '' }]);

    const addPrinter = () => {
        setPrinters([...printers, { nickname: '', manufacturer: '', model: '', department: '' }]);
    };

    const removePrinter = (index: number) => {
        setPrinters(printers.filter((_, i) => i !== index));
    };

    const updatePrinter = (index: number, field: keyof Printer, value: string) => {
        const newPrinters = [...printers];
        newPrinters[index][field] = value;
        setPrinters(newPrinters);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Ensure required fields are met conceptually before opening the mailto prompt
        if (!companyName || !location || !contactName || !email) {
            alert('Please fill in all required customer information (marked with *).');
            return;
        }

        const validPrinters = printers.filter(p => p.manufacturer.trim() && p.model.trim());
        if (validPrinters.length === 0) {
            alert('Please provide at least the Manufacturer and Model Number for one printer.');
            return;
        }

        let body = `CUSTOMER INFORMATION\n----------------------\n`;
        body += `Company Name: ${companyName}\n`;
        body += `Location: ${location}\n`;
        body += `Contact Name: ${contactName}\n`;
        body += `Phone: ${phone}\n`;
        body += `Email: ${email}\n`;
        body += `Address: ${address}\n\n`;

        body += `PRINTER INVENTORY\n----------------------\n`;
        validPrinters.forEach((p, i) => {
            body += `Printer #${i + 1}\n`;
            if (p.nickname) body += `  Nickname: ${p.nickname}\n`;
            body += `  Manufacturer: ${p.manufacturer}\n`;
            body += `  Model: ${p.model}\n`;
            if (p.department) body += `  Department: ${p.department}\n`;
            body += `\n`;
        });

        if (notes.trim()) {
            body += `ADDITIONAL NOTES\n----------------------\n${notes}\n`;
        }

        const subject = encodeURIComponent(`Printer Inventory Worksheet - ${companyName}`);
        const mailtoBody = encodeURIComponent(body);
        window.location.href = `mailto:${BUSINESS.email}?subject=${subject}&body=${mailtoBody}`;
    };

    const inputClasses = "w-full border border-slate-300 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors bg-white text-slate-900";
    const labelClasses = "block text-sm font-bold text-slate-700 mb-2";

    return (
        <div className="pt-32 pb-24 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-6 max-w-4xl">

                <div className="text-center mb-12">
                    <h2 className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-4 uppercase">EasyOrder Setup</h2>
                    <h1 className="font-bebas text-5xl md:text-6xl text-slate-900 drop-shadow-sm mb-4">
                        CUSTOMER PRINTER WORKSHEET
                    </h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
                        A simple tool for collecting your office's printer inventory so we can build your custom ordering portal. Don't worry about getting everything perfect—just give us the basics and we'll handle the rest!
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">

                    {/* Customer Info Section */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                        <h3 className="text-2xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">1. Customer Information</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div>
                                <label className={labelClasses}>Company Name <span className="text-red-500">*</span></label>
                                <input type="text" required value={companyName} onChange={e => setCompanyName(e.target.value)} className={inputClasses} placeholder="Acme Corp" />
                            </div>
                            <div>
                                <label className={labelClasses}>Location <span className="text-red-500">*</span></label>
                                <input type="text" required value={location} onChange={e => setLocation(e.target.value)} className={inputClasses} placeholder="Headquarters" />
                            </div>
                            <div>
                                <label className={labelClasses}>Contact Name <span className="text-red-500">*</span></label>
                                <input type="text" required value={contactName} onChange={e => setContactName(e.target.value)} className={inputClasses} placeholder="John Doe" />
                            </div>
                            <div>
                                <label className={labelClasses}>Phone Number</label>
                                <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} className={inputClasses} placeholder="(555) 123-4567" />
                            </div>
                            <div className="md:col-span-2">
                                <label className={labelClasses}>Email Address <span className="text-red-500">*</span></label>
                                <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className={inputClasses} placeholder="john@acmecorp.com" />
                            </div>
                            <div className="md:col-span-2">
                                <label className={labelClasses}>Full Address</label>
                                <input type="text" value={address} onChange={e => setAddress(e.target.value)} className={inputClasses} placeholder="123 Main St, Austin TX 78701" />
                            </div>
                        </div>
                    </div>

                    {/* Printer Inventory Section */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                        <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
                            <h3 className="text-2xl font-bold text-slate-800">2. Printer Inventory</h3>
                            <span className="text-sm font-bold text-slate-400">{printers.length} Machine{printers.length !== 1 ? 's' : ''}</span>
                        </div>

                        <div className="space-y-8">
                            {printers.map((printer, index) => (
                                <div key={index} className="relative bg-slate-50 rounded-xl p-6 border border-slate-200">
                                    <h4 className="font-bebas text-xl text-blue-600 mb-4 flex justify-between items-center">
                                        MACHINE #{index + 1}
                                        {printers.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => removePrinter(index)}
                                                className="text-sm font-sans font-bold text-red-500 hover:text-red-600 bg-white px-3 py-1 rounded-md border border-red-200 hover:border-red-300 transition-colors"
                                            >
                                                Remove
                                            </button>
                                        )}
                                    </h4>

                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <label className={labelClasses}>Manufacturer <span className="text-red-500">*</span></label>
                                            <input type="text" required value={printer.manufacturer} onChange={e => updatePrinter(index, 'manufacturer', e.target.value)} className={inputClasses} placeholder="e.g. HP, Brother" />
                                        </div>
                                        <div>
                                            <label className={labelClasses}>Model Number <span className="text-red-500">*</span></label>
                                            <input type="text" required value={printer.model} onChange={e => updatePrinter(index, 'model', e.target.value)} className={inputClasses} placeholder="e.g. Color LaserJet Pro M255dw" />
                                        </div>
                                        <div>
                                            <label className={labelClasses}>Nickname (Optional)</label>
                                            <input type="text" value={printer.nickname} onChange={e => updatePrinter(index, 'nickname', e.target.value)} className={inputClasses} placeholder="e.g. Front Desk Printer" />
                                        </div>
                                        <div>
                                            <label className={labelClasses}>Department (Optional)</label>
                                            <input type="text" value={printer.department} onChange={e => updatePrinter(index, 'department', e.target.value)} className={inputClasses} placeholder="e.g. Accounting" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={addPrinter}
                            className="w-full mt-6 flex items-center justify-center gap-2 border-2 border-dashed border-blue-300 bg-blue-50 text-blue-600 hover:bg-blue-100 hover:border-blue-400 font-bold py-4 rounded-xl transition-all duration-200"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                            ADD ANOTHER PRINTER
                        </button>
                    </div>

                    {/* Additional Notes */}
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
                        <h3 className="text-2xl font-bold text-slate-800 mb-6 border-b border-slate-100 pb-4">3. Additional Notes</h3>
                        <div>
                            <label className={labelClasses}>Extra context or special network instructions</label>
                            <textarea
                                rows={4}
                                value={notes}
                                onChange={e => setNotes(e.target.value)}
                                className={`${inputClasses} resize-y`}
                                placeholder="Any special delivery instructions, network details, or constraints..."
                            ></textarea>
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="bg-slate-900 rounded-2xl shadow-xl p-8 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 transform transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2">Ready to Submit?</h3>
                            <p className="text-slate-400">This will open your default email client with your inventory pre-filled and addressed to our team.</p>
                        </div>
                        <button
                            type="submit"
                            className="w-full sm:w-auto shrink-0 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-bold transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            EMAIL INVENTORY
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default WorksheetPage;
