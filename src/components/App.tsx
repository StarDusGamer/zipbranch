// src/App.tsx

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import './animations.css';

const App: React.FC = () => {
  const navigate = useNavigate();
  const { isAuthenticated, currentUser, logout } = useAuth();

  // Fix potential overflow issues on page load
  useEffect(() => {
    // This forces any overflowing elements to be contained
    document.body.style.overflowX = 'hidden';
    document.documentElement.style.overflowX = 'hidden';
    
    // Clean up function
    return () => {
      document.body.style.overflowX = '';
      document.documentElement.style.overflowX = '';
    };
  }, []);

  // State for FAQ accordion
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);
  const toggleFAQ = (index: number) =>
    setOpenFAQ(openFAQ === index ? null : index);

  // FAQ data
  const faqs = [
    {
      question: 'What file formats do you support?',
      answer: 'STEP, STL, and OBJ.',
    },
    {
      question: 'How long does a simulation take?',
      answer:
        'Most simulations complete within minutes, depending on file complexity.',
    },
    {
      question: 'Is simulation accuracy reliable?',
      answer:
        'Yes. We use validated solvers based on industry standards.',
    },
    {
      question: 'What happens to my uploaded files?',
      answer:
        'They are securely erased after your session, unless you explicitly save them.',
    },
    {
      question: 'Can I upgrade or downgrade my plan anytime?',
      answer:
        'Yes — manage everything from your account dashboard.',
    },
  ];

  // Render authentication buttons
  const handleAuthAction = (action: 'login' | 'register' | 'dashboard' | 'billing') => {
    switch (action) {
      case 'login':
        if (!isAuthenticated) {
          navigate('/userdatabase/Login');
        }
        break;
      case 'register':
        if (!isAuthenticated) {
          navigate('/userdatabase/Register');
        }
        break;
      case 'dashboard':
        if (isAuthenticated) {
          navigate('/dashboard');
        }
        break;
      case 'billing':
        if (isAuthenticated) {
          navigate('/billing');
        }
        break;
    }
  };

  // Render authentication buttons
  const renderAuthButtons = () => {
    if (isAuthenticated) {
      return (
        <div className="flex items-center space-x-4">
          <span className="text-white">Welcome, {currentUser?.name}</span>
          <button 
            onClick={() => handleAuthAction('dashboard')}
            className="px-4 py-2 text-gray-300 hover:text-orange-400 transition-colors"
          >
            Dashboard
          </button>
          <button 
            onClick={() => handleAuthAction('billing')}
            className="px-4 py-2 text-gray-300 hover:text-orange-400 transition-colors"
          >
            Billing
          </button>
          <button 
            onClick={async () => {
              await logout();
              // Stay on current page after logout instead of navigating
            }}
            className="px-4 py-2 border border-orange-500 text-orange-400 rounded-md hover:bg-orange-900/50 transition-colors"
          >
            Log Out
          </button>
        </div>
      );
    } else {
      return (
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => handleAuthAction('login')}
            className="hidden md:block px-4 py-2 border border-orange-500 text-orange-400 rounded-md hover:bg-orange-900/50 transition-colors"
          >
            Log In
          </button>
          <button
            onClick={() => handleAuthAction('register')}
            className="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors font-medium"
          >
            Sign Up
          </button>
        </div>
      );
    }
  };  return (
    <div className="font-sans text-gray-200 bg-gray-900 min-h-screen overflow-x-hidden w-full">
      {/* Navigation */}
      <nav className="fixed w-full bg-gray-900/90 backdrop-blur-sm shadow-md border-b border-gray-800 z-50">
        <div className="w-full px-4 py-4 flex justify-between items-center max-w-none">
          <div className="flex items-center space-x-2">
            <img src="/Logo3.png" alt="McGuire3D Logo" className="h-12" />
            <span className="font-bold text-xl text-white">McGuire3D</span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#how-it-works" className="hover:text-orange-400 transition-colors">How It Works</a>
            <a href="#features" className="hover:text-orange-400 transition-colors">Features</a>
            <a href="#pricing" className="hover:text-orange-400 transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-orange-400 transition-colors">FAQ</a>
          </div>
          
          {renderAuthButtons()}
          
        </div>
      </nav>

      {/* 1. Hero Section */}
      <section className="pt-32 pb-24 bg-gradient-to-br from-gray-900 to-blue-900 text-white overflow-hidden relative w-full">
        <div className="absolute inset-0 opacity-10">
          {/* Background mesh pattern */}
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://via.placeholder.com/1440x800/111111/222222?text=Mesh+Background')] bg-no-repeat bg-cover"></div>
        </div>
        
        {/* Animated gradient */}
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-br from-blue-900/20 via-blue-800/20 to-blue-900/20 animate-gradient-xy"></div>
        
        <div className="w-full px-4 flex flex-col md:flex-row items-center relative z-10 max-w-none">
          <div className="md:w-1/2 mb-12 md:mb-0 text-left px-4 md:px-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Professional FEA <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-orange-400 to-orange-500">In Your Browser</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-gray-300">
              Upload your design. Run simulations instantly. <br />
              No installs. No setup. Results in minutes.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button
                onClick={() => handleAuthAction('register')}
                className="px-8 py-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-all font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Get Started
              </button>
              <button
                onClick={() =>
                  document
                    .getElementById('how-it-works')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                className="px-8 py-4 border-2 border-blue-600/80 bg-blue-900/30 text-white rounded-lg hover:bg-blue-800/50 transition-all font-bold text-lg"
              >
                Learn How It Works
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center md:justify-end overflow-hidden px-4 md:px-8">
            <div className="relative w-full max-w-lg">
              {/* Animated background blobs */}
              <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-700 rounded-full mix-blend-screen filter blur-xl opacity-70 animate-blob"></div>
              <div className="absolute top-0 -right-4 w-72 h-72 bg-orange-700 rounded-full mix-blend-screen filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
              <div className="absolute -bottom-8 left-20 w-72 h-72 bg-blue-800 rounded-full mix-blend-screen filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
              <div className="relative">
                {/* Foreground image with simulation visualization */}
                <img
                 src="/api/placeholder/600/400/333333/444444?text=3D+Simulation+Results"
                 alt="Software interface preview"
                 className="rounded-xl shadow-2xl border border-gray-700" 
                />
              </div>
            </div>
          </div>
        </div>
        {/* Wavy shape divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
            <path fill="#111827" fillOpacity="1" d="M0,224L60,213.3C120,203,240,181,360,181.3C480,181,600,203,720,224C840,245,960,267,1080,250.7C1200,235,1320,181,1380,154.7L1440,128L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"></path>
          </svg>
        </div>
      </section>

      {/* 2. How It Works */}
      <section
        id="how-it-works"
        className="w-full px-4 py-24 bg-gray-900"
      >
        <div className="text-center mb-16 w-full px-4">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-900 text-blue-300 font-medium text-sm mb-3">SIMPLE WORKFLOW</span>
          <h2 className="text-4xl font-bold text-center text-white mb-4">
            Simulation, <span className="text-orange-400">Simplified</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Four easy steps to get from your CAD model to actionable simulation results.
          </p>
        </div>

        <div className="w-full px-4">
          <div className="flex flex-col md:flex-row flex-wrap -m-4 max-w-6xl mx-auto">
            {[
              { step: "01", title: 'Upload Your File', desc: 'Drag and drop your STEP, STL, or OBJ file into your browser. No software installations needed.' },
              { step: "02", title: 'Select Your Simulation', desc: 'Choose from electromagnetic analysis, heat transfer, vibration studies, or structural analysis.' },
              { step: "03", title: 'Configure Settings', desc: 'Adjust materials, apply loads or fields, and fine-tune simulation parameters easily.' },
              { step: "04", title: 'Run and Review', desc: 'Run your simulation and instantly view detailed stress, temperature, or field maps.' },
            ].map(({ step, title, desc }, i) => (
              <div key={i} className="flex items-start md:items-center md:w-1/2 p-4">
                <div className="flex-shrink-0 mr-6">
                  <div className="flex items-center justify-center w-16 h-16 rounded-full bg-orange-600 text-white font-bold text-xl shadow-lg">
                    {step}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-white">{title}</h3>
                  <p className="text-gray-300">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 text-center">
          <button
            onClick={() => navigate('/learn-more')}
            className="px-8 py-3 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-all font-medium inline-flex items-center shadow-lg"
          >
            See It In Action
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
          </button>
        </div>
      </section>

      {/* 3. Features Section */}
      <section id="features" className="py-24 bg-gray-800 w-full">
        <div className="w-full px-4">
          <div className="text-center mb-16">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-900 text-blue-300 font-medium text-sm mb-3">POWERFUL CAPABILITIES</span>
            <h2 className="text-4xl font-bold text-center text-white mb-4">
              Why <span className="text-orange-400">McGuire Elemental</span> Web FEA?
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Built by engineers, for engineers. The power of desktop CAE with the convenience of the web.
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
            {[
              { title: 'No Installations', desc: 'Everything runs directly in your browser. Nothing to install or configure.', iconPath: 'M5 13l4 4L19 7' },
              { title: 'Professional Accuracy', desc: 'Built on proven solver technology—trusted by experts and open to scrutiny, so you can verify the mathematics yourself.', iconPath: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' },
              { title: 'Flexible Pricing', desc: 'Buy tokens, subscribe monthly, or mix both — whatever fits your workflow.', iconPath: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
              { title: 'Fast Turnaround', desc: 'Cloud computing power ensures fast simulation results without draining your device.', iconPath: 'M13 10V3L4 14h7v7l9-11h-7z' },
              { title: 'Secure', desc: 'Files are encrypted during upload and deleted automatically after your session.', iconPath: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z' },
              { title: 'Modern Interface', desc: 'Streamlined, intuitive design to get you from upload to results in minutes.', iconPath: 'M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z' },
            ].map(({ title, desc, iconPath }, i) => (
              <div
                key={i}
                className="bg-gray-900 p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-gray-700 hover:border-orange-700/50 flex flex-col group"
              >
                <div className="bg-blue-900/50 rounded-full p-4 mb-6 w-16 h-16 flex items-center justify-center group-hover:bg-blue-800/70 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-orange-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={iconPath}
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
                <p className="text-gray-300">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Example Applications Section */}
      <section className="py-24 bg-gray-900 relative overflow-hidden w-full">
        <div className="w-full px-4">
          <div className="text-center mb-16 relative z-10">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-900 text-blue-300 font-medium text-sm mb-3">VERSATILE SOLUTIONS</span>
            <h2 className="text-4xl font-bold text-center text-white mb-4">
              What Can You <span className="text-orange-400">Simulate?</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              From structural integrity to thermal performance, McGuire3D handles diverse engineering challenges.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto relative z-10">
            {[
              {
                title: "Electromagnetic Field Analysis",
                desc: "Simulate antennas, shielding, and electric field distributions",
                image: "/api/placeholder/600/400/222222/444444?text=EM+Fields",
                status: "beta",
                statusLabel: "Beta"
              },
              {
                title: "Heat Transfer Analysis",
                desc: "Predict how your parts handle thermal loads, conduction, and cooling",
                image: "/api/placeholder/600/400/222222/444444?text=Thermal+Analysis",
                status: "alpha",
                statusLabel: "Alpha"
              },
              {
                title: "Vibration and Modal Analysis",
                desc: "Analyze natural frequencies and ensure your designs survive dynamic loading",
                image: "/api/placeholder/600/400/222222/444444?text=Vibration+Analysis",
                status: "coming-soon",
                statusLabel: "Coming Soon"
              },
              {
                title: "Structural Static Analysis",
                desc: "See how your parts bend, stretch, or break under applied forces",
                image: "/api/placeholder/600/400/222222/444444?text=Structural+Analysis",
                status: "coming-soon",
                statusLabel: "Coming Soon"
              }
            ].map((item, i) => (
              <div key={i} className="bg-gray-800 rounded-xl overflow-hidden shadow-lg border border-gray-700 group hover:border-orange-700/50 transition-all">
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.status === 'beta' ? 'bg-blue-600 text-blue-100' :
                      item.status === 'alpha' ? 'bg-yellow-600 text-yellow-100' :
                      'bg-gray-600 text-gray-200'
                    }`}>
                      {item.statusLabel}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-white group-hover:text-orange-400 transition-colors">{item.title}</h3>
                  <p className="text-gray-300">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Pricing Section */}
      <section id="pricing" className="w-full px-4 py-24 bg-gray-800">
        <div className="w-full">
          <div className="text-center mb-16">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-900 text-blue-300 font-medium text-sm mb-3">PRICING</span>
            <h2 className="text-4xl font-bold text-center text-white mb-4">
              Simple, <span className="text-orange-400">Flexible</span> Pricing
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Choose from subscription plans with included hours or pay-per-use tokens. Mix and match as needed.
            </p>
          </div>

          <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6 items-start">
            {/* Token Plan */}
            <div className="bg-gray-900 p-6 rounded-xl shadow-md border border-gray-700 hover:shadow-lg transition-all hover:border-orange-700/50 group">
              <div className="flex flex-col h-full">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-orange-400 transition-colors">Pay-per-Use</h3>
                  <p className="text-gray-300 mb-6">
                    Perfect for occasional users and testing.
                  </p>
                  <div className="text-4xl font-bold mb-2 text-orange-400">$1.00</div>
                  <div className="text-gray-400 mb-6">per hour</div>
                </div>
                <ul className="mb-8 space-y-4 flex-grow">
                  {[
                    "No monthly commitment",
                    "Pay only for what you use",
                    "Standard compute queue",
                    "Community support"
                  ].map(text => (
                    <li key={text} className="flex items-center text-gray-300">
                      <svg className="h-5 w-5 text-orange-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {text}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate(isAuthenticated ? '/billing' : '/userdatabase/Register')}
                  className="w-full mt-auto py-3 px-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium shadow-md">
                  Buy Tokens
                </button>
              </div>
            </div>

            {/* Basic Plan */}
            <div className="bg-gray-900 p-6 rounded-xl shadow-md border border-gray-700 hover:shadow-lg transition-all hover:border-orange-700/50 group">
              <div className="flex flex-col h-full">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-orange-400 transition-colors">Basic</h3>
                  <p className="text-gray-300 mb-6">
                    Perfect for students and individuals.
                  </p>
                  <div className="text-4xl font-bold mb-2 text-orange-400">$4.99</div>
                  <div className="text-gray-400 mb-6">per month</div>
                </div>
                <ul className="mb-8 space-y-4 flex-grow">
                  {[
                    "24 compute hours included",
                    "$0.90/hour for overages",
                    "Priority compute queue",
                    "Email support"
                  ].map(text => (
                    <li key={text} className="flex items-center text-gray-300">
                      <svg className="h-5 w-5 text-orange-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {text}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate(isAuthenticated ? '/billing' : '/userdatabase/Register?plan=basic')}
                  className="w-full mt-auto py-3 px-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium shadow-md">
                  Subscribe Now
                </button>
              </div>
            </div>

            {/* Pro Plan */}
            <div className="bg-gray-900 p-6 rounded-xl shadow-xl border-2 border-orange-500 transform md:scale-105 z-10 relative">
              <div className="absolute -top-4 inset-x-0 mx-auto w-max">
                <div className="bg-orange-600 text-white py-1 px-4 rounded-full text-sm font-medium shadow">
                  Most Popular
                </div>
              </div>

              <div className="flex flex-col h-full">
                <div>
                  <h3 className="text-2xl font-bold mb-2 mt-2 text-white">Pro</h3>
                  <p className="text-gray-300 mb-6">
                    Built for professionals and teams.
                  </p>
                  <div className="text-4xl font-bold mb-2 text-orange-400">$19.99</div>
                  <div className="text-gray-400 mb-6">per month</div>
                </div>
                <ul className="mb-8 space-y-4 flex-grow">
                  {[
                    "160 compute hours included",
                    "$0.80/hour for overages",
                    "Team sharing support",
                    "Advanced result analysis"
                  ].map(text => (
                    <li key={text} className="flex items-center text-gray-300">
                      <svg className="h-5 w-5 text-orange-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {text}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate(isAuthenticated ? '/billing' : '/userdatabase/Register?plan=pro')}
                  className="w-full mt-auto py-3 px-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium shadow-md">
                  Subscribe Now
                </button>
              </div>
            </div>

            {/* Power Plan */}
            <div className="bg-gray-900 p-6 rounded-xl shadow-md border border-gray-700 hover:shadow-lg transition-all hover:border-orange-700/50 group">
              <div className="flex flex-col h-full">
                <div>
                  <h3 className="text-2xl font-bold mb-2 text-white group-hover:text-orange-400 transition-colors">Power</h3>
                  <p className="text-gray-300 mb-6">
                    Built for high-volume users.
                  </p>
                  <div className="text-4xl font-bold mb-2 text-orange-400">$99.99</div>
                  <div className="text-gray-400 mb-6">per month</div>
                </div>
                <ul className="mb-8 space-y-4 flex-grow">
                  {[
                    "720 compute hours included",
                    "$0.70/hour for overages",
                    "Custom SLA & support",
                    "All advanced features"
                  ].map(text => (
                    <li key={text} className="flex items-center text-gray-300">
                      <svg className="h-5 w-5 text-orange-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      {text}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate(isAuthenticated ? '/billing' : '/userdatabase/Register?plan=power')}
                  className="w-full mt-auto py-3 px-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium shadow-md">
                  Subscribe Now
                </button>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/billing')}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium inline-flex items-center shadow-lg"
            >
              View Detailed Billing Options
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
              </svg>
            </button>
            <p className="text-gray-400 mt-4">
              Need a custom plan? <a href="#contact" className="text-orange-400 hover:underline">Contact us</a> for enterprise pricing.
            </p>
          </div>
        </div>
      </section>
      {/* 6. Try It Now Section */}
      <section className="py-24 bg-gradient-to-br from-blue-900 to-gray-900 text-white relative overflow-hidden w-full">
        <div className="absolute inset-0 opacity-20">
          <div
            className="absolute top-0 left-0 w-full h-full bg-[url('https://via.placeholder.com/1440x800/111111/444444?text=Grid+Background')] bg-no-repeat bg-cover"
          />
        </div>
        
        {/* Animated blobs in background */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-blue-700 rounded-full mix-blend-screen filter blur-xl opacity-40 animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-orange-700 rounded-full mix-blend-screen filter blur-xl opacity-40 animate-blob animation-delay-2000"></div>

        <div className="w-full px-4 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-900 text-blue-300 font-medium text-sm mb-3">
              TRY IT NOW
            </span>
            <h2 className="text-4xl font-bold text-center text-white mb-4">
              Experience The <span className="text-orange-400">Full Environment</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Jump into our interactive 3D environment and test our simulation capabilities without creating an account.
            </p>
          </div>

          <div className="max-w-4xl mx-auto bg-gray-800/80 backdrop-blur-sm p-8 md:p-12 rounded-2xl shadow-2xl border border-gray-700">
            <div className="flex flex-col items-center">
              <h3 className="text-2xl font-bold mb-4 text-white">Explore Our Simulation Platform</h3>
              <p className="text-gray-300 mb-6 text-center max-w-3xl">
                Our dedicated platform gives you access to:
              </p>
              
              <ul className="space-y-4 mb-8 mx-auto max-w-lg">
                {[
                  "Full-featured 3D model viewer",
                  "Sample parts ready to simulate",
                  "Material selection and configuration tools",
                  "Realistic simulation previews"
                ].map(text => (
                  <li key={text} className="flex items-center text-gray-300">
                    <svg className="h-5 w-5 text-orange-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {text}
                  </li>
                ))}
              </ul>
              
              <button
                onClick={() => navigate('/environment')}
                className="px-8 py-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors shadow-lg flex items-center justify-center text-lg font-bold w-full md:w-auto max-w-xs mx-auto"
              >
                Try It Now
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
                </svg>
              </button>
              
              <p className="text-center mt-6 text-gray-400 text-sm">
                No installation or signup required
              </p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center mt-12 gap-8">
            <div className="flex items-center text-gray-300">
              <svg className="h-10 w-10 text-orange-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <div>
                <h4 className="font-bold text-white">Fast Results</h4>
                <p>Process in seconds</p>
              </div>
            </div>
            
            <div className="flex items-center text-gray-300">
              <svg className="h-10 w-10 text-orange-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <div>
                <h4 className="font-bold text-white">Secure</h4>
                <p>Files auto-delete after session</p>
              </div>
            </div>
            
            <div className="flex items-center text-gray-300">
              <svg className="h-10 w-10 text-orange-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              <div>
                <h4 className="font-bold text-white">Customizable</h4>
                <p>Multiple simulation options</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Security & Privacy Section */}
      <section className="py-24 bg-gray-900 w-full">
        <div className="w-full px-4">
          <div className="text-center mb-16">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-900 text-blue-300 font-medium text-sm mb-3">YOUR DATA, YOUR PRIVACY</span>
            <h2 className="text-4xl font-bold text-center text-white mb-4">
              Security You Can <span className="text-orange-400">Trust</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Your intellectual property deserves protection. Our platform is built with security at its core.
            </p>
          </div>
          
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Secure Uploads",
                desc: "All files are encrypted from the moment you upload them using industry-standard protocols.",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              },
              {
                title: "Temporary Storage",
                desc: "Files are deleted automatically after your simulation session ends unless you choose to save them.",
                icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              },
              {
                title: "GDPR Compliance",
                desc: "We operate under strict data protection regulations and respect your intellectual property rights.",
                icon: "M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
              }
            ].map((item, i) => (
              <div key={i} className="bg-gray-800 p-8 rounded-xl shadow-lg border border-gray-700 hover:border-orange-700/50 transition-all group">
                <div className="bg-blue-900/50 rounded-full p-4 mb-6 w-16 h-16 flex items-center justify-center group-hover:bg-blue-800/70 transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-8 w-8 text-orange-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={item.icon}
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-orange-400 transition-colors">{item.title}</h3>
                <p className="text-gray-300">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ Section */}
      <section id="faq" className="py-24 bg-gray-800 w-full">
        <div className="w-full px-4">
          <div className="text-center mb-16">
            <span className="inline-block py-1 px-3 rounded-full bg-blue-900 text-blue-300 font-medium text-sm mb-3">QUESTIONS?</span>
            <h2 className="text-4xl font-bold text-center text-white mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Find quick answers to common questions about McGuire3D.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-900 rounded-lg shadow-lg border border-gray-700 overflow-hidden">
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="flex justify-between items-center w-full p-5 text-left text-lg font-medium text-gray-200 hover:bg-gray-800 focus:outline-none focus-visible:ring focus-visible:ring-orange-500 focus-visible:ring-opacity-75"
                  >
                    <span>{faq.question}</span>
                    <svg
                      className={`w-6 h-6 transform transition-transform duration-200 ${openFAQ === index ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                  </button>
                  <div
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${openFAQ === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <div className="p-5 pt-0 text-gray-300 border-t border-gray-700">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-center mt-10 text-gray-300">
                Can't find the answer you're looking for? <a href="#contact" className="text-orange-400 hover:underline">Contact our support team</a>.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Call to Action Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white relative overflow-hidden w-full">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://via.placeholder.com/1440x800/111111/222222?text=Abstract+Pattern')] bg-no-repeat bg-cover"></div>
        </div>
        
        {/* Additional visual elements */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-orange-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        
        <div className="w-full px-4 text-center relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Run Your First Simulation?
            </h2>
            <p className="text-xl text-blue-200 mb-10 max-w-2xl mx-auto">
                Sign up today and experience the power and simplicity of McGuire3D web-based FEA.
            </p>
            <button
                onClick={() => handleAuthAction('register')}
                className="px-10 py-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-all font-bold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
                Start Experimenting Now
            </button>
        </div>
      </section>

      {/* 10. Footer Section */}
      <footer id="contact" className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800 w-full">
        <div className="w-full px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 max-w-7xl mx-auto">
             {/* Column 1: Brand */}
             <div>
                <div className="flex items-center space-x-2 mb-4">
                    <img src="/Logo3.png" alt="McGuire3D Logo" className="h-12" />
                    <span className="font-bold text-xl text-white">McGuire3D</span>
                </div>
                <p className="text-gray-400 text-sm">Web-based Finite Element Analysis made simple and accessible.</p>
                <div className="flex space-x-4 mt-4">
                  <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path>
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c5.51 0 10-4.48 10-10S17.51 2 12 2zm6.605 4.61a8.502 8.502 0 011.93 5.314c-.281-.054-3.101-.629-5.943-.271-.065-.141-.12-.293-.184-.445a25.416 25.416 0 00-.564-1.236c3.145-1.28 4.577-3.124 4.761-3.362zM12 3.475c2.17 0 4.154.813 5.662 2.148-.152.216-1.443 1.941-4.48 3.08-1.399-2.57-2.95-4.675-3.189-5A8.687 8.687 0 0112 3.475zm-3.633.803a53.896 53.896 0 013.167 4.935c-3.992 1.063-7.517 1.04-7.896 1.04a8.581 8.581 0 014.729-5.975zM3.453 12.01v-.26c.37.01 4.512.065 8.775-1.215.25.477.477.965.694 1.453-.109.033-.228.065-.336.098-4.404 1.42-6.747 5.303-6.942 5.629a8.522 8.522 0 01-2.19-5.705zM12 20.547a8.482 8.482 0 01-5.239-1.8c.152-.315 1.888-3.656 6.703-5.337.022-.01.033-.01.054-.022a35.318 35.318 0 011.823 6.475 8.4 8.4 0 01-3.341.684zm4.761-1.465c-.086-.52-.542-3.015-1.659-6.084 2.679-.423 5.022.271 5.314.369a8.468 8.468 0 01-3.655 5.715z" clipRule="evenodd"></path>
                    </svg>
                  </a>
                </div>
             </div>

             {/* Column 2: Quick Links */}
             <div>
                <h5 className="font-semibold text-white mb-4">Quick Links</h5>
                <ul className="space-y-2">
                    <li><a href="#how-it-works" className="hover:text-orange-400 transition-colors text-sm">How It Works</a></li>
                    <li><a href="#features" className="hover:text-orange-400 transition-colors text-sm">Features</a></li>
                    <li><a href="#pricing" className="hover:text-orange-400 transition-colors text-sm">Pricing</a></li>
                    <li><a href="#faq" className="hover:text-orange-400 transition-colors text-sm">FAQ</a></li>
                </ul>
             </div>

             {/* Column 3: Resources */}
             <div>
                <h5 className="font-semibold text-white mb-4">Resources</h5>
                <ul className="space-y-2">
                    <li><a href="/docs" className="hover:text-orange-400 transition-colors text-sm">Documentation</a></li>
                    <li><a href="/blog" className="hover:text-orange-400 transition-colors text-sm">Blog</a></li>
                    <li><a href="/support" className="hover:text-orange-400 transition-colors text-sm">Support Center</a></li>
                    <li><a href="/contact-us" className="hover:text-orange-400 transition-colors text-sm">Contact Us</a></li>
                </ul>
             </div>

             {/* Column 4: Legal */}
             <div>
                <h5 className="font-semibold text-white mb-4">Legal</h5>
                <ul className="space-y-2">
                    <li><a href="/privacy-policy" className="hover:text-orange-400 transition-colors text-sm">Privacy Policy</a></li>
                    <li><a href="/terms-of-service" className="hover:text-orange-400 transition-colors text-sm">Terms of Service</a></li>
                    <li><a href="/cookie-policy" className="hover:text-orange-400 transition-colors text-sm">Cookie Policy</a></li>
                </ul>
             </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm max-w-7xl mx-auto">
            &copy; {new Date().getFullYear()} McGuire3D. All rights reserved. Made in Stockton, CA.
          </div>
        </div>
      </footer>
    
    </div>
  );
};

export default App;
