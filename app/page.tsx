import Image from "next/image";
import { Clock, Shield, Users, Zap, CheckCircle, ArrowRight, Smartphone, BarChart3 } from 'lucide-react';
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Image
                src="/logo.jpeg"
                height={50}
                width={50}
                alt="AttendIt Logo"
                className="rounded-full"
              />
              <span className="ml-3 text-2xl font-bold text-gray-900">AttendIt</span>
            </div>
            <div className="flex gap-4">
              <a
                href="mailto:dunupatrickchibuike@gmail.com"
                className="bg-linear-to-r from-blue-600 to-indigo-600 text-white px-6 py-2 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-medium shadow-md hover:shadow-lg transform hover:scale-105"
              >
                Get Started
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="lg:pr-8">
              <div className="inline-block bg-linear-to-r from-blue-100 to-indigo-100 px-4 py-2 rounded-full text-sm font-semibold text-blue-700 mb-6">
                Trusted by 10+ Teams
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Smart Attendance Tracking with
                <span className="bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent"> Facial Verification</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
                Say goodbye to manual attendance sheets. AttendIt uses cutting-edge facial recognition
                to make employee check-ins seamless, secure, and lightning-fast saving you hours every week.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a
                  href="mailto:dunupatrickchibuike@gmail.com"
                  className="bg-linear-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center justify-center gap-2"
                >
                  Get Started Free <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="#features"
                  className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-xl hover:border-gray-300 transition-all duration-300 font-semibold text-lg flex items-center justify-center gap-2"
                >
                  Watch Demo
                </a>
              </div>
              <div className="flex items-center gap-8 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Secure & GDPR Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>No Credit Card Required</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-8 shadow-2xl flex items-center justify-center">
                <Image
                  src="/home.jpeg" // Placeholder for hero image/mockup
                  width={300}
                  height={200}
                  alt="AttendIt Dashboard"
                  className="rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
        {/* Subtle background elements */}
        <div className="absolute top-20 right-0 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 left-0 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Teams Love AttendIt
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Join thousands of businesses transforming attendance management with AI-powered precision.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Shield,
                title: "Secure Verification",
                description: "Advanced facial recognition with liveness detection ensures only authorized employees can check in zero fraud."
              },
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Check-ins complete in under 2 seconds, even in low light or with masks, for uninterrupted workflows."
              },
              {
                icon: Users,
                title: "Team Management",
                description: "Effortlessly manage multiple teams, departments, and shifts with customizable roles and permissions."
              },
              {
                icon: Clock,
                title: "Real-time Tracking",
                description: "Get instant notifications and detailed analytics to monitor attendance trends and boost productivity."
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-linear-to-b from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <feature.icon className="h-12 w-12 text-blue-600 mb-4 mx-auto" />
                <h3 className="text-xl font-semibold text-gray-900 mb-3 text-center">{feature.title}</h3>
                <p className="text-gray-600 text-center">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-linear-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How AttendIt Works
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple setup, powerful results. Get up and running in minutes.
            </p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: Smartphone,
                step: "1. Quick Setup",
                description: "Download the app or integrate with your existing HR system. Add employees via CSV or photo upload."
              },
              {
                icon: Zap,
                step: "2. Instant Check-Ins",
                description: "Employees scan their face at entry/exit. AI verifies identity in seconds no cards or PINs needed."
              },
              {
                icon: BarChart3,
                step: "3. Actionable Insights",
                description: "Access real-time dashboards, export reports, and get alerts for anomalies or late arrivals."
              }
            ].map((step, idx) => (
              <div key={idx} className="text-center p-6">
                <div className="w-16 h-16 bg-linear-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{step.step}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a
              href="mailto:dunupatrickchibuike@gmail.com"
              className="bg-linear-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 inline-flex items-center gap-2"
            >
              Start Your Free Trial <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-gray-600">
              Don&apos;t just take our word for it hear from teams like yours.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "AttendIt cut our admin time by 80%. Facial recognition is spot-on, even for our remote warehouse team.",
                author: "Sarah L., HR Manager at TechCorp",
                avatar: "https://picsum.photos/200" // Placeholder
              },
              {
                quote: "Finally, no more disputes over clock-ins. The real-time reports are a game-changer for shift planning.",
                author: "Mike R., Operations Lead at RetailMax",
                avatar: "https://picsum.photos/200"
              },
              {
                quote: "Secure, easy to use, and integrates seamlessly with our payroll. Highly recommend for any growing team.",
                author: "Elena K., Founder at StartupHub",
                avatar: "https://picsum.photos/200"
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300">
                <p className="text-gray-700 mb-6 italic">&quot;{testimonial.quote}&quot;</p>
                <div className="flex items-center gap-4">
                  <Image
                    src={testimonial.avatar}
                    width={50}
                    height={50}
                    alt={testimonial.author}
                    className="rounded-full"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.author.split(',')[0]}</p>
                    <p className="text-sm text-gray-500">{testimonial.author.split(' at ')[1]}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-24 bg-linear-to-br from-blue-600 to-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Simplify Attendance?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join 10+ teams saving time and reducing errors. Start your free trial today no commitment required.
          </p>
          <a
            href="mailto:dunupatrickchibuike@gmail.com"
            className="bg-white text-blue-600 px-10 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:scale-105 inline-flex items-center gap-2"
          >
            Get Started Now <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="flex items-center">
              <Image
                src="/logo.jpeg"
                height={50}
                width={50}
                alt="AttendIt Logo"
                className="rounded-full"
              />
              <span className="ml-3 text-xl font-bold">AttendIt</span>
            </div>
            <div className="md:col-span-3">
              <p className="text-gray-400 mb-4">Transforming attendance management with AI. Secure, fast, and reliable.</p>
              <div className="flex gap-6 text-gray-400">
                <a href="#" className="hover:text-white transition">Privacy</a>
                <a href="#" className="hover:text-white transition">Terms</a>
                <a href="#" className="hover:text-white transition">Support</a>
              </div>
            </div>
          </div>
          <Link href="/delete-account">
            <button className="bg-red-600 rounded-md p-2 text-white hover:bg-red-700 transition text-sm">
              Delete Account
            </button>
          </Link>
          <div className="mt-8 text-center text-gray-400 text-sm border-t border-gray-800 pt-8">
            © 2025 AttendIt. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}