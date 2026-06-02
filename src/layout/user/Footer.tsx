import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#F4F6FB] border-t">
      <div className="w-full mx-auto px-4 md:px-16 py-20">
        
        <div className="flex flex-col md:flex-row justify-between gap-14">

          {/* Brand */}
          <div className="flex flex-col gap-6 max-w-sm">
            <h2 className="text-2xl font-bold text-[#4338CA]">
              SkillSwap+
            </h2>

            <p className="text-gray-500 leading-8 text-lg">
              © 2024 SkillSwap+. Empowering global
              skill exchange through the Digital
              Curator methodology.
            </p>
          </div>

          {/* Explore */}
          <div className="flex flex-col gap-5">
            <h3 className="font-semibold text-xl text-[#1E3A8A]">
              Explore
            </h3>

            <div className="flex flex-col gap-4 text-gray-500">
              <Link href="#" className="hover:text-[#4338CA] transition">
                Find Skills
              </Link>

              <Link href="#" className="hover:text-[#4338CA] transition">
                Stories
              </Link>

              <Link href="#" className="hover:text-[#4338CA] transition">
                Pricing
              </Link>
            </div>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-5">
            <h3 className="font-semibold text-xl text-[#1E3A8A]">
              Legal
            </h3>

            <div className="flex flex-col gap-4 text-gray-500">
              <Link href="#" className="hover:text-[#4338CA] transition">
                Terms of Service
              </Link>

              <Link href="#" className="hover:text-[#4338CA] transition">
                Privacy Policy
              </Link>
            </div>
          </div>

          {/* Support */}
          <div className="flex flex-col gap-5">
            <h3 className="font-semibold text-xl text-[#1E3A8A]">
              Support
            </h3>

            <div className="flex flex-col gap-4 text-gray-500">
              <Link href="#" className="hover:text-[#4338CA] transition">
                Help Center
              </Link>

              <Link href="#" className="hover:text-[#4338CA] transition">
                Contact Us
              </Link>

              <Link href="#" className="hover:text-[#4338CA] transition">
                About Us
              </Link>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;