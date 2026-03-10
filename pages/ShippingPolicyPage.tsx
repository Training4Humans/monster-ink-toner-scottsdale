import React from 'react';
import { BUSINESS } from '../businessConfig';

const ShippingPolicyPage: React.FC = () => {
    return (
        <main className="flex-grow pt-32 pb-24 bg-white">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="mb-16">
                    <p className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-4 uppercase">Logistics</p>
                    <h1 className="font-bebas text-5xl md:text-7xl text-slate-900 mb-6">Shipping Policy</h1>
                    <p className="text-slate-500">Fast, reliable delivery straight to your door.</p>
                </div>

                <div className="prose prose-slate max-w-none text-slate-600">
                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Fast Order Processing & Same-Day Shipping</h2>
                    <p className="mb-4">
                        We know speed matters! Orders placed before 5 PM ({BUSINESS.officeHours.timezone}) ship out the same day. Our dedicated shipping team works hard to ensure that your order is processed and dispatched promptly.
                    </p>
                    <ul className="list-disc pl-6 space-y-4 mb-8">
                        <li><strong>Same-Day Shipping:</strong> Place your order before 5 PM {BUSINESS.officeHours.timezone}, and we’ll ship it out the same business day.</li>
                        <li><strong>Orders After 5 PM:</strong> Orders placed after 5 PM will be processed and shipped the next business day.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Free Ground Shipping Across the Continental U.S.</h2>
                    <p className="mb-4">
                        We offer free ground shipping on all orders within the continental United States, making it easy and affordable to get your toner supplies.
                    </p>
                    <ul className="list-disc pl-6 space-y-4 mb-8">
                        <li><strong>Coverage Area:</strong> We proudly ship to nearly every corner of the country, excluding Hawaii and Alaska. Ground shipping typically arrives the next day for locations from Connecticut to Virginia.</li>
                        <li><strong>Shipping Cost:</strong> Free ground shipping is available for all orders across the continental U.S.—no extra costs, no hidden fees.</li>
                        <li><strong>Estimated Delivery Time:</strong> Delivery times vary by location, but most ground shipments are delivered within 1 to 5 business days.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Express Shipping Options Available</h2>
                    <p className="mb-4">
                        If you need your order faster, we offer expedited shipping options for urgent needs:
                    </p>
                    <ul className="list-disc pl-6 space-y-4 mb-8">
                        <li><strong>Second-Day Shipping:</strong> Receive your order in just 2 business days for $9.95.</li>
                        <li><strong>Overnight Shipping:</strong> For the fastest option, overnight shipping is available. Please contact us to arrange it for you.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Our Commitment to Timely Delivery</h2>
                    <p className="mb-8">
                        At {BUSINESS.name}, we take pride in ensuring your order arrives on time, every time. With our same-day shipping goal and partnerships with trusted carriers, we’re dedicated to delivering your products as quickly as possible.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Need Help with Shipping?</h2>
                    <p className="mb-8">
                        For any shipping-related inquiries or if you need assistance with express shipping options, reach out to our friendly customer support team. We’re here to ensure your order experience is seamless from checkout to delivery.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Contact Information</h2>
                    <address className="not-italic text-slate-600 bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm leading-relaxed">
                        <strong className="text-lg text-slate-900">{BUSINESS.name}</strong><br />
                        {BUSINESS.address}<br />
                        {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}<br />
                        <span className="mt-4 block">
                            <strong>Phone:</strong> <a href={`tel:${BUSINESS.phoneDial}`} className="text-blue-600 hover:underline">{BUSINESS.phone}</a><br />
                            <strong>Email:</strong> <a href={`mailto:${BUSINESS.email}`} className="text-blue-600 hover:underline">{BUSINESS.email}</a>
                        </span>
                    </address>

                </div>
            </div>
        </main>
    );
};

export default ShippingPolicyPage;
