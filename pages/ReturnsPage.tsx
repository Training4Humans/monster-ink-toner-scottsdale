
import React from 'react';
import { BUSINESS } from '../businessConfig';

// ---------------------------------------------------------------------------
// Individual policy section card
// ---------------------------------------------------------------------------
interface PolicySectionProps {
    icon: React.ReactNode;
    title: string;
    children: React.ReactNode;
}

const PolicySection: React.FC<PolicySectionProps> = ({ icon, title, children }) => (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all duration-200 p-8">
        <div className="flex items-start gap-5">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center flex-shrink-0 shadow-sm shadow-blue-200">
                {icon}
            </div>
            <div>
                <h2 className="font-bebas text-2xl text-slate-900 mb-3 tracking-wide">{title}</h2>
                <div className="text-slate-600 leading-relaxed space-y-3">{children}</div>
            </div>
        </div>
    </div>
);

// ---------------------------------------------------------------------------
// Numbered step for the Return Request section
// ---------------------------------------------------------------------------
const Step: React.FC<{ num: number; children: React.ReactNode }> = ({ num, children }) => (
    <li className="flex items-start gap-4">
        <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
            {num}
        </span>
        <span className="text-slate-600 leading-relaxed">{children}</span>
    </li>
);

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
const ReturnsPage: React.FC = () => (
    <main className="flex-grow pt-20">

        {/* ── Hero ── */}
        <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-20 w-64 h-64 bg-blue-800/10 rounded-full blur-2xl" />
            <div className="container mx-auto px-6 relative z-10 max-w-4xl">
                <p className="text-sm font-bold tracking-[0.3em] text-blue-400 mb-4 uppercase">Hassle-Free Returns</p>
                <h1 className="font-bebas text-6xl md:text-8xl leading-none mb-6">
                    Return <span className="text-blue-400">Policy</span>
                </h1>
                <p className="text-lg text-slate-300 leading-relaxed max-w-2xl">
                    At {BUSINESS.name}, we want you to be completely satisfied with your purchase.
                    If you need to return a product, please review our return policy below.
                </p>
            </div>
        </section>

        {/* ── Policy sections ── */}
        <section className="py-20 bg-slate-50">
            <div className="container mx-auto px-6 max-w-4xl space-y-6">

                {/* Unopened / undamaged */}
                <PolicySection
                    icon={
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                                d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                    }
                    title="Unopened and Undamaged Products"
                >
                    <p>
                        Unopened and undamaged products can be returned to {BUSINESS.name} within{' '}
                        <strong className="text-slate-800">30 days of the purchase date</strong>, after receiving a
                        return confirmation, for a <strong className="text-slate-800">full refund</strong>.
                    </p>
                </PolicySection>

                {/* Opened / beyond 30 days */}
                <PolicySection
                    icon={
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                                d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    }
                    title="Opened Items and Returns Beyond 30 Days"
                >
                    <p>
                        Requests to return items opened after purchase, or unopened items after our 30-day return
                        period, will be handled on a <strong className="text-slate-800">case-by-case basis</strong>.
                        Restocking or return shipping fees may apply depending on the time elapsed and the condition
                        of the item(s) being returned.
                    </p>
                </PolicySection>

                {/* Defective items */}
                <PolicySection
                    icon={
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    }
                    title="Return Process for Defective Items"
                >
                    <p>
                        To open a return or replacement request for a defective item, please have:
                    </p>
                    <ul className="list-disc list-inside space-y-1.5 text-slate-600 pl-1">
                        <li>A copy of your <strong className="text-slate-800">Order Confirmation</strong></li>
                        <li>Pictures of the <strong className="text-slate-800">damaged item</strong> and/or printing error</li>
                    </ul>
                    <p>
                        This information is needed to assess an item for defects or damage. Please keep all original
                        packaging in case the item needs to be returned.
                    </p>
                </PolicySection>

                {/* Return request steps */}
                <PolicySection
                    icon={
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                        </svg>
                    }
                    title="How to Open a Return Request"
                >
                    <ol className="space-y-4 mt-1">
                        <Step num={1}>Log in to your account on our website.</Step>
                        <Step num={2}>
                            Go to the <strong className="text-slate-800">My Account</strong> menu and select{' '}
                            <strong className="text-slate-800">Complete Orders</strong>.
                        </Step>
                        <Step num={3}>
                            Locate the order you would like to return and select{' '}
                            <strong className="text-slate-800">Return Item(s)</strong>.
                        </Step>
                        <Step num={4}>Fill out the request form.</Step>
                        <Step num={5}>
                            Wait for one of our return representatives to contact you within{' '}
                            <strong className="text-slate-800">one business day</strong> for next steps.
                        </Step>
                    </ol>
                </PolicySection>

                {/* Processing & timeline */}
                <PolicySection
                    icon={
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    }
                    title="Processing Timeline"
                >
                    <p>
                        Once your return request is opened, a {BUSINESS.name} representative will reach out within
                        one business day to gather more information.{' '}
                        <strong className="text-slate-800">
                            Please wait until receiving a return authorization before moving forward.
                        </strong>{' '}
                        Items sent back without a return authorization will be denied.
                    </p>
                    <p>
                        When returning your item, please allow for shipping time, warehouse processing, and returns
                        processing. We will inspect your return and process your refund or store credit within{' '}
                        <strong className="text-slate-800">five business days of delivery</strong> in most cases.
                        Please reach out if you have not heard back from us within this time.
                    </p>
                    <p>
                        The value of any promotional gift card issued for a returned order will be deducted from
                        the final refund.
                    </p>
                </PolicySection>

            </div>
        </section>

        {/* ── Contact CTA ── */}
        <section className="py-20 bg-white border-t border-slate-100">
            <div className="container mx-auto px-6 max-w-4xl text-center">
                <p className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-4 uppercase">Need Help?</p>
                <h2 className="font-bebas text-5xl text-slate-900 mb-6">
                    Questions About Your <span className="text-blue-600">Return?</span>
                </h2>
                <p className="text-slate-500 leading-relaxed mb-10 max-w-xl mx-auto">
                    If you have any questions or concerns our team is here to help. Reach out to us directly
                    and we'll get back to you within one business day.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <a
                        href={`mailto:${BUSINESS.email}`}
                        className="inline-flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-full transition-all duration-200 shadow-lg hover:shadow-blue-500/30 hover:scale-105 active:scale-95"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        {BUSINESS.email}
                    </a>
                    <a
                        href={`tel:${BUSINESS.phoneDial}`}
                        className="inline-flex items-center justify-center gap-2.5 border-2 border-slate-200 hover:border-blue-400 text-slate-700 hover:text-blue-600 font-bold px-8 py-4 rounded-full transition-all duration-200"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                        </svg>
                        {BUSINESS.phone}
                    </a>
                </div>
                <p className="mt-10 text-slate-400 text-sm">
                    Thank you for choosing {BUSINESS.name}. We value your satisfaction and are committed to
                    providing exceptional service for all your printing needs.
                </p>
            </div>
        </section>

    </main>
);

export default ReturnsPage;
