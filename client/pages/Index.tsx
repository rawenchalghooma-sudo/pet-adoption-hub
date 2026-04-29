import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, Star } from "lucide-react";

interface Animal {
  id: number;
  name: string;
  age: string;
  breed: string;
  type: string;
  image: string;
  photoUrl: string;
  description: string;
  color: string;
}

const animals: Animal[] = [
  {
    id: 1,
    name: "Luna",
    age: "2 ans",
    breed: "Husky Sibérien",
    type: "chien",
    image: "🐕",
    photoUrl: "https://images.pexels.com/photos/13312610/pexels-photo-13312610.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Énergique et affectueuse",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    name: "Minou",
    age: "1 an",
    breed: "Chat Persan",
    type: "chat",
    image: "🐈",
    photoUrl: "https://images.pexels.com/photos/11597773/pexels-photo-11597773.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Doux et câlin",
    color: "from-orange-400 to-pink-500",
  },
  {
    id: 3,
    name: "Rex",
    age: "3 ans",
    breed: "Labrador Doré",
    type: "chien",
    image: "🐕",
    photoUrl: "https://images.pexels.com/photos/28683176/pexels-photo-28683176.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Loyal et joueur",
    color: "from-amber-500 to-orange-600",
  },
  {
    id: 4,
    name: "Bella",
    age: "6 mois",
    breed: "Chaton Bengal",
    type: "chat",
    image: "🐈",
    photoUrl: "https://images.pexels.com/photos/37090110/pexels-photo-37090110.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Curieuse et espiègle",
    color: "from-rose-400 to-red-500",
  },
  {
    id: 5,
    name: "Max",
    age: "4 ans",
    breed: "Berger Allemand",
    type: "chien",
    image: "🐕",
    photoUrl: "https://images.pexels.com/photos/28704693/pexels-photo-28704693.jpeg?auto=compress&cs=tinysrgb&w=800",
    description: "Intelligent et protecteur",
    color: "from-stone-700 to-yellow-600",
  },
  {
    id: 6,
    name: "Whiskers",
    age: "2 ans",
    breed: "Chat Tigré",
    type: "chat",
    image: "🐈",
    photoUrl: "https://images.pexels.com/photos/37294639/pexels-photo-37294639.png?auto=compress&cs=tinysrgb&w=800",
    description: "Indépendant et affectueux",
    color: "from-slate-500 to-orange-500",
  },
];

export default function Index() {
  const [adoptedAnimals, setAdoptedAnimals] = useState<number[]>([]);

  const handleAdopt = (animalId: number) => {
    setAdoptedAnimals([...adoptedAnimals, animalId]);
    // Reset after 2 seconds
    setTimeout(() => {
      setAdoptedAnimals((prev) => prev.filter((id) => id !== animalId));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-3xl group-hover:scale-110 transition-transform">
              🐾
            </span>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              PawsAdopt
            </h1>
          </Link>
          <nav className="flex items-center gap-8">
            <Link
              to="/"
              className="text-foreground font-medium hover:text-primary transition-colors border-b-2 border-primary"
            >
              Accueil
            </Link>
            <Link
              to="/contact"
              className="text-foreground hover:text-primary transition-colors"
            >
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary via-purple-400 to-accent py-20 md:py-28 relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-10 right-10 text-7xl opacity-20">🐕</div>
          <div className="absolute bottom-10 left-10 text-7xl opacity-20">🐈</div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center text-white">
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Trouvez Votre Compagnon Idéal
              </h1>
              <p className="text-xl md:text-2xl mb-8 opacity-95 max-w-2xl mx-auto">
                Découvrez des animaux merveilleux en attente d'une famille aimante.
                Offrez-leur un foyer, recevez de l'amour en retour.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#animals"
                  className="button-primary bg-white text-primary hover:bg-gray-100"
                >
                  Voir les Animaux
                </a>
                <Link to="/contact" className="button-secondary">
                  Nous Contacter
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-heading text-center mb-12">
              Pourquoi Adopter ?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-5xl mb-4">❤️</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Sauver une Vie
                </h3>
                <p className="text-gray-600">
                  Chaque adoption fait une différence. Vous offrez une seconde
                  chance à un animal qui en a besoin.
                </p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">🏡</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Un Ami Fidèle
                </h3>
                <p className="text-gray-600">
                  Les animaux adoptés sont reconnaissants et deviennent vos
                  compagnons les plus fidèles.
                </p>
              </div>
              <div className="text-center">
                <div className="text-5xl mb-4">🌟</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  Amour Inconditionnel
                </h3>
                <p className="text-gray-600">
                  Vivez une expérience enrichissante avec un compagnon qui vous
                  aimera sans condition.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Animals Grid Section */}
        <section id="animals" className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="section-heading text-center mb-12">
              Nos Animaux à l'Adoption
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {animals.map((animal) => (
                <Link
                  key={animal.id}
                  to={`/animal/${animal.id}`}
                  className="card-base overflow-hidden group hover:-translate-y-2 transition-transform duration-300 cursor-pointer"
                >
                  {/* Animal Image Background */}
                  <div className="h-48 overflow-hidden bg-gray-200 relative">
                    <img
                      src={animal.photoUrl}
                      alt={animal.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-2xl font-bold text-foreground">
                        {animal.name}
                      </h3>
                      <span className="text-primary text-xl">
                        <Star
                          size={24}
                          fill="currentColor"
                          className="text-secondary"
                        />
                      </span>
                    </div>

                    <p className="text-sm text-gray-500 mb-4">
                      {animal.breed} • {animal.age}
                    </p>

                    <p className="text-gray-700 mb-6">{animal.description}</p>

                    <div
                      onClick={(e) => {
                        e.preventDefault();
                        handleAdopt(animal.id);
                      }}
                      className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                        adoptedAnimals.includes(animal.id)
                          ? "bg-green-100 text-green-700"
                          : "bg-primary hover:bg-primary/90 text-white hover:shadow-lg"
                      }`}
                    >
                      {adoptedAnimals.includes(animal.id) ? (
                        <>
                          <Heart size={20} fill="currentColor" />
                          <span>Adoption simulée !</span>
                        </>
                      ) : (
                        <>
                          <Heart size={20} />
                          <span>Voir les détails</span>
                        </>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-20 bg-gradient-to-r from-accent to-primary text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Prêt à Changer une Vie ?
            </h2>
            <p className="text-lg opacity-95 mb-8 max-w-2xl mx-auto">
              Contactez-nous dès aujourd'hui pour en savoir plus sur le processus
              d'adoption et trouver votre compagnon parfait.
            </p>
            <Link to="/contact" className="button-secondary">
              Démarrer l'Adoption
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-white">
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
                  <a
                    href="#animals"
                    className="hover:text-white transition-colors"
                  >
                    Animaux
                  </a>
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
