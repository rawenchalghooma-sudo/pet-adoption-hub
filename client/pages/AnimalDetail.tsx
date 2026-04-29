import { useParams, Link, useNavigate } from "react-router-dom";
import { Heart, ArrowLeft, Calendar, Tag, FileText } from "lucide-react";
import { useState } from "react";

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
  fullDescription?: string;
  personality: string[];
  vaccinated: boolean;
  neutered: boolean;
  adoptionFee: string;
}

const animals: Animal[] = [
  {
    id: 1,
    name: "Luna",
    age: "2 ans",
    breed: "Husky Sibérien",
    type: "Chien",
    image: "🐕",
    photoUrl: "https://images.pexels.com/photos/13312610/pexels-photo-13312610.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description: "Énergique et affectueuse",
    color: "from-blue-500 to-cyan-500",
    fullDescription:
      "Luna est une magnifique Husky Sibérienne pleine d'énergie et d'amour. Elle adore jouer, faire du sport et passer du temps avec sa famille. Luna est très affectueuse et adore les câlins après une bonne journée de jeu.",
    personality: [
      "Énergique",
      "Affectueuse",
      "Fidèle",
      "Intelligente",
      "Amical",
    ],
    vaccinated: true,
    neutered: true,
    adoptionFee: "450 TND",
  },
  {
    id: 2,
    name: "Minou",
    age: "1 an",
    breed: "Chat Persan",
    type: "Chat",
    image: "🐈",
    photoUrl: "https://images.pexels.com/photos/11597773/pexels-photo-11597773.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description: "Doux et câlin",
    color: "from-orange-400 to-pink-500",
    fullDescription:
      "Minou est un adorable chat Persan très doux et câlin. Il aime se faire dorloter et passer ses journées sur vos genoux. Minou est le compagnon idéal pour une vie tranquille et sereine.",
    personality: [
      "Doux",
      "Calme",
      "Câlin",
      "Indépendant",
      "Affectueux",
    ],
    vaccinated: true,
    neutered: true,
    adoptionFee: "360 TND",
  },
  {
    id: 3,
    name: "Rex",
    age: "3 ans",
    breed: "Labrador Doré",
    type: "Chien",
    image: "🐕",
    photoUrl: "https://images.pexels.com/photos/28683176/pexels-photo-28683176.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description: "Loyal et joueur",
    color: "from-amber-500 to-orange-600",
    fullDescription:
      "Rex est un merveilleux Labrador Doré qui est la loyauté incarnée. Il adore jouer à la balle, nager et passer du temps avec ses humains. Rex est très obéissant et facile à éduquer.",
    personality: [
      "Loyal",
      "Joueur",
      "Intelligent",
      "Affectueux",
      "Obéissant",
    ],
    vaccinated: true,
    neutered: true,
    adoptionFee: "540 TND",
  },
  {
    id: 4,
    name: "Bella",
    age: "6 mois",
    breed: "Chaton Bengal",
    type: "Chat",
    image: "🐈",
    photoUrl: "https://images.pexels.com/photos/37090110/pexels-photo-37090110.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description: "Curieuse et espiègle",
    color: "from-rose-400 to-red-500",
    fullDescription:
      "Bella est une jeune et curieuse chatte Bengal avec un pelage magnifique. Elle est très espiègle et adore explorer son environnement. Bella aime aussi les moments de tendresse avec ses humains.",
    personality: [
      "Curieuse",
      "Espiègle",
      "Vive",
      "Affectueuse",
      "Ludique",
    ],
    vaccinated: true,
    neutered: false,
    adoptionFee: "600 TND",
  },
  {
    id: 5,
    name: "Max",
    age: "4 ans",
    breed: "Berger Allemand",
    type: "Chien",
    image: "🐕",
    photoUrl: "https://images.pexels.com/photos/28704693/pexels-photo-28704693.jpeg?auto=compress&cs=tinysrgb&w=1000",
    description: "Intelligent et protecteur",
    color: "from-stone-700 to-yellow-600",
    fullDescription:
      "Max est un magnifique Berger Allemand très intelligent et protecteur. Il est parfait pour une famille active. Max aime les promenades longues et les jeux d'intelligence.",
    personality: [
      "Intelligent",
      "Protecteur",
      "Loyal",
      "Obéissant",
      "Attentif",
    ],
    vaccinated: true,
    neutered: true,
    adoptionFee: "600 TND",
  },
  {
    id: 6,
    name: "Whiskers",
    age: "2 ans",
    breed: "Chat Tigré",
    type: "Chat",
    image: "🐈",
    photoUrl: "https://images.pexels.com/photos/37294639/pexels-photo-37294639.png?auto=compress&cs=tinysrgb&w=1000",
    description: "Indépendant et affectueux",
    color: "from-slate-500 to-orange-500",
    fullDescription:
      "Whiskers est un chat tigré charmant avec une personnalité équilibrée. Il aime son indépendance mais aussi les moments de tendresse. Whiskers est très attaché à sa famille.",
    personality: [
      "Indépendant",
      "Affectueux",
      "Calme",
      "Joueur",
      "Intelligent",
    ],
    vaccinated: true,
    neutered: true,
    adoptionFee: "300 TND",
  },
];

export default function AnimalDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [adopted, setAdopted] = useState(false);

  const animal = animals.find((a) => a.id === parseInt(id || "0"));

  if (!animal) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-3xl font-bold text-foreground mb-4">
            Animal non trouvé
          </h1>
          <Link to="/" className="button-primary">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  const handleAdopt = () => {
    setAdopted(true);
    setTimeout(() => {
      navigate("/");
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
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
              className="text-foreground hover:text-primary transition-colors"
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
        {/* Back Button */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
          >
            <ArrowLeft size={20} />
            Retour aux animaux
          </button>
        </div>

        {/* Animal Detail Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left: Image */}
            <div>
              <div className="h-96 rounded-2xl shadow-xl overflow-hidden">
                <img
                  src={animal.photoUrl}
                  alt={animal.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Quick Info Cards */}
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="card-base p-4 text-center">
                  <div className="text-2xl mb-2">📅</div>
                  <p className="text-sm text-gray-600">Âge</p>
                  <p className="font-semibold text-foreground">{animal.age}</p>
                </div>
                <div className="card-base p-4 text-center">
                  <div className="text-2xl mb-2">🏷️</div>
                  <p className="text-sm text-gray-600">Type</p>
                  <p className="font-semibold text-foreground">{animal.type}</p>
                </div>
                <div className="card-base p-4 text-center">
                  <div className="text-2xl mb-2">💉</div>
                  <p className="text-sm text-gray-600">Vaccin</p>
                  <p className="font-semibold text-foreground">
                    {animal.vaccinated ? "✅ Oui" : "❌ Non"}
                  </p>
                </div>
                <div className="card-base p-4 text-center">
                  <div className="text-2xl mb-2">✂️</div>
                  <p className="text-sm text-gray-600">Stérilisé</p>
                  <p className="font-semibold text-foreground">
                    {animal.neutered ? "✅ Oui" : "❌ Non"}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Information */}
            <div>
              <h1 className="text-5xl font-bold text-foreground mb-2">
                {animal.name}
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                {animal.breed} • {animal.type}
              </p>

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <FileText size={24} />
                  À propos de {animal.name}
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed">
                  {animal.fullDescription}
                </p>
              </div>

              {/* Personality */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Personnalité & Traits
                </h3>
                <div className="flex flex-wrap gap-3">
                  {animal.personality.map((trait) => (
                    <span
                      key={trait}
                      className="px-4 py-2 bg-secondary text-secondary-foreground rounded-full font-medium"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              {/* Adoption Fee */}
              <div className="card-base bg-gradient-to-r from-primary/10 to-accent/10 p-6 mb-8 border border-primary/20">
                <p className="text-sm text-gray-600 mb-2">Frais d'adoption</p>
                <p className="text-4xl font-bold text-primary">
                  {animal.adoptionFee}
                </p>
                <p className="text-sm text-gray-600 mt-2">
                Inclus : vaccination, stérilisation, et dossier de santé complet
              </p>
              </div>

              {/* Adoption Button */}
              {adopted ? (
                <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 text-center">
                  <div className="text-5xl mb-4">💚</div>
                  <h4 className="text-2xl font-bold text-green-700 mb-2">
                    Bravo !
                  </h4>
                  <p className="text-green-700 text-lg">
                    Vous avez adopté {animal.name} ! 🎉<br />
                    Redirection vers l'accueil...
                  </p>
                </div>
              ) : (
                <button
                  onClick={handleAdopt}
                  className="w-full button-primary flex items-center justify-center gap-2 text-lg py-4"
                >
                  <Heart size={24} fill="currentColor" />
                  Adopter {animal.name}
                </button>
              )}
            </div>
          </div>
        </section>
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
                Trouvez votre compagnon idéal et donnez un foyer à un animal
                qui en a besoin.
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
                  <Link
                    to="/contact"
                    className="hover:text-white transition-colors"
                  >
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
