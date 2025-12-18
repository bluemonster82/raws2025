import React, { useState } from "react";
import AppLayout from "../layouts/AppLayout";
import Product3DViewer from "../components/Product3DViewer";
import { Truck, Wrench, Settings, Shield, ChevronRight, Box } from "lucide-react";

type ProductCategory = {
    id: string;
    name: string;
    icon: JSX.Element;
    description: string;
    products: Product[];
};

type Product = {
    id: string;
    name: string;
    description: string;
    features: string[];
    image: string;
    model3D?: string; // Optional 3D model path
};

const productCategories: ProductCategory[] = [
    {
        id: "road-rail",
        name: "Road-Rail Vehicles",
        icon: <Truck className="w-8 h-8" />,
        description: "High-performance vehicles for maintenance and inspection",
        products: [
            {
                id: "rr-excavator",
                name: "360° Road-Rail Excavators",
                description: "Powerful excavators converted for both road and rail operation, ideal for maintenance and construction work.",
                features: [
                    "Full 360° rotation capability",
                    "Quick road-to-rail conversion (under 5 minutes)",
                    "Multiple attachment options",
                    "Advanced safety systems",
                    "Operator comfort cab with climate control"
                ],
                image: "/images/excavator.jpg",
                model3D: "/models/excavator.obj" // 3D model available!
            },
            {
                id: "rr-crane",
                name: "Mobile Rail Cranes",
                description: "Versatile cranes designed for lifting and positioning heavy railway components and materials.",
                features: [
                    "Lifting capacity up to 50 tonnes",
                    "Telescopic boom options",
                    "Precision load control systems",
                    "Stabilization for safe operation",
                    "Remote control capability"
                ],
                image: "/images/crane.jpg"
            },
            {
                id: "rr-dozer",
                name: "Tracked Rail Dozers",
                description: "Heavy-duty dozers for earth moving, ballast management, and site preparation on railway infrastructure.",
                features: [
                    "High pushing power",
                    "GPS-guided blade control",
                    "Low ground pressure tracks",
                    "ROPS/FOPS certified cab",
                    "LED working lights"
                ],
                image: "/images/dozer.jpg"
            },
            {
                id: "rr-truck",
                name: "4×4 Road-Rail Lorries",
                description: "Reliable transport vehicles for personnel, tools, and materials along railway networks.",
                features: [
                    "All-wheel drive capability",
                    "Payload capacity up to 3 tonnes",
                    "Crew cab for up to 6 personnel",
                    "Integrated tool storage",
                    "Communication systems fitted"
                ],
                image: "/images/truck.jpg"
            }
        ]
    },
    {
        id: "specialist-equipment",
        name: "Specialist Equipment",
        icon: <Settings className="w-8 h-8" />,
        description: "Precision-engineered equipment for railway operations",
        products: [
            {
                id: "mewp",
                name: "Mobile Elevating Work Platforms",
                description: "Safe access platforms for overhead line and signaling work on railways.",
                features: [
                    "Working heights up to 18 meters",
                    "Self-propelled operation",
                    "Non-marking outriggers",
                    "Emergency descent system",
                    "Anti-entrapment protection"
                ],
                image: "/images/mewp.jpg"
            },
            {
                id: "undercutter",
                name: "Ballast Undercutters",
                description: "Efficient removal and cleaning of ballast beneath railway tracks.",
                features: [
                    "High productivity rates",
                    "Precision depth control",
                    "Low vibration operation",
                    "Integrated conveyor systems",
                    "Dust suppression technology"
                ],
                image: "/images/undercutter.jpg"
            },
            {
                id: "rail-trailer",
                name: "Rail Trailers",
                description: "Heavy-duty trailers for transporting materials and equipment along rail networks.",
                features: [
                    "Load capacity up to 20 tonnes",
                    "Quick coupling system",
                    "Adjustable deck height",
                    "Braking systems",
                    "Reflective safety markings"
                ],
                image: "/images/trailer.jpg"
            }
        ]
    },
    {
        id: "attachments",
        name: "Hydraulic Attachments",
        icon: <Wrench className="w-8 h-8" />,
        description: "Add-ons and attachments to enhance efficiency",
        products: [
            {
                id: "rail-grab",
                name: "Rail Grabs & Lifting Attachments",
                description: "Specialized attachments for handling rails, sleepers, and other railway components.",
                features: [
                    "Quick-attach compatibility",
                    "Safety lock mechanisms",
                    "Hydraulic rotation",
                    "High-strength construction",
                    "Load capacity indicators"
                ],
                image: "/images/grab.jpg"
            },
            {
                id: "breaker",
                name: "Hydraulic Breakers",
                description: "Heavy-duty breakers for concrete, rock, and old infrastructure demolition.",
                features: [
                    "Multiple energy settings",
                    "Auto-lubrication system",
                    "Noise reduction technology",
                    "Vibration dampening",
                    "Long service intervals"
                ],
                image: "/images/breaker.jpg"
            }
        ]
    },
    {
        id: "access-systems",
        name: "Track Access Systems",
        icon: <Shield className="w-8 h-8" />,
        description: "Safe and efficient track access solutions",
        products: [
            {
                id: "loading-ramp",
                name: "Rail Loading Ramps",
                description: "Heavy-duty ramps for safe loading and unloading of railway equipment.",
                features: [
                    "Adjustable height and angle",
                    "Non-slip surface",
                    "High load capacity",
                    "Weather-resistant finish",
                    "Quick deployment"
                ],
                image: "/images/ramp.jpg"
            },
            {
                id: "outrigger",
                name: "Stabilization Outriggers",
                description: "Precision outrigger systems for stable operation on rail and uneven terrain.",
                features: [
                    "Automatic leveling",
                    "Pressure monitoring",
                    "Corrosion-resistant materials",
                    "Emergency retraction",
                    "Visual level indicators"
                ],
                image: "/images/outrigger.jpg"
            }
        ]
    }
];

export default function ProductsPage() {
    const [selectedCategory, setSelectedCategory] = useState<string>(productCategories[0].id);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [view3D, setView3D] = useState(false); // Toggle between 2D image and 3D model

    const activeCategory = productCategories.find(cat => cat.id === selectedCategory);

    const openProductDetail = (product: Product) => {
        setSelectedProduct(product);
        setView3D(false); // Start with 2D view
    };

    const closeProductDetail = () => {
        setSelectedProduct(null);
        setView3D(false);
    };

    return (
        <AppLayout>
            <section className="bg-white rounded-xl shadow-lg p-12">
                <h1 className="text-4xl font-bold mb-4 text-center">Our Products</h1>
                <p className="text-gray-700 text-center mb-12 max-w-3xl mx-auto">
                    Explore our comprehensive range of railway equipment, from Road-Rail vehicles to
                    specialist tools and access systems.
                </p>

                {/* Category Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {productCategories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition ${selectedCategory === category.id
                                    ? "bg-[#FFD200] text-[#1A1A1A]"
                                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                }`}
                        >
                            {category.icon}
                            <span>{category.name}</span>
                        </button>
                    ))}
                </div>

                {/* Products Grid */}
                {activeCategory && (
                    <div>
                        <h2 className="text-2xl font-bold mb-6">{activeCategory.name}</h2>
                        <p className="text-gray-600 mb-8">{activeCategory.description}</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {activeCategory.products.map((product) => (
                                <div
                                    key={product.id}
                                    onClick={() => openProductDetail(product)}
                                    className="bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:border-[#eb8909] hover:shadow-xl transition cursor-pointer group"
                                >
                                    <div className="relative h-48 overflow-hidden">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                                            onError={(e) => {
                                                e.currentTarget.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23ddd' width='400' height='300'/%3E%3Ctext fill='%23999' font-size='18' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3E${product.name}%3C/text%3E%3C/svg%3E`;
                                            }}
                                        />
                                        {/* 3D Badge if model available */}
                                        {product.model3D && (
                                            <div className="absolute top-2 right-2 bg-[#FFD200] text-[#1A1A1A] px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                                                <Box className="w-3 h-3" />
                                                3D View
                                            </div>
                                        )}
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-bold text-lg mb-2">{product.name}</h3>
                                        <p className="text-gray-600 text-sm">{product.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </section>

            {/* Product Detail Modal */}
            {selectedProduct && (
                <div
                    className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                    onClick={closeProductDetail}
                >
                    <div
                        className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-8">
                            <div className="flex justify-between items-start mb-6">
                                <h2 className="text-3xl font-bold">{selectedProduct.name}</h2>
                                <button
                                    onClick={closeProductDetail}
                                    className="text-gray-400 hover:text-gray-600 text-3xl leading-none"
                                >
                                    ×
                                </button>
                            </div>

                            {/* Toggle 2D/3D View */}
                            {selectedProduct.model3D && (
                                <div className="flex gap-2 mb-4">
                                    <button
                                        onClick={() => setView3D(false)}
                                        className={`px-4 py-2 rounded-lg font-semibold transition ${!view3D
                                                ? "bg-[#FFD200] text-[#1A1A1A]"
                                                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                            }`}
                                    >
                                        📷 Image
                                    </button>
                                    <button
                                        onClick={() => setView3D(true)}
                                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition ${view3D
                                                ? "bg-[#FFD200] text-[#1A1A1A]"
                                                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                                            }`}
                                    >
                                        <Box className="w-4 h-4" />
                                        3D Model
                                    </button>
                                </div>
                            )}

                            {/* Image or 3D Viewer */}
                            <div className="mb-6 h-96 bg-gray-100 rounded-lg overflow-hidden">
                                {view3D && selectedProduct.model3D ? (
                                    <Product3DViewer
                                        objUrl={selectedProduct.model3D}
                                        productName={selectedProduct.name}
                                    />
                                ) : (
                                    <img
                                        src={selectedProduct.image}
                                        alt={selectedProduct.name}
                                        className="w-full h-full object-contain"
                                        onError={(e) => {
                                            e.currentTarget.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect fill='%23ddd' width='800' height='600'/%3E%3Ctext fill='%23999' font-size='24' x='50%25' y='50%25' text-anchor='middle' dy='.3em'%3E${selectedProduct.name}%3C/text%3E%3C/svg%3E`;
                                        }}
                                    />
                                )}
                            </div>

                            <p className="text-gray-700 mb-6">{selectedProduct.description}</p>

                            <h3 className="font-bold text-xl mb-4">Key Features:</h3>
                            <ul className="space-y-2 mb-8">
                                {selectedProduct.features.map((feature, index) => (
                                    <li key={index} className="flex items-start gap-2">
                                        <ChevronRight className="w-5 h-5 text-[#eb8909] flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="flex gap-4">
                                <button className="flex-1 bg-[#FFD200] text-[#1A1A1A] font-bold py-3 px-6 rounded-lg hover:bg-[#ffbf00] transition">
                                    Request Quote
                                </button>
                                <button className="flex-1 bg-[#eb8909] text-white font-bold py-3 px-6 rounded-lg hover:bg-[#d97808] transition">
                                    Contact Sales
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
