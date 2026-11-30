import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const repositories = [
  { name: "Answear", slug: "answear", category: "Fashion" },
  { name: "Automobilus", slug: "automobilus", category: "Auto" },
  { name: "Car vertical", slug: "carvertical", category: "Auto" },
  { name: "CCC", slug: "ccc", category: "Încălțăminte" },
  { name: "Cărturești", slug: "carturesti", category: "Cărți" },
  { name: "Cropp", slug: "cropp", category: "Fashion" },
  { name: "Douglas", slug: "douglas", category: "Cosmetice" },
  { name: "Dr Max", slug: "dr-max", category: "Farmacie" },
  { name: "Dyson", slug: "dyson", category: "Electrocasnice" },
  { name: "Elefant", slug: "elefant", category: "Cărți & Jucării" },
  { name: "ePantofi", slug: "epantofi", category: "Încălțăminte" },
  { name: "evoMAG", slug: "evomag", category: "Electronice" },
  { name: "Eyerim", slug: "eyerim", category: "Ochelari" },
  { name: "Fashion Days", slug: "fashion-days", category: "Fashion" },
  { name: "Footshop", slug: "footshop", category: "Încălțăminte" },
  { name: "GRYXX", slug: "gryxx", category: "Gaming" },
  { name: "House", slug: "house", category: "Fashion" },
  { name: "Intimax", slug: "intimax", category: "Lingerie" },
  { name: "Lensa", slug: "lensa", category: "Lentile" },
  { name: "Libris", slug: "libris", category: "Cărți" },
  { name: "Lounge by Zalando", slug: "lounge-by-zalando", category: "Fashion" },
  { name: "Mobilfox", slug: "mobilfox", category: "Telefoane" },
  { name: "Modivo", slug: "modivo", category: "Fashion" },
  { name: "Mohito", slug: "mohito", category: "Fashion" },
  { name: "Nemira", slug: "nemira", category: "Cărți" },
  { name: "Noriel", slug: "noriel", category: "Jucării" },
  { name: "Notino", slug: "notino", category: "Parfumuri" },
  { name: "Otter", slug: "otter", category: "Telefoane" },
  { name: "Ozone", slug: "ozone", category: "Electronice" },
  { name: "PetMax", slug: "petmax", category: "Pet Shop" },
  { name: "Picadili", slug: "picadili", category: "Livrare mâncare" },
  { name: "Remedium Farm", slug: "remedium-farm", category: "Farmacie" },
  { name: "Salt Bank", slug: "salt-bank", category: "Bancă" },
  { name: "Sinsay", slug: "sinsay", category: "Fashion" },
  { name: "Spring Farma", slug: "spring-farma", category: "Farmacie" },
  { name: "Spy Shop", slug: "spy-shop", category: "Securitate" },
  { name: "Tezyo", slug: "tezyo", category: "Detergenți" },
  { name: "Trendyol", slug: "trendyol", category: "Fashion" },
  { name: "Wolt", slug: "wolt", category: "Livrare mâncare" },
];

const categoryColors: Record<string, string> = {
  "Fashion": "bg-pink-100 text-pink-800 border-pink-200",
  "Retail": "bg-blue-100 text-blue-800 border-blue-200",
  "Cărți": "bg-amber-100 text-amber-800 border-amber-200",
  "Farmacie": "bg-emerald-100 text-emerald-800 border-emerald-200",
  "Cărți & Jucării": "bg-orange-100 text-orange-800 border-orange-200",
  "Jucării": "bg-orange-100 text-orange-800 border-orange-200",
  "Încălțăminte": "bg-violet-100 text-violet-800 border-violet-200",
  "Electronice": "bg-cyan-100 text-cyan-800 border-cyan-200",
  "Electrocasnice": "bg-teal-100 text-teal-800 border-teal-200",
  "Cosmetice": "bg-rose-100 text-rose-800 border-rose-200",
  "Parfumuri": "bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200",
  "Lingerie": "bg-pink-100 text-pink-800 border-pink-200",
  "Gaming": "bg-indigo-100 text-indigo-800 border-indigo-200",
  "Telefoane": "bg-purple-100 text-purple-800 border-purple-200",
  "Lentile": "bg-sky-100 text-sky-800 border-sky-200",
  "Ochelari": "bg-sky-100 text-sky-800 border-sky-200",
  "Detergenți": "bg-lime-100 text-lime-800 border-lime-200",
  "Livrare mâncare": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "Bancă": "bg-blue-100 text-blue-800 border-blue-200",
  "Pet Shop": "bg-yellow-100 text-yellow-800 border-yellow-200",
  "Securitate": "bg-red-100 text-red-800 border-red-200",
  "Auto": "bg-sky-100 text-sky-800 border-sky-200",
};

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-48 md:w-96 h-48 md:h-96 bg-primary/10 rounded-full blur-3xl animate-glow" />
        <div className="absolute bottom-1/4 right-1/4 w-40 md:w-80 h-40 md:h-80 bg-accent/10 rounded-full blur-3xl animate-glow" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 w-32 md:w-64 h-32 md:h-64 bg-chart-3/10 rounded-full blur-3xl animate-glow" style={{ animationDelay: '0.5s' }} />
      </div>

      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 md:py-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 md:gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-lg md:text-xl font-bold text-background">C</span>
            </div>
            <span className="text-lg md:text-xl font-bold gradient-text">Cuponoman</span>
          </div>
          <Button asChild variant="outline" size="sm" className="border-primary/50 text-xs md:text-sm">
            <a href="https://cuponoman.ro" target="_blank" rel="noopener">
              <span className="hidden sm:inline">Vizitează </span>cuponoman.ro
            </a>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-12 md:py-20 text-center">
        <div className="animate-float inline-block mb-4 md:mb-6">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto shadow-lg shadow-primary/25">
            <span className="text-3xl md:text-4xl font-bold text-background">C</span>
          </div>
        </div>
        <h1 className="text-3xl sm:text-5xl md:text-7xl font-bold mb-4 md:mb-6">
          <span className="gradient-text">Colecție Coduri</span>
          <br />
          <span className="text-foreground/90">de Reducere</span>
        </h1>
        <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto mb-6 md:mb-8 px-2">
          Pachete NPM open-source cu coduri de reducere pentru cele mai populare magazine online din România. 
          Creat de echipa <a href="https://cuponoman.ro" className="text-primary">Cuponoman</a>.
        </p>
        <div className="flex gap-2 md:gap-4 justify-center flex-wrap">
          <Badge variant="outline" className="px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm border-primary/50">
            🏪 {repositories.length} Magazine
          </Badge>
          <Badge variant="outline" className="px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm border-accent/50">
            📦 Pachete NPM
          </Badge>
          <Badge variant="outline" className="px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm border-chart-3/50">
            🔓 Open Source
          </Badge>
        </div>
      </section>

      {/* Repositories Grid */}
      <section className="container mx-auto px-4 pb-12 md:pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {repositories.map((repo, index) => (
            <Card 
              key={repo.slug} 
              className="bg-card/50 backdrop-blur border-border/50 overflow-hidden"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <CardHeader className="pb-2 md:pb-3 p-4 md:p-6">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <CardTitle className="text-lg md:text-xl">
                      {repo.name}
                    </CardTitle>
                    <CardDescription className="mt-1 text-xs md:text-sm truncate">
                      cod-reducere-{repo.slug}
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className={`shrink-0 text-xs ${categoryColors[repo.category] || "bg-gray-100 text-gray-700 border-gray-200"}`}>
                    {repo.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0 p-4 md:p-6 md:pt-0">
                <div className="flex gap-2 mb-3 md:mb-4">
                  <code className="text-xs bg-muted px-2 py-1 rounded font-mono truncate">
                    npm i cod-reducere-{repo.slug}
                  </code>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <Button asChild size="sm" className="bg-primary text-xs md:text-sm">
                    <a 
                      href={`https://cuponoman.github.io/cod-reducere-${repo.slug}/`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                    >
                      <svg className="w-4 h-4 mr-1.5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                      </svg>
                      GitHub
                    </a>
                  </Button>
                  <Button asChild size="sm" variant="outline" className="border-accent/50 text-xs md:text-sm">
                    <a 
                      href={`https://cuponoman.ro/magazin/${repo.slug}`} 
                      target="_blank" 
                      rel="noopener"
                    >
                      Cod reducere {repo.name}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            Creat cu ❤️ de echipa{" "}
            <a href="https://cuponoman.ro" className="text-primary footer-link">
              Cuponoman
            </a>
          </p>
          <p className="text-sm text-muted-foreground/60 mt-2">
            © {new Date().getFullYear()} Cuponoman. Toate drepturile rezervate.
          </p>
        </div>
      </footer>
    </div>
  );
}
