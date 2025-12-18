import React from "react";
import { Link } from "react-router-dom";
import AppLayout from "../layouts/AppLayout";
import NewsSection from "./NewsSection";
import { ArrowRight, Building2, Wrench, Users, Award } from "lucide-react";

export default function HomePage() {
    return (
        <AppLayout>

            {/* About Preview Section */}
            <section id="about" className="bg-white rounded-xl shadow-lg p-12">
                <h2 className="text-3xl font-bold mb-6 text-center">About Rail‑Ability</h2>
                <p className="text-gray-700 max-w-3xl mx-auto text-center mb-6">
                    Rail‑Ability Ltd is an award-winning UK SME that manufactures and converts specialist,
                    Road-Rail mobile plant to sell into Railway Industries Worldwide for carrying out Railway maintenance,
                    renewals works and new infrastructure installations.
                </p>
                <p className="text-gray-700 max-w-3xl mx-auto text-center mb-8">
                    Since 1999, we've expanded to become a comprehensive provider of railway equipment solutions,
                    offering everything from design and manufacturing to testing and certification.
                </p>
                <div className="text-center">
                    <Link
                        to="/about"
                        className="inline-flex items-center gap-2 bg-[#eb8909] text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-[#d97808] transition"
                    >
                        Learn More About Us
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>

            {/* Quick Stats */}
            <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-[#eb8909] to-[#d97808] rounded-xl shadow-lg p-6 text-center text-white">
                    <div className="text-4xl font-bold mb-2">25+</div>
                    <div className="text-sm font-semibold">Years Experience</div>
                </div>
                <div className="bg-gradient-to-br from-[#FFD200] to-[#ffbf00] rounded-xl shadow-lg p-6 text-center text-[#1A1A1A]">
                    <div className="text-4xl font-bold mb-2">500+</div>
                    <div className="text-sm font-semibold">Projects Completed</div>
                </div>
                <div className="bg-gradient-to-br from-[#323437] to-[#1A1A1A] rounded-xl shadow-lg p-6 text-center text-white">
                    <div className="text-4xl font-bold mb-2">30+</div>
                    <div className="text-sm font-semibold">Countries Served</div>
                </div>
                <div className="bg-gradient-to-br from-[#4a5568] to-[#2d3748] rounded-xl shadow-lg p-6 text-center text-white">
                    <div className="text-4xl font-bold mb-2">100+</div>
                    <div className="text-sm font-semibold">Team Members</div>
                </div>
            </section>

            {/* News Section */}
            <NewsSection />

            {/* Products Preview Section */}
            <section id="products" className="bg-gray-100 rounded-xl shadow-lg p-12">
                <h2 className="text-3xl font-bold mb-6 text-center">Our Product Range</h2>
                <p className="text-gray-700 text-center mb-8 max-w-3xl mx-auto">
                    We manufacture and convert a comprehensive range of specialist railway equipment,
                    from Road-Rail vehicles to precision tools and attachments.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FFD200] rounded-full mb-4">
                            <Building2 className="w-8 h-8 text-[#1A1A1A]" />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Road-Rail Vehicles</h3>
                        <p className="text-gray-600 text-sm mb-3">
                            Excavators, cranes, dozers, and 4×4 lorries
                        </p>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FFD200] rounded-full mb-4">
                            <Wrench className="w-8 h-8 text-[#1A1A1A]" />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Specialist Equipment</h3>
                        <p className="text-gray-600 text-sm mb-3">
                            MEWPs, undercutters, and rail trailers
                        </p>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FFD200] rounded-full mb-4">
                            <Users className="w-8 h-8 text-[#1A1A1A]" />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Hydraulic Attachments</h3>
                        <p className="text-gray-600 text-sm mb-3">
                            Grabs, breakers, and lifting attachments
                        </p>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-xl transition">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FFD200] rounded-full mb-4">
                            <Award className="w-8 h-8 text-[#1A1A1A]" />
                        </div>
                        <h3 className="font-bold text-lg mb-2">Track Access Systems</h3>
                        <p className="text-gray-600 text-sm mb-3">
                            Loading ramps and stabilization equipment
                        </p>
                    </div>
                </div>
                <div className="text-center">
                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 bg-[#eb8909] text-white font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-[#d97808] transition"
                    >
                        View Full Product Catalog
                        <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>

            {/* Services Overview */}
            <section className="bg-white rounded-xl shadow-lg p-12">
                <h2 className="text-3xl font-bold mb-8 text-center">Our Services</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="text-center p-6 border-2 border-gray-200 rounded-lg hover:border-[#eb8909] transition">
                        <h3 className="font-bold text-lg mb-3 text-[#eb8909]">Design & Development</h3>
                        <p className="text-gray-600 text-sm">
                            From concept to detailed mechanical design and systems development
                        </p>
                    </div>
                    <div className="text-center p-6 border-2 border-gray-200 rounded-lg hover:border-[#eb8909] transition">
                        <h3 className="font-bold text-lg mb-3 text-[#eb8909]">Manufacturing</h3>
                        <p className="text-gray-600 text-sm">
                            State-of-the-art facilities producing high-quality equipment
                        </p>
                    </div>
                    <div className="text-center p-6 border-2 border-gray-200 rounded-lg hover:border-[#eb8909] transition">
                        <h3 className="font-bold text-lg mb-3 text-[#eb8909]">Conversion Services</h3>
                        <p className="text-gray-600 text-sm">
                            Expert conversion of vehicles into specialist Road-Rail plant
                        </p>
                    </div>
                    <div className="text-center p-6 border-2 border-gray-200 rounded-lg hover:border-[#eb8909] transition">
                        <h3 className="font-bold text-lg mb-3 text-[#eb8909]">Testing & Certification</h3>
                        <p className="text-gray-600 text-sm">
                            Comprehensive testing ensuring full industry compliance
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="bg-gradient-to-r from-[#323437] to-[#1A1A1A] rounded-xl shadow-lg p-12 text-center text-white">
                <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
                <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                    Contact our team to discuss your railway infrastructure needs and discover how we can help bring your project to life.
                </p>
                <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
                    <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-[#FFD200]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span>mail@railability.co.uk</span>
                    </div>
                    <div className="hidden md:block text-[#FFD200]">|</div>
                    <div className="flex items-center gap-2">
                        <svg className="w-5 h-5 text-[#FFD200]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span>+44 1785 214747</span>
                    </div>
                </div>
                <a
                    href="mailto:mail@railability.co.uk"
                    className="inline-block bg-[#FFD200] text-[#1A1A1A] font-bold py-3 px-8 rounded-lg shadow-lg hover:bg-[#ffbf00] transition"
                >
                    Get in Touch
                </a>
            </section>

        </AppLayout>
    );
}
