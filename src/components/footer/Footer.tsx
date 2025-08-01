

const Footer = () => {
  return (
    <footer className="w-full bg-blue-600 border-gray-200 shadow-md border-t mt-16 sm:px-5 lg:px-10 xl:px-20">
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between text-center md:text-left">
        <p className="text-white text-sm">
          © {new Date().getFullYear()} M Finance. All rights reserved.
        </p>
        <div className="flex gap-4 mt-3 md:mt-0">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-blue-600 transition"
          >
            Facebook
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-blue-600 transition"
          >
            Twitter
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-blue-600 transition"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
