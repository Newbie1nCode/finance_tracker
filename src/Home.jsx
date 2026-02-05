import { useState, useEffect } from "react";
import FinanceIcon from "./assets/test.jpg"; 
import Money from "./assets/dolar.jpg";
import Akutan from "./assets/uang.jpg";

function Home() {
  const [typedText, setTypedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [titleTypedText, setTitleTypedText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const companyTitles = [
    "Financial Tracker",
    "Financial Management", 
    "Atur Keuangan"
  ];
  
  const companyDescription = "Platform keuangan terintegrasi untuk mengelola, menganalisis, dan mengoptimalkan keuangan bisnis Anda dengan AI dan analitik real-time.";

  // Efek untuk mengetik deskripsi
  useEffect(() => {
    if (currentIndex < companyDescription.length) {
      const timeout = setTimeout(() => {
        setTypedText(prev => prev + companyDescription[currentIndex]);
        setCurrentIndex(currentIndex + 1);
      }, 30);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex]);

  // Efek untuk mengetik dan menghapus judul
  useEffect(() => {
    const currentTitle = companyTitles[currentTitleIndex];
    
    if (!isDeleting && titleIndex <= currentTitle.length) {
      const typingTimeout = setTimeout(() => {
        setTitleTypedText(currentTitle.substring(0, titleIndex));
        setTitleIndex(titleIndex + 1);
      }, 100);
      return () => clearTimeout(typingTimeout);
    } 
    else if (isDeleting && titleIndex >= 0) {
      const deletingTimeout = setTimeout(() => {
        setTitleTypedText(currentTitle.substring(0, titleIndex));
        setTitleIndex(titleIndex - 1);
      }, 50);
      return () => clearTimeout(deletingTimeout);
    }
    else if (!isDeleting && titleIndex > currentTitle.length) {
      const waitTimeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
      return () => clearTimeout(waitTimeout);
    }
    else if (isDeleting && titleIndex < 0) {
      setCurrentTitleIndex((prev) => (prev + 1) % companyTitles.length);
      setIsDeleting(false);
      setTitleIndex(0);
    }
  }, [titleIndex, isDeleting, currentTitleIndex]);

  // Daftar perusahaan terkenal yang sudah disederhanakan
  const famousCompanies = [
    "GOOGLE", "MICROSOFT", "APPLE", "AMAZON", 
    "META", "TESLA", "NETFLIX", "SPOTIFY",
    "ADOBE", "SAMSUNG", "INTEL", "IBM",
    "ORACLE", "SALESFORCE", "PAYPAL", "VISA"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        
        <main className="flex flex-col lg:flex-row items-center justify-between gap-12 md:gap-16">
          <div className="lg:w-1/2">
            <div className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-medium text-sm mb-6">
              Platform Keuangan #1 di Indonesia
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight">
              <span className="text-blue-600">
                {titleTypedText}
                <span className="inline-block w-[3px] h-16 bg-blue-600 ml-1 animate-pulse"></span>
              </span>
            </h1>
            
            <div className="h-32 md:h-40 mb-10">
              <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
                {typedText}
                {currentIndex < companyDescription.length && (
                  <span className="inline-block w-1 h-6 bg-blue-600 ml-1 animate-pulse"></span>
                )}
              </p>
            </div>
            
            <div className="space-y-4 mb-10">
              <div className="flex items-center">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span className="text-gray-700">Pantau keuangan real-time</span>
              </div>
              
              <div className="flex items-center">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span className="text-gray-700">Analisis prediktif dengan AI</span>
              </div>
              
              <div className="flex items-center">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mr-3">
                  <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <span className="text-gray-700">Kolaborasi tim efisien</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition shadow-md text-lg">
                Mulai Sekarang
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-blue-50 transition text-lg">
                Lihat Demo
              </button>
            </div>
          </div>
          
          {/* Bagian Gambar - 3 Gambar dengan tata letak yang bagus */}
          <div className="lg:w-1/2">
            <div className="relative max-w-lg mx-auto">
              {/* Container utama untuk tata letak 3 gambar */}
              <div className="relative grid grid-cols-2 gap-4 md:gap-6">
                
                {/* Gambar besar di kanan atas */}
                <div className="col-span-2 md:col-span-1 md:row-span-2">
                  <div className="relative h-full rounded-2xl overflow-hidden shadow-xl">
                    <img
                      src={FinanceIcon}
                      alt="Dashboard Keuangan"
                      className="w-full h-full object-cover min-h-[300px] md:min-h-[350px]"
                      onError={(e) => {
                        console.log("Gagal memuat gambar di path:", FinanceIcon);
                        e.target.src = "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 to-transparent"></div>
                  </div>
                </div>
                
                {/* Gambar kecil kiri atas */}
                <div className="col-span-1">
                  <div className="relative h-48 md:h-56 rounded-xl overflow-hidden shadow-lg">
                    <img
                      src={Money}
                      alt="Analisis Data"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        console.log("Gagal memuat gambar di path:", Money);
                        e.target.src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-green-600/20 to-transparent"></div>
                  </div>
                </div>
                
                {/* Gambar kecil kiri bawah */}
                <div className="col-span-1">
                  <div className="relative h-48 md:h-56 rounded-xl overflow-hidden shadow-lg">
                    <img
                      src={Akutan}
                      alt="Laporan Keuangan"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        console.log("Gagal memuat gambar di path:", Akutan);
                        e.target.src = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 to-transparent"></div>
                  </div>
                </div>
                
                {/* Floating Element untuk visual */}
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 opacity-10 blur-xl"></div>
                <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-gradient-to-r from-green-500 to-green-600 opacity-10 blur-xl"></div>
              </div>
              
              {/* Statistik minimalis di bawah gambar */}
              <div className="flex justify-center gap-6 md:gap-10 mt-8">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">10K+</div>
                  <div className="text-sm text-gray-600">Pengguna Aktif</div>
                </div>
                <div className="h-10 w-px bg-gray-300"></div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">98%</div>
                  <div className="text-sm text-gray-600">Kepuasan</div>
                </div>
                <div className="h-10 w-px bg-gray-300"></div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-gray-800 mb-1">24/7</div>
                  <div className="text-sm text-gray-600">Dukungan</div>
                </div>
              </div>
            </div>
          </div>
        </main>
        
        {/* Testimonial dari perusahaan terkenal */}
        <div className="mt-20 md:mt-24 mb-12">
          <p className="text-center text-gray-600 mb-6 text-lg">
            Dipercaya oleh perusahaan terkemuka di dunia
          </p>
          
          {/* Running Text Sederhana */}
          <div className="relative py-6 overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-gray-50 to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-gray-50 to-transparent z-10"></div>
            
            <div className="flex animate-marquee-slow whitespace-nowrap">
              {[...famousCompanies, ...famousCompanies].map((company, idx) => (
                <div key={idx} className="mx-6 inline-flex items-center">
                  <span className="text-2xl md:text-3xl font-bold text-gray-400 hover:text-gray-800 transition-colors duration-300">
                    {company}
                  </span>
                  <span className="mx-6 text-gray-300 text-xl">•</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        @keyframes marquee-slow {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        
        .animate-marquee-slow {
          animation: marquee 5s linear infinite;
        }
      `}</style>
    </div>
  );
}

export default Home;