
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-black text-gray-300 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">

       
        <div className="flex flex-col space-y-4">
          <h4 className="text-white font-semibold uppercase mb-2 text-lg">Categories</h4>
          <ul className="space-y-2">
            <li><Link href="/skincare" className="hover:text-white transition">Skincare</Link></li>
            <li><Link href="/haircare" className="hover:text-white transition">Haircare</Link></li>
            <li><Link href="/bodycare" className="hover:text-white transition">Bodycare</Link></li>
            <li><Link href="/aroma" className="hover:text-white transition">Aroma</Link></li>
            <li><Link href="/scent" className="hover:text-white transition">Scent</Link></li>
            <li><Link href="/intimate" className="hover:text-white transition">Intimate</Link></li>
            <li><Link href="/combos" className="hover:text-white transition">Combos</Link></li>
          </ul>
        </div>

     
        <div className="flex flex-col space-y-4">
          <h4 className="text-white font-semibold uppercase mb-2 text-lg">Quick Links</h4>
          <ul className="space-y-2"> {/* Removed text-sm */}
            <li><Link href="/about" className="hover:text-white transition">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white transition">Contact Us</Link></li>
            <li><Link href="/lookbook" className="hover:text-white transition">Lookbook</Link></li>
            <li><Link href="/privacy" className="hover:text-white transition">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition">Terms & Conditions</Link></li>
            <li><Link href="/faqs" className="hover:text-white transition">FAQs</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact Information */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-white font-semibold uppercase mb-2 text-lg">Contact Information</h4>
          <div className="space-y-2"> 
            <p>43, opp Metro Pillar 72, near Khooriyawas</p>
            <p>House, Maharani Nagar, Jai Ambey Colony,</p>
            <p>Civil Line, Jaipur, Rajasthan 302006</p>
            <p>Mobile: +91 98283675900</p>
            <p>E-mail: customercare@avyya.in</p>
            <p>Whatsapp: +91 98283675900</p>
          </div>
        </div>
      </div>

      {/* Social Media Icons & Copyright */}
      <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row items-center justify-between px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
   
        <div className="flex space-x-4 mb-4 md:mb-0">
          <Link href="https://www.instagram.com" aria-label="Instagram">
            <Image src="/assets/instagram-icon.png" alt="Instagram" width={24} height={24} />
          </Link>
          <Link href="https://www.youtube.com" aria-label="YouTube">
            <Image src="/assets/youtube-icon.png" alt="YouTube" width={24} height={24} />
          </Link>
          <Link href="https://www.facebook.com" aria-label="Facebook">
            <Image src="/assets/facebook-icon.png" alt="Facebook" width={24} height={24} />
          </Link>
        </div>
        
        {/* Copyright */}
        <p className="text-sm text-white-500 text-center md:text-right"> {/* Changed from text-xs to text-sm */}
          © {new Date().getFullYear()} Avyya Lifestyle. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}