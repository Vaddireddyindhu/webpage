


import { useState } from "react";

const TrendingProducts = ({ products }) => {
    const [activeTab, setActiveTab] = useState("new");
    const [startIndex, setStartIndex] = useState(0);

    const currentProducts = products[activeTab];
    const visibleProducts = currentProducts.slice(startIndex, startIndex + 5);

    const handleNext = () => {
        if (startIndex + 5 < currentProducts.length) {
            setStartIndex(startIndex + 1);
            console.log(startIndex)
        }
    };

    const handlePrev = () => {
        if (startIndex > 0) {
            setStartIndex(startIndex - 1);
            console.log(startIndex)
        }
    };

    return (
        <div className="bg-gray-100 p-10 mt-10">

            <div className="flex justify-between items-center mb-6 border-b-2 border-b-gray-300 ">
                <div className="flex gap-6 items-center">
                    <h2 className="text-xl font-bold">Our Trending Products</h2>

                    <div className="flex gap-4 text-sm ">
                        <button
                            onClick={() => {
                                setActiveTab("new");
                                setStartIndex(0);
                                console.log(activeTab)
                            }}
                            className={
                                activeTab === "new"
                                    ? "text-blue-600 border-b-2 border-blue-600"
                                    : "text-gray-500"
                            }

                        >
                            New Products
                        </button>

                        <button
                            onClick={() => {
                                setActiveTab("best");
                                setStartIndex(0);
                                console.log(activeTab)
                            }}
                            className={
                                activeTab === "best"
                                    ? "text-blue-600 border-b-2 border-blue-600"
                                    : "text-gray-500"
                            }
                        >
                            Best Selling
                        </button>

                        <button
                            onClick={() => {
                                setActiveTab("featured");
                                setStartIndex(0);
                                console.log(activeTab)
                            }}
                            className={
                                activeTab === "featured"
                                    ? "text-blue-600 border-b-2 border-blue-600"
                                    : "text-gray-500"
                            }
                        >
                            Featured Products
                        </button>
                    </div>
                </div>

                <div className="flex gap-2">
                    <button onClick={handlePrev} className="bg-white shadow px-3 py-1 rounded">
                        ←
                    </button>
                    <button onClick={handleNext} className="bg-white shadow px-3 py-1 rounded">
                        →
                    </button>
                </div>
            </div>

            <div className="flex gap-6 overflow-hidden">
                {visibleProducts.map((product) => (
                    <div key={product.id} className="bg-white p-4 rounded shadow w-60">
                        <img
                            src={product.image}
                            className="h-45 w-full object-cover"
                        />
                        <h3 className="mt-3 font-semibold">{product.name}</h3>
                        <p className="text-gray-500">₹{product.price}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TrendingProducts;

