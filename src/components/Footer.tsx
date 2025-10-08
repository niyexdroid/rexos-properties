import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-white text-primary py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-b border-gray-200 py-8">
          {/* Customer Care */}
          <div>
            <h3 className="font-bold text-primary mb-4">Customer Care</h3>
            <div className="mb-4">
              <p className="text-primary opacity-70 text-sm">Phone</p>
              <p className="font-semibold text-primary">+ (234) 8063708995</p>
            </div>
            <div className="mb-4">
              <p className="text-primary opacity-70 text-sm">Email</p>
              <p className="font-semibold text-primary">
                Info@Rexosproperties.com
              </p>
            </div>
            <div>
              <p className="text-primary opacity-70 text-sm">Whatsapp</p>
              <p className="font-semibold text-primary">+ (234) 8063708995</p>
            </div>
          </div>

          {/* Rexosproperties Info */}
          <div>
            <h3 className="font-bold text-primary mb-4">
              Rexosproperties Info
            </h3>
            <ul className="text-primary opacity-70 space-y-2">
              <li>
                <Link
                  href="/about"
                  className="hover:text-primary hover:opacity-100"
                >
                  About Rexosproperties
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-primary hover:opacity-100"
                >
                  Terms and Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="hover:text-primary hover:opacity-100"
                >
                  FAQ&apos;s
                </Link>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="font-bold text-primary mb-4">Follow Us</h3>
            <div className="flex space-x-4 items-center">
              <a href="#" aria-label="Facebook" className="group">
                <Image
                  src="/assets/fb-logo.jpg"
                  alt="Facebook"
                  width={32}
                  height={32}
                  className="rounded-md opacity-80 group-hover:opacity-100 transition"
                />
              </a>
              <a href="#" aria-label="Twitter / X" className="group">
                <Image
                  src="/assets/x-logo.jpg"
                  alt="X"
                  width={32}
                  height={32}
                  className="rounded-md opacity-80 group-hover:opacity-100 transition"
                />
              </a>
              <a href="#" aria-label="Instagram" className="group">
                <Image
                  src="/assets/ig-logo.jpg"
                  alt="Instagram"
                  width={32}
                  height={32}
                  className="rounded-md opacity-80 group-hover:opacity-100 transition"
                />
              </a>
              <a href="#" aria-label="YouTube" className="group">
                <Image
                  src="/assets/yt-logo.jpg"
                  alt="YouTube"
                  width={32}
                  height={32}
                  className="rounded-md opacity-80 group-hover:opacity-100 transition"
                />
              </a>
              <a href="#" aria-label="TikTok" className="group">
                <Image
                  src="/assets/tk-logo.jpg"
                  alt="TikTok"
                  width={32}
                  height={32}
                  className="rounded-md opacity-80 group-hover:opacity-100 transition"
                />
              </a>
            </div>
          </div>
        </div>
        <div className="text-center text-primary opacity-70 pt-8 text-sm">
          <p>Rexosproperties © 2025.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
