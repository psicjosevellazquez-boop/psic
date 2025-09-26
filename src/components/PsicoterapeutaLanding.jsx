import React, { useState, useEffect } from 'react';
import { Phone, Mail, Calendar, CheckCircle, User, Clock, Shield } from 'lucide-react';

export default function PsicoterapeutaLanding() {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    telefono: '',
    mensaje: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setShowSuccess(true);
    setFormData({ nombre: '', correo: '', telefono: '', mensaje: '' });
    
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
    setMobileMenuOpen(false);
  };

  const isFormValid = formData.nombre && formData.correo && formData.mensaje;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-900 to-blue-700 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                JV
              </div>
              <div>
                <h1 className="text-xl font-bold text-blue-900">Dr. José Velázquez</h1>
                <p className="text-sm text-gray-600">Psicoterapeuta Psicoanalítico</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 text-sm">
              <button onClick={() => scrollToSection('servicios')} className="text-gray-600 hover:text-blue-900 transition-colors">
                Servicios
              </button>
              <button onClick={() => scrollToSection('tarifas')} className="text-gray-600 hover:text-blue-900 transition-colors">
                Tarifas
              </button>
              <button onClick={() => scrollToSection('contacto')} className="text-gray-600 hover:text-blue-900 transition-colors">
                Contacto
              </button>
              <button 
                onClick={() => scrollToSection('contacto')}
                className="px-4 py-2 rounded-lg bg-blue-900 text-white hover:bg-blue-800 transition-all transform hover:scale-105 shadow-md"
              >
                <Calendar className="inline w-4 h-4 mr-1" />
                Agendar Cita
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <div className="w-6 h-6 flex flex-col justify-center">
                <div className={`h-0.5 w-full bg-gray-600 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-1' : ''}`}></div>
                <div className={`h-0.5 w-full bg-gray-600 transition-all mt-1 ${mobileMenuOpen ? 'opacity-0' : ''}`}></div>
                <div className={`h-0.5 w-full bg-gray-600 transition-all mt-1 ${mobileMenuOpen ? '-rotate-45 -translate-y-1' : ''}`}></div>
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 py-4 border-t border-gray-200">
              <div className="flex flex-col space-y-3">
                <button onClick={() => scrollToSection('servicios')} className="text-left text-gray-600 hover:text-blue-900">
                  Servicios
                </button>
                <button onClick={() => scrollToSection('tarifas')} className="text-left text-gray-600 hover:text-blue-900">
                  Tarifas
                </button>
                <button onClick={() => scrollToSection('contacto')} className="text-left text-gray-600 hover:text-blue-900">
                  Contacto
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6">
        {/* Hero Section */}
        <section className="py-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-800 text-sm font-medium">
                <Shield className="w-4 h-4 mr-2" />
                Espacio Confidencial y Profesional
              </div>
              
              <h2 className="text-4xl lg:text-5xl font-bold text-blue-900 leading-tight">
                Acompañamiento psicoanalítico 
                <span className="text-gray-700"> serio y profundo</span>
              </h2>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Espacio confidencial para el trabajo terapéutico. Trabajo con adultos que buscan explorar su mundo interior, transitar estados de angustia, duelo, dificultades en vínculos y reconfigurar su proyecto de vida.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 py-6">
                <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm">
                  <Clock className="w-5 h-5 text-blue-900" />
                  <div>
                    <p className="font-medium text-gray-900">45 minutos</p>
                    <p className="text-sm text-gray-500">por sesión</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white rounded-lg shadow-sm">
                  <User className="w-5 h-5 text-blue-900" />
                  <div>
                    <p className="font-medium text-gray-900">Modalidades</p>
                    <p className="text-sm text-gray-500">Online y presencial</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => scrollToSection('contacto')}
                  className="px-8 py-4 rounded-lg bg-blue-900 text-white font-medium hover:bg-blue-800 transition-all transform hover:scale-105 shadow-lg"
                >
                  Agendar Primera Cita
                </button>
                <button 
                  onClick={() => scrollToSection('tarifas')}
                  className="px-8 py-4 rounded-lg border-2 border-blue-900 text-blue-900 font-medium hover:bg-blue-50 transition-colors"
                >
                  Ver Tarifas
                </button>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 rounded-3xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="text-center">
                    <User className="w-24 h-24 text-blue-700 mx-auto mb-4" />
                    <p className="text-blue-700 font-medium">Foto Profesional</p>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-900/10 rounded-full -z-10"></div>
                <div className="absolute -top-4 -left-4 w-20 h-20 bg-blue-600/20 rounded-full -z-10"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="servicios" className="py-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">Servicios Profesionales</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Trabajo en sesiones individuales desde un marco psicoanalítico, ofreciendo acompañamiento sostenido y atención especializada.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="group relative p-8 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="absolute top-6 right-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-blue-700" />
                </div>
              </div>
              
              <h4 className="text-xl font-bold text-gray-900 mb-3">Sesión Individual</h4>
              <p className="text-gray-600 mb-6">Sesión única de 45 minutos. Ideal para evaluación inicial o atención puntual.</p>
              
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-3xl font-bold text-blue-900">$750</span>
                <span className="text-gray-500">MXN</span>
              </div>
              
              <button className="w-full px-6 py-3 rounded-lg bg-gradient-to-r from-blue-900 to-blue-700 text-white font-medium hover:shadow-lg transition-all transform hover:scale-105">
                Pagar Sesión Suelta
              </button>
            </div>

            <div className="group relative p-8 bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 text-white">
              <div className="absolute top-6 right-6">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              </div>
              
              <div className="mb-3">
                <span className="px-3 py-1 bg-white/20 rounded-full text-sm font-medium">Recomendado</span>
              </div>
              
              <h4 className="text-xl font-bold mb-3">Proceso Intensivo</h4>
              <p className="text-blue-100 mb-6">Proceso recomendado para trabajo sostenido: encuentros dos veces por semana de 45 minutos cada uno.</p>
              
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-bold">$550</span>
                <span className="text-blue-100">MXN por sesión</span>
              </div>
              <p className="text-sm text-blue-200 mb-6">Contrata paquete o paga por sesión según acuerdo</p>
              
              <button className="w-full px-6 py-3 rounded-lg bg-white text-blue-900 font-medium hover:bg-gray-50 transition-all transform hover:scale-105">
                Iniciar Proceso
              </button>
            </div>
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-xl">
            <p className="text-sm text-blue-800 text-center">
              <Shield className="inline w-4 h-4 mr-1" />
              Ambas modalidades incluyen sesiones de 45 minutos.
            </p>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="tarifas" className="py-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-blue-900 mb-4">Tarifas Transparentes</h3>
            <p className="text-lg text-gray-600">Precios claros y accesibles para tu proceso terapéutico</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-white rounded-xl shadow-md text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-8 h-8 text-blue-700" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Sesión Suelta</h4>
              <div className="text-2xl font-bold text-blue-900 mb-1">$750 MXN</div>
              <p className="text-sm text-gray-500">45 minutos por sesión</p>
            </div>

            <div className="p-6 bg-white rounded-xl shadow-md text-center hover:shadow-lg transition-shadow border-2 border-blue-200">
              <div className="w-16 h-16 bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Proceso 2x semana</h4>
              <div className="text-2xl font-bold text-blue-900 mb-1">$550 MXN</div>
              <p className="text-sm text-gray-500">por sesión de 45 minutos</p>
            </div>

          </div>
        </section>

        {/* Contact Section */}
        <section id="contacto" className="py-16">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h3 className="text-3xl font-bold text-blue-900 mb-4">Contacto</h3>
              <p className="text-lg text-gray-600 mb-8">
                Escríbeme para consultas, agendar una sesión o aclarar dudas sobre los paquetes. Respondo en menos de 24 horas.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-blue-700" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <a href="mailto:contacto@psicoterapia.mx" className="text-blue-700 hover:underline">
                      contacto@psicoterapia.mx
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-blue-700" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Teléfono</p>
                    <a href="tel:+525512345678" className="text-blue-700 hover:underline">
                      +52 55 1234 5678
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-white rounded-lg shadow-sm">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-blue-700" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Horario de Atención</p>
                    <p className="text-gray-600">Lun-Vie: 9:00-18:00</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h4 className="text-xl font-bold text-gray-900 mb-6">Envía un Mensaje</h4>
              
              {showSuccess && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 text-green-800">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">¡Mensaje enviado exitosamente!</span>
                  </div>
                  <p className="text-green-700 text-sm mt-1">Te contactaré pronto para agendar tu cita.</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <input
                    type="text"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Nombre completo"
                    required
                  />
                </div>
                
                <div>
                  <input
                    type="email"
                    name="correo"
                    value={formData.correo}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Correo electrónico"
                    required
                  />
                </div>
                
                <div>
                  <input
                    type="tel"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Teléfono (opcional)"
                  />
                </div>
                
                <div>
                  <textarea
                    name="mensaje"
                    value={formData.mensaje}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    placeholder="Cuéntame brevemente qué te lleva a buscar terapia..."
                    required
                  />
                </div>
                
                <button
                  type="submit"
                  disabled={!isFormValid || isSubmitting}
                  className="w-full px-6 py-4 rounded-lg bg-blue-900 text-white font-medium hover:bg-blue-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all transform hover:scale-105"
                >
                  {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-xs text-gray-500 leading-relaxed">
                  Al contactar, usted consiente el tratamiento de datos personales con fines de agenda y prestación de servicios profesionales según nuestra política de privacidad. Todas las comunicaciones son estrictamente confidenciales.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
              JV
            </div>
            <div>
              <p className="font-bold">Psic. José Velázquez</p>
              <p className="text-gray-300 text-sm">Psicoterapeuta Psicoanalítico</p>
            </div>
          </div>
          
          <p className="text-gray-300 mb-4">
            © {new Date().getFullYear()} José Velázquez — Psicoterapeuta Psicoanalítico. Todos los derechos reservados.
          </p>
          
          <div className="flex justify-center gap-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Política de Cancelación</a>
            <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-700">
            <div className="flex items-center justify-center gap-2 text-blue-300">
              <Shield className="w-4 h-4" />
              <span className="text-sm">Atención profesional y confidencial</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}