import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", message: "" });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl">🐾</span>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              PawsAdopt
            </h1>
          </Link>
          <nav className="flex items-center gap-8">
            <Link
              to="/"
              className="text-foreground hover:text-primary transition-colors"
            >
              Accueil
            </Link>
            <Link
              to="/contact"
              className="text-primary font-semibold border-b-2 border-primary"
            >
              Contact
            </Link>
          </nav>
        </div>
      </header>

      {/* Contact Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h2 className="section-heading">Nous Contacter</h2>
            <p className="text-gray-600 text-lg mb-8">
              Vous avez des questions sur nos animaux ou notre plateforme ? 
              N'hésitez pas à nous contacter. Notre équipe est là pour vous aider 
              dans votre parcours d'adoption.
            </p>

            <div className="space-y-8">
              <div>
              <h3 className="font-semibold text-lg text-foreground mb-2">
                📧 Email
              </h3>
              <p className="text-gray-600">contact@pawsadopt.tn</p>
            </div>

            <div>
              <h3 className="font-semibold text-lg text-foreground mb-2">
                📱 Téléphone
              </h3>
              <p className="text-gray-600">+216 71 123 456</p>
            </div>

            <div>
              <h3 className="font-semibold text-lg text-foreground mb-2">
                📍 Adresse
              </h3>
              <p className="text-gray-600">
                123 Avenue Habib Bourguiba<br />
                1000 Tunis, Tunisie
              </p>
            </div>

              <div>
                <h3 className="font-semibold text-lg text-foreground mb-2">
                  ⏰ Horaires
                </h3>
                <p className="text-gray-600">
                  Lundi - Vendredi: 9h - 18h<br />
                  Samedi: 10h - 16h<br />
                  Dimanche: Fermé
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <div className="card-base p-8">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Envoyez-nous un message
              </h3>

              {submitted ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                  <div className="text-4xl mb-4">✨</div>
                  <h4 className="font-semibold text-green-800 mb-2">
                    Merci pour votre message !
                  </h4>
                  <p className="text-green-700">
                    Nous vous répondrons dans les plus brefs délais.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Nom *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Votre nom"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="votre.email@exemple.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Téléphone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="+33 1 23 45 67 89"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={6}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                      placeholder="Votre message..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full button-primary flex items-center justify-center gap-2"
                  >
                    <Heart size={20} />
                    Envoyer le message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <span>🐾</span> PawsAdopt
              </h4>
              <p className="text-gray-300">
                Trouvez votre compagnon idéal et donnez un foyer à un animal qui en a besoin.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Liens Rapides</h4>
              <ul className="space-y-2 text-gray-300">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Accueil
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-white transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-300 text-sm">
                contact@pawsadopt.tn<br />
                +216 71 123 456
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
