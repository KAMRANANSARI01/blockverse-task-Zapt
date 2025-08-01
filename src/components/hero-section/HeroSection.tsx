
import { FaApple, FaGoogle } from "react-icons/fa";
import bitcard from "../../assets/image/hero-section/bitcoin-card.png";
import ethcard from "../../assets/image/hero-section/etherium-card.png";
import litecard from "../../assets/image/hero-section/lightcoin-card.png";

const HeroSection: React.FC = () => {
  return (
    <section
      className="relative w-full h-screen  bg-cover bg-center text-white hero"
    
    >
      {/* 📦 Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-60 z-10" />

      {/* 🔤 Hero Content */}
      <div className="relative z-20  flex flex-col md:flex-row  justify-between h-full px-6 md:px-16 py-6">
        {/* ⬅️ Left Section */}
        <div className="md:w-1/2  text-center md:text-left py-6">
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-[#FFBE38] leading-tight">
            Build Wealth with <br /> Crypto
          </h1>
          <p className="mt-4 text-[18px] font-normal text-gray-200 max-w-md">
            Join the growing community on Zaptrade – the trusted destination for
            effortless crypto investing and trading.
          </p>

          {/* Input + SignUp */}
          <div className="flex py-4   item-center my-3">

      <div className="relative w-full max-w-md">
      <input
        type="text"
        placeholder="Email / Phone number"
        className="w-full bg-black border border-gray-600 placeholder-[#4B5563] text-white rounded-md py-2 pr-24 pl-4 focus:outline-none"
      />
      <button
        className="absolute top-[20.8px] -translate-y-1/2 right-1 bg-yellow-400 text-black px-4 py-1 rounded-sm hover:bg-yellow-300 transition"
      >
        Sign Up
      </button>
    </div>

          {/* Google / Apple Buttons */}
          <div className="flex items-center gap-3 ml-3 justify-center md:justify-start">
            <span className="text-sm text-gray-300">or</span>
          <div className="flex px-3 py-3 bg-amber-400 gap-x-1 border-gray-600 rounded-lg">
              <button className=" hover:opacity-90">
              <FaGoogle /> 
            </button>
            <button className=" hover:opacity-90">
              <FaApple /> 
            </button>
          </div>
          </div>
          </div>
        </div>

        {/* ➡️ Right Section - Floating Coin Cards */}
        <div className="relative w-full md:w-1/2 h-[500px] mt-12 md:mt-0">
          {/* BTC */}
          <img
            src={bitcard}
            className="absolute top-18 left-12 w-32 sm:w-36"
            alt="btc"
          />
          {/* ETH */}
          <img
            src={ethcard}
            className="absolute bottom-30 left-35 w-28 sm:w-32"
            alt="eth"
          />
          {/* USDT */}
          <img
            src={litecard}
            className="absolute top-30 right-0 w-[60px] sm:w-32"
            alt="usdt"
          />
          {/* DOGE */}
          <img
            src={litecard}
            className="absolute top-3 right-36 w-28 sm:w-32"
            alt="doge"
          />
          {/* SOLANA */}
          <img
            src={litecard}
            className="absolute bottom-40 right-2 transform -translate-x-1/2 w-15 sm:w-32"
            alt="sol"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
