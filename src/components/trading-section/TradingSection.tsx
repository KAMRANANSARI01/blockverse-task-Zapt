import React, { useState } from "react";

// Dummy data for each tab
const data = {
  derivatives: [
    {
      pair: "BTCUSDT",
      price: "103,800.1",
      change: "+0.32%",
      changeColor: "text-[#10B981]",
      icon: "https://storage.googleapis.com/a1aa/image/0d07783d-5813-48cd-01ac-c2509cbd72fd.jpg",
      chart:
        "https://storage.googleapis.com/a1aa/image/855ba0da-8da5-49b6-2de4-cad0f9c50f2b.jpg",
    },
    {
      pair: "ETHUSDT",
      price: "2,483",
      change: "-0.12%",
      changeColor: "text-[#EF4444]",
      icon: "https://storage.googleapis.com/a1aa/image/f6ee44e9-152f-43ef-183f-9a19f3bdf987.jpg",
      chart:
        "https://storage.googleapis.com/a1aa/image/665d9983-1d57-4b23-460d-92dd0d7f2586.jpg",
    },
    {
      pair: "BTCUSDT",
      price: "103,800.1",
      change: "+0.32%",
      changeColor: "text-[#10B981]",
      icon: "https://storage.googleapis.com/a1aa/image/0d07783d-5813-48cd-01ac-c2509cbd72fd.jpg",
      chart:
        "https://storage.googleapis.com/a1aa/image/855ba0da-8da5-49b6-2de4-cad0f9c50f2b.jpg",
    },
    {
      pair: "BTCUSDT",
      price: "103,800.1",
      change: "+0.32%",
      changeColor: "text-[#10B981]",
      icon: "https://storage.googleapis.com/a1aa/image/0d07783d-5813-48cd-01ac-c2509cbd72fd.jpg",
      chart:
        "https://storage.googleapis.com/a1aa/image/855ba0da-8da5-49b6-2de4-cad0f9c50f2b.jpg",
    },
    {
      pair: "BTCUSDT",
      price: "103,800.1",
      change: "+0.32%",
      changeColor: "text-[#10B981]",
      icon: "https://storage.googleapis.com/a1aa/image/0d07783d-5813-48cd-01ac-c2509cbd72fd.jpg",
      chart:
        "https://storage.googleapis.com/a1aa/image/855ba0da-8da5-49b6-2de4-cad0f9c50f2b.jpg",
    },
  ],
  coins: [
    {
      pair: "SOLUSDT",
      price: "168.32",
      change: "+1.04%",
      changeColor: "text-[#10B981]",
      icon: "https://cryptologos.cc/logos/solana-sol-logo.png",
      chart:
        "https://storage.googleapis.com/a1aa/image/855ba0da-8da5-49b6-2de4-cad0f9c50f2b.jpg",
    },
    {
      pair: "ADAUSDT",
      price: "0.372",
      change: "-0.52%",
      changeColor: "text-[#EF4444]",
      icon: "https://cryptologos.cc/logos/cardano-ada-logo.png",
      chart:
        "https://storage.googleapis.com/a1aa/image/665d9983-1d57-4b23-460d-92dd0d7f2586.jpg",
    },
  ],
};

type Tab = "derivatives" | "coins";

const TradingSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>("derivatives");


  return (
    <section className="bg-black text-[#B1B5C3] min-h-screen p-6">
      <div className="container mx-auto px-4">
        {/* content section */}

        <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
          <div>
            <h2 className="text-[#FFBE38] font-semibold text-[36px] leading-6">
              Most Trending Tokens
            </h2>
            <p className="text-xs leading-4 mt-5 mb-4 max-w-md">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
              <br />
              Lorem Ipsum has been the industry's standard
            </p>
          </div>
          <button className="bg-[#2B2F3A] text-[#B1B5C3] text-xs px-4 py-2 rounded-md flex items-center gap-2 hover:bg-[#3B3F4A] transition">
            Market Overview
            <i className="fas fa-arrow-right text-xs"></i>
          </button>
        </div>
        {/* table section start */}

        <div className="flex flex-col lg:flex-row gap-6">
          {/* -- Left Table -- */}

          <div className="bg-[#1E222B] rounded-lg p-4 flex-1 max-w-full lg:max-w-[720px] text-[10px] text-[#6B7280] font-semibold">
            {/* Tabs */}
            <div className="flex border-b border-[#2B2F3A] mb-3 select-none text-[11px]">
              <div
                className={`flex-1 px-2 py-1 cursor-pointer text-center ${
                  activeTab === "derivatives"
                    ? "text-white border-b-2 border-[#FFB800]"
                    : "hover:text-white"
                }`}
                onClick={() => setActiveTab("derivatives")}
              >
                Hot Derivatives
              </div>
              <div
                className={`flex-1 px-2 py-1 cursor-pointer text-center ${
                  activeTab === "coins"
                    ? "text-white border-b-2 border-[#FFB800]"
                    : "hover:text-white"
                }`}
                onClick={() => setActiveTab("coins")}
              >
                Hot Coins
              </div>
            </div>

            {/* Table Header */}
            <div className="grid grid-cols-6 ">
              <div className="col-span-2">Trading Pairs</div>
              <div>Last Price</div>
              <div>24H Change</div>
              <div>Chart</div>
              <div>Trade</div>
            </div>

            {/* Table Rows */}
            <div className="space-y-2 mt-2">
              {data[activeTab].map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-6 items-center px-2 text-[10px] text-white hover:bg-[#2B2F3A] rounded transition-all"
                >
                  <div className="col-span-2 flex items-center gap-2 py-2">
                    <img
                      src={item.icon}
                      alt={item.pair}
                      className="w-4 h-4 rounded-full"
                    />
                    <span className="font-semibold">{item.pair}</span>
                  </div>
                  <div>{item.price}</div>
                  <div className={`${item.changeColor} font-semibold`}>
                    {item.change}
                  </div>
                  <div>
                    <img src={item.chart} alt="chart" className="w-10 h-3" />
                  </div>
                  <div>
                    <button className="bg-[#FFB800] text-[#1E222B] text-[9px] font-semibold px-3 py-1 rounded">
                      Trade
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* -- Right Panel -- */}
          <div className="flex flex-col gap-6 w-full max-w-xs bg-[#1E222B] rounded-lg">
            {/* <!-- Top Gainers --> */}
            <div  className=" px-4 pt-4">
              <h3 className="text-white font-semibold text-xs mb-3">
                Top Gainers
              </h3>
              <div className="space-y-3 text-[10px]">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <img
                      alt="BTCUSDT token icon with yellow background and BTC letters"
                      className="w-4 h-4 rounded-full"
                      height="16"
                      src="https://storage.googleapis.com/a1aa/image/0d07783d-5813-48cd-01ac-c2509cbd72fd.jpg"
                      width="16"
                    />
                    <span className="text-white font-semibold">BTCUSDT</span>
                  </div>
                  <div className="text-white font-semibold">103,800.1</div>
                  <div className="text-[#EF4444] font-semibold text-[9px]">
                    -0.32%
                  </div>
                  <img
                    alt="red downward trend line chart for BTCUSDT"
                    className="w-10 h-3"
                    height="12"
                    src="https://storage.googleapis.com/a1aa/image/96569df1-25c0-4701-087c-8a81e5ea4d09.jpg"
                    width="40"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <img
                      alt="BTCUSDT token icon with yellow background and BTC letters"
                      className="w-4 h-4 rounded-full"
                      height="16"
                      src="https://storage.googleapis.com/a1aa/image/0d07783d-5813-48cd-01ac-c2509cbd72fd.jpg"
                      width="16"
                    />
                    <span className="text-white font-semibold">BTCUSDT</span>
                  </div>
                  <div className="text-white font-semibold">103,800.1</div>
                  <div className="text-[#EF4444] font-semibold text-[9px]">
                    -0.24%
                  </div>
                  <img
                    alt="red downward trend line chart for BTCUSDT"
                    className="w-10 h-3"
                    height="12"
                    src="https://storage.googleapis.com/a1aa/image/96569df1-25c0-4701-087c-8a81e5ea4d09.jpg"
                    width="40"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <img
                      alt="BTCUSDT token icon with yellow background and BTC letters"
                      className="w-4 h-4 rounded-full"
                      height="16"
                      src="https://storage.googleapis.com/a1aa/image/0d07783d-5813-48cd-01ac-c2509cbd72fd.jpg"
                      width="16"
                    />
                    <span className="text-white font-semibold">BTCUSDT</span>
                  </div>
                  <div className="text-white font-semibold">103,800.1</div>
                  <div className="text-[#10B981] font-semibold text-[9px]">
                    +0.52%
                  </div>
                  <img
                    alt="green upward trend line chart for BTCUSDT"
                    className="w-10 h-3"
                    height="12"
                    src="https://storage.googleapis.com/a1aa/image/855ba0da-8da5-49b6-2de4-cad0f9c50f2b.jpg"
                    width="40"
                  />
                </div>
              </div>
            </div>
            {/* <!-- New Listings --> */}
            <div className=" px-4">
              <h3 className="text-white font-semibold text-xs mb-3">
                New Listings
              </h3>
              <div className="space-y-3 text-[10px]">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <img
                      alt="BTCUSDT token icon with yellow background and BTC letters"
                      className="w-4 h-4 rounded-full"
                      height="16"
                      src="https://storage.googleapis.com/a1aa/image/0d07783d-5813-48cd-01ac-c2509cbd72fd.jpg"
                      width="16"
                    />
                    <span className="text-white font-semibold">BTCUSDT</span>
                  </div>
                  <div className="text-white font-semibold">103,800.1</div>
                  <div className="text-[#10B981] font-semibold text-[9px]">
                    +0.32%
                  </div>
                  <img
                    alt="green upward trend line chart for BTCUSDT"
                    className="w-10 h-3"
                    height="12"
                    src="https://storage.googleapis.com/a1aa/image/855ba0da-8da5-49b6-2de4-cad0f9c50f2b.jpg"
                    width="40"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <img
                      alt="BTCUSDT token icon with yellow background and BTC letters"
                      className="w-4 h-4 rounded-full"
                      height="16"
                      src="https://storage.googleapis.com/a1aa/image/0d07783d-5813-48cd-01ac-c2509cbd72fd.jpg"
                      width="16"
                    />
                    <span className="text-white font-semibold">BTCUSDT</span>
                  </div>
                  <div className="text-white font-semibold">103,800.1</div>
                  <div className="text-[#10B981] font-semibold text-[9px]">
                    +0.32%
                  </div>
                  <img
                    alt="green upward trend line chart for BTCUSDT"
                    className="w-10 h-3"
                    height="12"
                    src="https://storage.googleapis.com/a1aa/image/855ba0da-8da5-49b6-2de4-cad0f9c50f2b.jpg"
                    width="40"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <img
                      alt="BTCUSDT token icon with yellow background and BTC letters"
                      className="w-4 h-4 rounded-full"
                      height="16"
                      src="https://storage.googleapis.com/a1aa/image/0d07783d-5813-48cd-01ac-c2509cbd72fd.jpg"
                      width="16"
                    />
                    <span className="text-white font-semibold">BTCUSDT</span>
                  </div>
                  <div className="text-white font-semibold">103,800.1</div>
                  <div className="text-[#10B981] font-semibold text-[9px]">
                    +0.32%
                  </div>
                  <img
                    alt="green upward trend line chart for BTCUSDT"
                    className="w-10 h-3"
                    height="12"
                    src="https://storage.googleapis.com/a1aa/image/855ba0da-8da5-49b6-2de4-cad0f9c50f2b.jpg"
                    width="40"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <img
                      alt="BTCUSDT token icon with yellow background and BTC letters"
                      className="w-4 h-4 rounded-full"
                      height="16"
                      src="https://storage.googleapis.com/a1aa/image/0d07783d-5813-48cd-01ac-c2509cbd72fd.jpg"
                      width="16"
                    />
                    <span className="text-white font-semibold">BTCUSDT</span>
                  </div>
                  <div className="text-white font-semibold">103,800.1</div>
                  <div className="text-[#10B981] font-semibold text-[9px]">
                    +0.32%
                  </div>
                  <img
                    alt="green upward trend line chart for BTCUSDT"
                    className="w-10 h-3"
                    height="12"
                    src="https://storage.googleapis.com/a1aa/image/855ba0da-8da5-49b6-2de4-cad0f9c50f2b.jpg"
                    width="40"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TradingSection;
