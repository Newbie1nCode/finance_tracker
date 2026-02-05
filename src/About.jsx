import { useState, useEffect } from "react";

function About() {
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const typingSpeed = 100;
  const deletingSpeed = 50;
  const delay = 1500;
  
  const texts = [
    "Tentang Kami",
    "Financial Tracker",
    "Pencatatan Keuangan"
  ];

  // Efek ketik untuk judul
  useEffect(() => {
    const handleTyping = () => {
      const currentText = texts[loopNum % texts.length];
      
      if (!isDeleting) {
        // Mengetik
        if (currentIndex < currentText.length) {
          setTimeout(() => {
            setDisplayedText(currentText.substring(0, currentIndex + 1));
            setCurrentIndex(currentIndex + 1);
          }, typingSpeed);
        } else {
          // Setelah selesai mengetik, tunggu lalu mulai menghapus
          setTimeout(() => setIsDeleting(true), delay);
        }
      } else {
        // Menghapus
        if (currentIndex > 0) {
          setTimeout(() => {
            setDisplayedText(currentText.substring(0, currentIndex - 1));
            setCurrentIndex(currentIndex - 1);
          }, deletingSpeed);
        } else {
          // Setelah selesai menghapus, ganti teks
          setIsDeleting(false);
          setLoopNum(loopNum + 1);
        }
      }
    };

    const timer = setTimeout(handleTyping, isDeleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(timer);
  }, [currentIndex, isDeleting, loopNum, texts]);

  const FeatureCard = ({ title, description, icon }) => {
    return (
      <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
        <div className="w-12 h-12 bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center mb-4">
          <span className="text-xl text-white">{icon}</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16 pt-8">
          <div className="inline-block mb-6">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 
              bg-clip-text text-transparent relative inline-block">
              {displayedText}
              <span className="absolute -right-3 top-0 w-0.5 h-full bg-gradient-to-b from-gray-800 to-gray-600 animate-pulse" />
            </h1>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Solusi sederhana untuk mengelola keuangan Anda dengan lebih baik
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl flex items-center justify-center mr-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Visi Kami</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Memberdayakan setiap orang untuk mencapai kemandirian finansial melalui pengelolaan keuangan yang sederhana dan efektif.
            </p>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl flex items-center justify-center mr-4">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Misi Kami</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">
              Menyediakan alat yang intuitif dan aman untuk membantu Anda melacak dan mengoptimalkan pengelolaan keuangan sehari-hari.
            </p>
          </div>
        </div>

        {/* Features Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            <span className="relative">
              Fitur Unggulan
              <span className="absolute -bottom-2 left-1/4 w-1/2 h-0.5 bg-gradient-to-r from-transparent via-gray-800 to-transparent" />
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard
              title="Tracking Real-time"
              description="Pantau aliran keuangan Anda secara langsung dengan update otomatis"
              icon="📊"
            />
            
            <FeatureCard
              title="Analisis Cerdas"
              description="Dapatkan insight tentang pola pengeluaran Anda"
              icon="📈"
            />
            
            <FeatureCard
              title="Keamanan Data"
              description="Data finansial Anda terlindungi dengan enkripsi"
              icon="🔒"
            />
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-10 text-white mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center">
            Tim Kami
          </h2>
          <p className="text-gray-300 text-center max-w-2xl mx-auto mb-10 leading-relaxed">
            Didukung oleh tim yang berdedikasi di bidang finansial dan teknologi, 
            berkomitmen memberikan pengalaman terbaik dalam mengelola keuangan Anda.
          </p>
          <div className="flex justify-center">
            <div className="flex items-center space-x-3 bg-gray-800/50 rounded-full px-6 py-3 border border-gray-700">
              <span>💼</span>
              <span className="font-medium">Profesional & Berpengalaman</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center pt-8 border-t border-gray-200">
          <p className="text-gray-600">
            © 2024 <span className="font-semibold text-gray-800">Financial Tracker</span>
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Mengelola keuangan dengan lebih baik, untuk masa depan yang lebih cerah.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;