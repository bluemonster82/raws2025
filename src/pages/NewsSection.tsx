import React from "react";
import newsData from "../data/news.json";

export default function NewsSection() {
    return (
        <section id="news" className="bg-gray-100 rounded-xl shadow-lg p-12">
            <h2 className="text-3xl font-bold mb-8 text-center">Latest News</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {newsData.map((item) => (
                    <div key={item.id} className="bg-white rounded-lg shadow p-6">
                        <img src={item.image} alt={item.title} className="rounded mb-4 object-cover w-full h-48" />
                        <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                        <p className="text-gray-500 text-sm mb-2">{item.date}</p>
                        <p className="text-gray-700">{item.summary}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
