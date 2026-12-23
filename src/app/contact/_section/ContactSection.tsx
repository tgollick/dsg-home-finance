import Hero from "./Hero";
import BottomContact from "./BottomContact";
import { ContactForm } from "../_components/ContactForm";

const ContactSection = () => {
  return (
    <div className="w-full bg-white text-black">
      <Hero />
      <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 pb-16 sm:pb-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Form appears first on mobile, floats into hero on desktop right column */}
          <div className="order-1 lg:order-2 lg:col-span-5 -mt-12 sm:-mt-16 lg:-mt-44">
            <ContactForm />
          </div>

          {/* Expectations section sits below form on mobile, left column on desktop */}
          <div className="order-2 lg:order-1 lg:col-span-7 pt-2 sm:pt-4 lg:pt-12">
            <BottomContact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
