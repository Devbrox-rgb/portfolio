const Footer = () => {
  return (
    <footer
      className="py-12 text-center border-t border-[#004643]/15"
      style={{ backgroundColor: "#F0EDE5" }} 
    >
      <div className="max-w-6xl mx-auto">

        <h3 className="text-2xl font-semibold text-[#004643] tracking-tight">
          Sumit Yadav
        </h3>

        <p className="text-gray-600 mt-2 text-sm sm:text-base">
          AI/ML Developer • Focused on building practical intelligent systems
        </p>

        <div className="w-24 h-0.5 bg-[#004643]/40 mx-auto my-6 rounded-full"></div>

        <div className="flex justify-center gap-8 mb-6">
          <a
            href="#"
            className="text-[#004643] hover:text-[#002f2b] transition font-medium text-lg"
          >
            GitHub
          </a>
          <a
            href="#"
            className="text-[#004643] hover:text-[#002f2b] transition font-medium text-lg"
          >
            LinkedIn
          </a>
          <a
            href="#"
            className="text-[#004643] hover:text-[#002f2b] transition font-medium text-lg"
          >
            Email
          </a>
        </div>

        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Sumit Yadav — All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;