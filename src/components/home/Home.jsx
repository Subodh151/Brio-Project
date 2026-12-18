import { Link } from "react-router-dom";
import screenImage from "../../../assets/food.jpg";
import logo from "../../../assets/Logo.jpg";
import SignatureDish from "./SignatureDish";
import FoodGallery from "./FoodGallery";
import CustomerReviews from "./CustomerReviews";
import ContactUs from "./ContactUs";
import Footer from "./footer/Footer";

const Home = () => {
  const savedUser = (() => {
    try {
      const data = localStorage.getItem("brio_user");
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  })();

  const scrollToSpecial = () => {
    const el = document.getElementById("signature-dishes");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full min-h-screen text-white">
      {/* Hero section */}
      <section className="relative w-full h-screen overflow-hidden flex flex-col justify-between select-none">
        {/* Background Image: z-0 keeps it visible in front of container background */}
        <img
          src={screenImage}
          alt="Delicious gourmet dishes"
          className="absolute inset-0 w-full h-full object-cover object-right md:object-center z-0 pointer-events-none"
        />

        {/* Ambient dark gradient overlay to ensure high text contrast and cinematic feel */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/45 to-transparent z-0 pointer-events-none" />

        <nav className="absolute top-8 left-0 flex justify-between items-center text-white text-2xl w-full px-8 z-10">
          <div className="flex gap-8 absolute left-130">
            <span className="cursor-pointer hover:text-orange-400 transition ease-in-out duration-300">Home</span>
            <span className="cursor-pointer hover:text-orange-400 transition ease-in-out duration-300" onClick={scrollToSpecial}>Explore</span>
            <Link to="/about" className="cursor-pointer hover:text-orange-400 transition ease-in-out duration-300">About</Link>
            <Link to="/menu" className="cursor-pointer hover:text-orange-400 transition ease-in-out duration-300">Menus</Link>
            <span className="cursor-pointer hover:text-orange-400 transition ease-in-out duration-300" onClick={scrollToSpecial}>Special</span>
          </div>
        </nav>

        <Link
          to="/profile"
          aria-label="Open profile"
          className="absolute top-6 right-10 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 hover:bg-orange-500/90 border border-white/25 backdrop-blur-sm text-white text-sm font-sans font-medium transition ease-in-out duration-300 z-10 cursor-pointer"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '22px' }}>
            account_circle
          </span>
          <span>{savedUser?.name || "Profile"}</span>
        </Link>

        <h1 className="absolute text-3xl top-3 left-10 cursor-pointer z-10">Brio</h1>
        <img src={logo} alt="Brio logo" className="absolute h-10 top-2.5 left-27 z-10 rounded-sm" />

        {/* Main hero title */}
        <div className="absolute top-80 text-4xl left-8 z-10">
          <h1>Taste the Food that</h1>
          <h1>Brings Home to your Plate</h1>
        </div>

        {/* Explore Button: clicking smoothly scrolls down to the Special Dishes section */}
        <button
          onClick={scrollToSpecial}
          className="absolute bottom-70 border py-4 px-8 rounded-[150px] text-2xl left-10 cursor-pointer hover:bg-orange-600 transition ease-in-out duration-300 z-10"
        >
          Explore
        </button>
      </section>

      {/* Special Dish Categories Section */}
      <SignatureDish />

      {/* 3x4 Real Food Gallery Section */}
      <FoodGallery />

      {/* Reviews & Diners Acclaim Section */}
      <CustomerReviews />

      {/* Contact Us Section */}
      <ContactUs />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;