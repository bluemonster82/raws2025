import React from "react";
import AppLayout from "../layouts/AppLayout";
import { CheckCircle, Users, Award, Globe } from "lucide-react";

export default function AboutPage() {
    return (
        <AppLayout>
            {/* Company Overview */}
            <section className="bg-white rounded-xl shadow-lg p-12">
                <h1 className="text-4xl font-bold mb-8 text-center">About Rail‑Ability Ltd</h1>
                <div className="max-w-4xl mx-auto space-y-6 text-gray-700 text-lg leading-relaxed">
                    <p>
                        Rail‑Ability Ltd is an award-winning UK SME that manufactures and converts specialist,
                        Road-Rail mobile plant to sell into Railway Industries Worldwide for carrying out Railway maintenance,
                        renewals works and new infrastructure installations.
                    </p>
                    <p>
                        Since our establishment in 1999, Rail‑Ability has expanded its activities rapidly to become a
                        comprehensive provider of railway equipment solutions. We now convert a wide range of specialist
                        railway equipment including 360 Excavators, Cranes, Tracked Dozers, 4×4 Lorries, and we manufacture
                        our own Mobile Elevating Work Platforms, Ballast Undercutters, Rail Trailers, various types of
                        hydraulic attachments and Track Access Systems.
                    </p>
                    <p>
                        Operating from our central Midlands factories, Rail‑Ability provides a fully encompassed service
                        to clients, taking projects from the initial concept stage, undertaking mechanical design and
                        systems development, right through to the manufacture, testing, commissioning and certification
                        of the finished working product.
                    </p>
                </div>
            </section>

            {/* Key Statistics */}
            <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                    <div className="text-[#eb8909] text-5xl font-bold mb-2">25+</div>
                    <div className="text-gray-600 font-semibold">Years Experience</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                    <div className="text-[#eb8909] text-5xl font-bold mb-2">500+</div>
                    <div className="text-gray-600 font-semibold">Projects Completed</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                    <div className="text-[#eb8909] text-5xl font-bold mb-2">30+</div>
                    <div className="text-gray-600 font-semibold">Countries Served</div>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-8 text-center">
                    <div className="text-[#eb8909] text-5xl font-bold mb-2">100+</div>
                    <div className="text-gray-600 font-semibold">Team Members</div>
                </div>
            </section>

            {/* Core Values */}
            <section className="bg-gray-100 rounded-xl shadow-lg p-12">
                <h2 className="text-3xl font-bold mb-8 text-center">Our Core Values</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FFD200] rounded-full mb-4">
                            <CheckCircle className="w-8 h-8 text-[#1A1A1A]" />
                        </div>
                        <h3 className="font-bold text-xl mb-3">Quality</h3>
                        <p className="text-gray-700">
                            We maintain the highest standards in manufacturing and conversion processes.
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FFD200] rounded-full mb-4">
                            <Users className="w-8 h-8 text-[#1A1A1A]" />
                        </div>
                        <h3 className="font-bold text-xl mb-3">Safety</h3>
                        <p className="text-gray-700">
                            Safety is paramount in every product we design and deliver.
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FFD200] rounded-full mb-4">
                            <Award className="w-8 h-8 text-[#1A1A1A]" />
                        </div>
                        <h3 className="font-bold text-xl mb-3">Innovation</h3>
                        <p className="text-gray-700">
                            Continuous innovation drives our engineering solutions forward.
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FFD200] rounded-full mb-4">
                            <Globe className="w-8 h-8 text-[#1A1A1A]" />
                        </div>
                        <h3 className="font-bold text-xl mb-3">Global Reach</h3>
                        <p className="text-gray-700">
                            Serving railway industries worldwide with excellence.
                        </p>
                    </div>
                </div>
            </section>

            {/* Our Services */}
            <section className="bg-white rounded-xl shadow-lg p-12">
                <h2 className="text-3xl font-bold mb-8 text-center">Our Services</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <div className="border-l-4 border-[#eb8909] pl-6">
                        <h3 className="font-bold text-xl mb-3">Design & Development</h3>
                        <p className="text-gray-700">
                            From initial concept to detailed mechanical design and systems development,
                            our engineering team brings your vision to life.
                        </p>
                    </div>
                    <div className="border-l-4 border-[#eb8909] pl-6">
                        <h3 className="font-bold text-xl mb-3">Manufacturing</h3>
                        <p className="text-gray-700">
                            State-of-the-art manufacturing facilities in the Midlands produce
                            high-quality railway equipment to exact specifications.
                        </p>
                    </div>
                    <div className="border-l-4 border-[#eb8909] pl-6">
                        <h3 className="font-bold text-xl mb-3">Conversion Services</h3>
                        <p className="text-gray-700">
                            Expert conversion of standard vehicles and equipment into specialist
                            Road-Rail mobile plant.
                        </p>
                    </div>
                    <div className="border-l-4 border-[#eb8909] pl-6">
                        <h3 className="font-bold text-xl mb-3">Testing & Certification</h3>
                        <p className="text-gray-700">
                            Comprehensive testing, commissioning and certification services ensuring
                            full compliance with industry standards.
                        </p>
                    </div>
                </div>
            </section>

            {/* Company History Timeline */}
            <section className="bg-gray-100 rounded-xl shadow-lg p-12">
                <h2 className="text-3xl font-bold mb-12 text-center">Our Journey</h2>
                <div className="max-w-3xl mx-auto space-y-8">
                    <div className="flex gap-6">
                        <div className="flex-shrink-0 w-24 font-bold text-2xl text-[#eb8909]">1999</div>
                        <div className="flex-1 border-l-2 border-[#eb8909] pl-6 pb-8">
                            <h3 className="font-bold text-xl mb-2">Foundation</h3>
                            <p className="text-gray-700">
                                Rail‑Ability Ltd was established with a vision to revolutionize
                                railway maintenance equipment.
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-6">
                        <div className="flex-shrink-0 w-24 font-bold text-2xl text-[#eb8909]">2005</div>
                        <div className="flex-1 border-l-2 border-[#eb8909] pl-6 pb-8">
                            <h3 className="font-bold text-xl mb-2">Expansion</h3>
                            <p className="text-gray-700">
                                Expanded manufacturing capabilities and began serving international markets.
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-6">
                        <div className="flex-shrink-0 w-24 font-bold text-2xl text-[#eb8909]">2015</div>
                        <div className="flex-1 border-l-2 border-[#eb8909] pl-6 pb-8">
                            <h3 className="font-bold text-xl mb-2">Innovation Award</h3>
                            <p className="text-gray-700">
                                Received prestigious UK engineering award for innovation in railway machinery.
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-6">
                        <div className="flex-shrink-0 w-24 font-bold text-2xl text-[#eb8909]">2025</div>
                        <div className="flex-1 border-l-2 border-[#eb8909] pl-6">
                            <h3 className="font-bold text-xl mb-2">Global Leader</h3>
                            <p className="text-gray-700">
                                Recognized as a global leader in specialist railway equipment
                                manufacturing and conversion.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="bg-white rounded-xl shadow-lg p-12 text-center">
                <h2 className="text-3xl font-bold mb-4">Want to Learn More?</h2>
                <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
                    Get in touch with our team to discuss how Rail‑Ability can support your railway infrastructure projects.
                </p>
                <a
                    href="#contact"
                    className="inline-block bg-[#FFD200] text-[#1A1A1A] font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-[#ffbf00] transition"
                >
                    Contact Us Today
                </a>
            </section>
        </AppLayout>
    );
}
