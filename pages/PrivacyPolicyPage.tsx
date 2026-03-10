import React from 'react';
import { BUSINESS } from '../businessConfig';

const PrivacyPolicyPage: React.FC = () => {
    return (
        <main className="flex-grow pt-32 pb-24 bg-white">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="mb-16">
                    <p className="text-sm font-bold tracking-[0.3em] text-blue-600 mb-4 uppercase">Legal</p>
                    <h1 className="font-bebas text-5xl md:text-7xl text-slate-900 mb-6">Privacy Policy</h1>
                    <p className="text-slate-500">Effective April 1, 2019</p>
                </div>

                <div className="prose prose-slate max-w-none text-slate-600">
                    <p>
                        This Privacy Policy discusses how we handle your Personal Information in relation to your use of our website, mobile apps, and the services we provide. By using our sites and services, you hereby consent to these terms.
                    </p>
                    <p>
                        "Personal Information" refers to information that identifies you as an individual. Our Terms of Use describes how we collect, use, share, and protect your Personal Information and choices you have regarding your Personal Information.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">1. What Information Do We Collect?</h2>
                    <p className="mb-4">We collect the following categories of Personal Information:</p>
                    <ul className="list-disc pl-6 space-y-4 mb-8">
                        <li><strong>Information You Provide Us Directly.</strong> We collect personally identifiable and transactional information (purchase-history related) that you provide us directly, for example, in connection with a purchase, a promotion, or other such application.</li>
                        <li><strong>Information Collected Through Automated Technologies.</strong> We use cookies, tags, web beacons and other technologies to track and collect browsing and purchase activity information. Our mobile applications also collect unique device identifiers and may collect geolocation information.</li>
                        <li><strong>Information We Receive From Other Parties.</strong> We may combine the information we receive from you with information we receive from other sources.</li>
                    </ul>

                    <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">Children</h3>
                    <p className="mb-8">Our websites and mobile services are intended for a general audience and are not directed toward children, and we do not knowingly collect Personal Information from children.</p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">2. How Do We Use Your Information?</h2>
                    <p className="mb-4">Personal Information may be used in the following ways:</p>
                    <ul className="list-disc pl-6 space-y-4 mb-8">
                        <li><strong>To process transactions.</strong> We use your Personal Information to fulfill orders, refunds, and/or exchanges.</li>
                        <li><strong>To improve customer services and personalize your experience.</strong> We will use your Personal Information to adhere to requests for products, services or information and to provide customer service. Your information helps us to better respond to your individual needs.</li>
                        <li><strong>To improve our website.</strong> We continually strive to improve our website offerings based on the information and feedback we receive from you.</li>
                        <li><strong>To send periodic emails, promotions, and marketing materials.</strong> The email you provide for order-processing, may be used to send information and updates pertaining to your order. In addition, you may also receive occasional company news, updates, related product or service information, etc. By use of the {BUSINESS.name} website, you agree to receive and authorize us to send newsletters, emails, and other marketing materials to the email address(s) that you provide. In the event that you want to stop receiving promotional emails and announcements, please send an email with your request to be removed to <a href={`mailto:${BUSINESS.email}`} className="text-blue-600 hover:underline">{BUSINESS.email}</a>. Please allow up to 10 days for your email to be removed from our promotional mailing list. Note that even if you remove your email from our mailing list, you will still receive order confirmations and updates via email and you consent to receive same.</li>
                        <li><strong>Other uses.</strong> We use Personal Information for other reasons, including conducting research and analysis; preventing or mitigating fraud and credit risk; and complying with legal matters, investigations, and applicable laws and regulations.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">3. How Do We Protect Your Information?</h2>
                    <p className="mb-8">
                        We implement a variety of security measures to maintain the safety of your Personal Information when you place an order or enter, submit, or access your personal information. We offer the use of a secure server. All supplied sensitive/credit information is transmitted via Secure Socket Layer (SSL) technology and then encrypted into our Payment gateway providers database only to be accessible by those authorized with special access rights to such systems and are required to keep the information confidential. After a transaction, your private information (credit cards, social security numbers, financials, etc.) will not be stored on our servers.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">4. Do We Use Cookies?</h2>
                    <p className="mb-4">
                        Cookies are small files that a site or its service provider transfers to your computer's hard drive through your web browser that enables the site or service provider's systems to recognize your browser and capture and remember certain information.
                    </p>
                    <p className="mb-8">
                        We use cookies to help us remember and process the items in your shopping cart, understand and save your preferences for future visits, keep track of advertisements, and compile aggregate data about site traffic and site interaction so that we can offer better site experiences and tools in the future.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">5. Do We Disclose Any Information To Outside Parties?</h2>
                    <p className="mb-4">We may share your Personal Information with other parties in the following instances:</p>
                    <ul className="list-disc pl-6 space-y-4 mb-8">
                        <li><strong>With Our Third-Party Service Providers.</strong> To process transactions or provide services on our behalf, including but not limited to providers of product delivery services (for example UPS and FedEx) and website analytics (for example Google Analytics).</li>
                        <li><strong>For Marketing Purposes.</strong> To notify you of offers for products or services that may be of interest to you. We do not share credit card or other financial information for marketing purposes.</li>
                        <li><strong>For Corporate Transactions.</strong> In connection with a merger, acquisition, or sale involving all or a portion of our company.</li>
                        <li><strong>Other Reasons.</strong> To: (a) satisfy applicable law, regulations, legal process, or valid governmental request; (b) enforce the terms of use applicable to our services; (c) detect, prevent, or mitigate fraud or security or other technical issues; or (d) protect against imminent harm to the rights, property, or safety of our company, our customers, or the public as required or permitted by law.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">6. Can You Change Or Remove Your Information?</h2>
                    <p className="mb-4">
                        You can request access to your Personal Information, request that any changes must be made with your Personal Information, or have comments or explanations be added to your records about you at any time by contacting the company.
                    </p>
                    <p className="mb-8">
                        If at any time you would like to unsubscribe from receiving future emails, please email us and we will remove your e-mail from our contact list in a timely manner.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">7. Customer Specific Disclosures</h2>
                    <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">California Residents:</h3>
                    <p className="mb-8">
                        Under California Civil Code sections 1798.83 - 1798.84, California residents may request the names and addresses of affiliated companies and categories of Personal Information we share for their direct marketing purposes. If you are a California resident and would like to make such a request, please contact us.
                    </p>

                    <h3 className="text-xl font-bold text-slate-900 mt-8 mb-4">European Union (EU) Residents:</h3>
                    <p className="mb-4">
                        {BUSINESS.name} and its affiliated companies are based in the U.S., and the information {BUSINESS.name} and its service providers collect is governed by U.S. law. If you are accessing our services from outside of the U.S., please aware that information collected through our services may be transferred to, processed, stored, and used in the U.S. Data protection laws in the U.S. may be different from those of your country of residence. Your use of our services or provision of any information therefore constitutes your consent to the transfer to and from, processing, usage, sharing, and storing of your information, including Personal Information, in the U.S. as set forth in this Privacy Policy.
                    </p>
                    <p className="mb-4">
                        As residents of the EU, you will have certain additional rights with respect to your Personal Data under the General Data Protection Regulation including:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mb-4">
                        <li>The right to be informed</li>
                        <li>The right of access</li>
                        <li>The right to rectification</li>
                        <li>The right to erasure</li>
                        <li>The right to restrict processing</li>
                        <li>The right to data portability</li>
                        <li>The right to object</li>
                        <li>Rights in relation to automated decision making and profiling</li>
                    </ul>
                    <p className="mb-8">
                        We will retain your EU Personal Information for as long as your account is active, as needed to provide you service and to fulfill the purposes for which the data was collected, and as necessary to comply with our legal obligations and fulfill our business needs.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">8. Contacting Us</h2>
                    <p className="mb-8">
                        If there are any questions regarding this Privacy Policy, you may contact us by visiting our Contact Us Page.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">9. Changes To Our Privacy Policy</h2>
                    <p className="mb-4">
                        If we decide to change our Privacy Policy, we will post those changes on this page, and/or update the Privacy Policy modification date above. {BUSINESS.name} uses reasonable precautions to keep the personal information disclosed to us secure. However, we are not responsible for any breach of security.
                    </p>
                    <p className="mb-8">
                        This privacy policy is not intended to, and does not, create any contractual or other legal rights in or on behalf of any party.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">10. Limitations of Use</h2>
                    <p className="mb-4">
                        The use of this site, including but not limited to, all landing pages, directories, individual pages, product listings is for consumers, customers, and those interested in purchasing toner or related products and services from us. Under no circumstances are users of the site permitted, in any way whatsoever, to copy, use, or take, any of the images, data, information, pricing, metadata, code, or other data related to this site. Web scraping, web harvesting, or web data extraction by any user, unless previously authorized in writing by {BUSINESS.name}, is strictly and expressly prohibited. {BUSINESS.name} reserves all of its rights, in law and equity in connection with any breach or failure to comply with the Limitation of Use.
                    </p>
                    <p className="mb-4">
                        Our site uses a third party service to match browser cookies to your mailing address. We then use another company to send special offers through the mail on our behalf. Our company never receives or stores any of this information and our third parties do not provide or sell this information to any other company or service.
                    </p>
                    <p className="mb-12">
                        To opt-out of receiving our direct mail, you may send us an email at <a href={`mailto:${BUSINESS.email}`} className="text-blue-600 hover:underline">{BUSINESS.email}</a>, call us at <a href={`tel:${BUSINESS.phoneDial}`} className="text-blue-600 hover:underline">{BUSINESS.phone}</a>, or send a written request to {BUSINESS.address}, {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}. We will honor those requests, but please understand that it may take 30 days for such mailings to end.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">Company Information</h2>
                    <address className="not-italic text-slate-600 bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm leading-relaxed">
                        <strong className="text-lg text-slate-900">{BUSINESS.name}</strong><br />
                        {BUSINESS.address}<br />
                        {BUSINESS.city}, {BUSINESS.state} {BUSINESS.zip}<br />
                        <span className="mt-4 block">
                            <strong>Phone:</strong> {BUSINESS.phone}<br />
                            <strong>Email:</strong> {BUSINESS.email}
                        </span>
                    </address>

                </div>
            </div>
        </main>
    );
};

export default PrivacyPolicyPage;
