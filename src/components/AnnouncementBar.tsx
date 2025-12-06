const AnnouncementBar = () => {
  const announcements = [
    "Extra 5% Off On Prepaid Orders, Use Coupon Prepay5 at Checkout",
    "We deliver anywhere in the world",
    "Handmade and Genuine Leather Kolhapuri Chappals",
  ];

  return (
    <div className="bg-brand-navy text-white py-2 overflow-hidden">
      <div className="animate-[scroll_30s_linear_infinite] whitespace-nowrap flex">
        {[...announcements, ...announcements].map((text, index) => (
          <span key={index} className="inline-flex items-center mx-8 text-sm">
            {text}
            <span className="mx-8">•</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
