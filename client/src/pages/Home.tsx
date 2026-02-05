import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, Star } from "lucide-react";
import content from "../content.json";

export default function Home() {
  const { empresaInfo, servicos, depoimentos, imagens } = content;
  const diferenciais = [
    { titulo: "Experiência", descricao: "Anos de mercado", icone: "🏆" },
    { titulo: "Qualidade", descricao: "Serviços certificados", icone: "✓" },
    { titulo: "Atendimento", descricao: "Equipe dedicada", icone: "👥" },
    { titulo: "Garantia", descricao: "Satisfação garantida", icone: "🛡️" }
  ];

  return (
    <div className="min-h-screen">
      <header className="bg-card shadow-organic sticky top-0 z-50">
        <nav className="container py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl md:text-3xl font-bold text-primary">{empresaInfo.nome}</h1>
            <div className="hidden md:flex gap-6">
              <a href="#inicio" className="text-foreground hover:text-primary transition-colors">Início</a>
              <a href="#servicos" className="text-foreground hover:text-primary transition-colors">Serviços</a>
              <a href="#sobre" className="text-foreground hover:text-primary transition-colors">Sobre</a>
              <a href="#contato" className="text-foreground hover:text-primary transition-colors">Contato</a>
            </div>
            <Button 
              className="rounded-full"
              onClick={() => window.location.href = `https://wa.me/${empresaInfo.whatsapp}`}
            >
              WhatsApp
            </Button>
          </div>
        </nav>
      </header>

      <section id="inicio" className="relative min-h-[600px] flex items-center justify-center bg-cover bg-center" style={{ backgroundImage: `url(${imagens.hero})` }}>
        <div className="absolute inset-0 bg-black/50" />
        <div className="container relative z-10 text-center text-white">
          <h2 className="text-5xl font-bold mb-4">{empresaInfo.nome}</h2>
          <p className="text-xl mb-8">{empresaInfo.slogan}</p>
          <Button size="lg" onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })}>
            Conhecer Serviços
          </Button>
        </div>
      </section>

      <section id="servicos" className="py-20 bg-background">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Nossos Serviços</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {servicos.map((s, i) => (
              <Card key={i} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6 text-center">
                  <span className="text-4xl mb-4 block">{s.icone}</span>
                  <h3 className="text-xl font-bold mb-2">{s.titulo}</h3>
                  <p className="text-muted-foreground">{s.descricao}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="py-20 bg-muted">
        <div className="container grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">Sobre Nós</h2>
            <p className="text-lg text-muted-foreground mb-6">{empresaInfo.descricao}</p>
            <div className="grid grid-cols-2 gap-4">
              {diferenciais.map((d, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-primary">{d.icone}</span>
                  <span className="font-medium">{d.titulo}</span>
                </div>
              ))}
            </div>
          </div>
          <img src={imagens.sobre} alt="Sobre" className="rounded-2xl shadow-xl" />
        </div>
      </section>

      <section id="contato" className="py-20 bg-background">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">Fale Conosco</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Phone className="mx-auto mb-4 text-primary" />
              <h3 className="font-bold">Telefone</h3>
              <p>{empresaInfo.telefone}</p>
            </div>
            <div className="text-center">
              <Mail className="mx-auto mb-4 text-primary" />
              <h3 className="font-bold">E-mail</h3>
              <p>{empresaInfo.email}</p>
            </div>
            <div className="text-center">
              <MapPin className="mx-auto mb-4 text-primary" />
              <h3 className="font-bold">Endereço</h3>
              <p>{empresaInfo.endereco}</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-card py-12 border-t">
        <div className="container text-center">
          <p className="mb-4">© {new Date().getFullYear()} {empresaInfo.nome}. Todos os direitos reservados.</p>
          <div className="flex justify-center gap-4">
            {empresaInfo.instagram && <a href={`https://instagram.com/${empresaInfo.instagram.replace('@','')}`} className="text-primary">Instagram</a>}
            {empresaInfo.facebook && <a href={`https://facebook.com/${empresaInfo.facebook}`} className="text-primary">Facebook</a>}
          </div>
        </div>
      </footer>
    </div>
  );
}
