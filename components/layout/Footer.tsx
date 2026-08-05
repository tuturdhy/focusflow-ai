import Link from "next/link";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-background border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-bold text-lg mb-4">FocusFlow AI</h3>
            <p className="text-text-secondary text-sm">
              Don't make the student adapt to the tool. Make the tool adapt to the student.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Product</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <Link href="#" className="hover:text-text-primary transition-smooth">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-text-primary transition-smooth">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-text-primary transition-smooth">
                  Accessibility
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li>
                <Link href="#" className="hover:text-text-primary transition-smooth">
                  About
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-text-primary transition-smooth">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-text-primary transition-smooth">
                  Terms
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Legal</h4>
            <p className="text-sm text-text-secondary">
              FocusFlow provides educational support. We are not a medical device or diagnostic tool.
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-center text-text-secondary text-sm">
            © 2024 FocusFlow AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
