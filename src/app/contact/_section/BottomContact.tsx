const BottomContact = () => {
  return (
    <section className="w-full px-1 sm:px-0">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif leading-tight mb-4 sm:mb-6">
        What to Expect in Your First Chat
      </h2>
      <div className="w-full max-w-[700px] text-gray-700 leading-relaxed">
        <p className="text-sm sm:text-base font-sans mb-5">
          This initial call is simply a no-pressure conversation to understand
          your goals and give you a clear roadmap. You&apos;ll need to share
          just two things:
        </p>
        <ol className="text-sm sm:text-base font-sans mb-6 font-bold text-gray-900 list-decimal pl-6 space-y-2">
          <li>The rough price of the property you&apos;re interested in.</li>
          <li>Your general household earnings (a ballpark figure is fine).</li>
        </ol>
        <p className="text-sm sm:text-base font-sans mb-5">
          Our team is dedicated to providing personalised support throughout
          your journey. We understand that every client&apos;s needs are unique,
          and we are here to listen and guide you.
        </p>
        <p className="text-sm sm:text-base font-sans mb-5">
          Whether you&apos;re a first-time buyer or looking to invest, we offer
          tailored solutions that align with your financial goals. Our experts
          will help you navigate the options available to you.
        </p>
        <p className="text-sm sm:text-base font-sans">
          With our extensive knowledge of the market, we can provide insights
          and recommendations that empower you to make informed decisions. Your
          satisfaction is our priority, and we look forward to assisting you.
        </p>
      </div>
    </section>
  );
};

export default BottomContact;
