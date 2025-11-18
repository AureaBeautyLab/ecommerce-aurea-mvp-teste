"use client";

import { useState } from "react";
import { ShoppingCart, Menu, X, Search, User, Heart, Star, ChevronRight, Sparkles, Shield, Truck, MessageCircle } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [cartItems, setCartItems] = useState<any[]>([]);

  const products = [
    {
      id: 1,
      name: "Sérum Vitamina C Premium",
      price: 189.90,
      image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&h=500&fit=crop",
      category: "Séruns",
      rating: 4.9,
      reviews: 234
    },
    {
      id: 2,
      name: "Creme Hidratante Noturno",
      price: 159.90,
      image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=500&fit=crop",
      category: "Hidratantes",
      rating: 4.8,
      reviews: 189
    },
    {
      id: 3,
      name: "Máscara Facial Detox",
      price: 129.90,
      image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400&h=500&fit=crop",
      category: "Máscaras",
      rating: 4.7,
      reviews: 156
    },
    {
      id: 4,
      name: "Óleo Essencial Revitalizante",
      price: 199.90,
      image: "https://images.unsplash.com/photo-1571875257727-256c39da42af?w=400&h=500&fit=crop",
      category: "Óleos",
      rating: 5.0,
      reviews: 312
    }
  ];

  const addToCart = (product: any) => {
    setCartItems([...cartItems, product]);
    setCartOpen(true);
  };

  const removeFromCart = (index: number) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  const totalCart = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#E8E6E1]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-[#D4AF37] to-[#C5A028] rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
              </div>
              <span className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#D4AF37] to-[#C5A028] bg-clip-text text-transparent">
                Aurea Beauty Lab
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link href="#colecoes" className="text-[#4A4A4A] hover:text-[#D4AF37] transition-colors">Coleções</Link>
              <Link href="#sobre" className="text-[#4A4A4A] hover:text-[#D4AF37] transition-colors">Sobre</Link>
              <Link href="#como-usar" className="text-[#4A4A4A] hover:text-[#D4AF37] transition-colors">Como Usar</Link>
              <Link href="#blog" className="text-[#4A4A4A] hover:text-[#D4AF37] transition-colors">Blog</Link>
              <Link href="#contato" className="text-[#4A4A4A] hover:text-[#D4AF37] transition-colors">Contato</Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button className="p-2 hover:bg-[#F5F5F0] rounded-full transition-colors">
                <Search className="w-5 h-5 text-[#4A4A4A]" />
              </button>
              <button className="p-2 hover:bg-[#F5F5F0] rounded-full transition-colors">
                <User className="w-5 h-5 text-[#4A4A4A]" />
              </button>
              <button className="p-2 hover:bg-[#F5F5F0] rounded-full transition-colors">
                <Heart className="w-5 h-5 text-[#4A4A4A]" />
              </button>
              <button 
                onClick={() => setCartOpen(true)}
                className="relative p-2 hover:bg-[#F5F5F0] rounded-full transition-colors"
              >
                <ShoppingCart className="w-5 h-5 text-[#4A4A4A]" />
                {cartItems.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#D4AF37] text-white text-xs rounded-full flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </button>
              <button 
                onClick={() => setMenuOpen(!menuOpen)}
                className="lg:hidden p-2 hover:bg-[#F5F5F0] rounded-full transition-colors"
              >
                {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-[#E8E6E1] bg-white">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
              <Link href="#colecoes" className="text-[#4A4A4A] hover:text-[#D4AF37] transition-colors">Coleções</Link>
              <Link href="#sobre" className="text-[#4A4A4A] hover:text-[#D4AF37] transition-colors">Sobre</Link>
              <Link href="#como-usar" className="text-[#4A4A4A] hover:text-[#D4AF37] transition-colors">Como Usar</Link>
              <Link href="#blog" className="text-[#4A4A4A] hover:text-[#D4AF37] transition-colors">Blog</Link>
              <Link href="#contato" className="text-[#4A4A4A] hover:text-[#D4AF37] transition-colors">Contato</Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 sm:pt-24 pb-12 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#FAFAF8] via-[#F5F5F0] to-[#E8E6E1] opacity-50"></div>
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="space-y-6 sm:space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-[#D4AF37]/20">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-sm text-[#4A4A4A]">Beleza Premium e Natural</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#2C2C2C] leading-tight">
                Descubra Sua
                <span className="block bg-gradient-to-r from-[#D4AF37] to-[#C5A028] bg-clip-text text-transparent">
                  Beleza Natural
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-[#6A6A6A] leading-relaxed">
                Produtos premium desenvolvidos com ingredientes naturais para realçar sua beleza única. Cuidados personalizados para cada tipo de pele.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300">
                  Explorar Produtos
                </button>
                <button className="px-8 py-4 bg-white text-[#D4AF37] rounded-full font-semibold border-2 border-[#D4AF37] hover:bg-[#D4AF37] hover:text-white transition-all duration-300">
                  Saiba Mais
                </button>
              </div>
              
              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 pt-8">
                <div className="flex flex-col items-center text-center">
                  <Shield className="w-8 h-8 text-[#D4AF37] mb-2" />
                  <span className="text-xs sm:text-sm text-[#6A6A6A]">100% Natural</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <Truck className="w-8 h-8 text-[#D4AF37] mb-2" />
                  <span className="text-xs sm:text-sm text-[#6A6A6A]">Frete Grátis</span>
                </div>
                <div className="flex flex-col items-center text-center">
                  <Star className="w-8 h-8 text-[#D4AF37] mb-2" />
                  <span className="text-xs sm:text-sm text-[#6A6A6A]">5.0 Avaliação</span>
                </div>
              </div>
            </div>

            <div className="relative animate-fade-in-up">
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/20 to-[#C5A028]/20 rounded-3xl blur-3xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=800&h=1000&fit=crop" 
                alt="Produtos Aurea Beauty Lab"
                className="relative rounded-3xl shadow-2xl w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="colecoes" className="py-12 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C2C2C] mb-4">
              Nossos Produtos
            </h2>
            <p className="text-lg text-[#6A6A6A] max-w-2xl mx-auto">
              Cuidados premium desenvolvidos especialmente para você
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {products.map((product, index) => (
              <div 
                key={product.id}
                className="group bg-[#FAFAF8] rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative overflow-hidden aspect-[4/5]">
                  <img 
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <button className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-[#D4AF37] hover:text-white transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-[#D4AF37]">
                    {product.category}
                  </div>
                </div>
                
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#2C2C2C] mb-2 group-hover:text-[#D4AF37] transition-colors">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                        ))}
                      </div>
                      <span className="text-sm text-[#6A6A6A]">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-[#D4AF37]">
                      R$ {product.price.toFixed(2)}
                    </p>
                  </div>
                  
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white rounded-full font-semibold hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Adicionar ao Carrinho
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-12 sm:py-20 bg-gradient-to-br from-[#FAFAF8] to-[#F5F5F0]">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C2C2C]">
                Sobre a Aurea Beauty Lab
              </h2>
              <p className="text-lg text-[#6A6A6A] leading-relaxed">
                Nascemos da paixão por beleza natural e cuidados premium. Cada produto é desenvolvido com ingredientes cuidadosamente selecionados, combinando ciência e natureza para resultados extraordinários.
              </p>
              <p className="text-lg text-[#6A6A6A] leading-relaxed">
                Nossa missão é proporcionar uma experiência única de autocuidado, realçando a beleza natural de cada pessoa através de produtos de alta qualidade e eficácia comprovada.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-[#D4AF37]">100%</div>
                  <div className="text-sm text-[#6A6A6A]">Ingredientes Naturais</div>
                </div>
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-[#D4AF37]">10k+</div>
                  <div className="text-sm text-[#6A6A6A]">Clientes Satisfeitos</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=1000&fit=crop"
                alt="Sobre Aurea Beauty Lab"
                className="rounded-3xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section id="como-usar" className="py-12 sm:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#2C2C2C] mb-4">
              Como Usar
            </h2>
            <p className="text-lg text-[#6A6A6A] max-w-2xl mx-auto">
              Siga nossa rotina de cuidados para resultados incríveis
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Limpeza", desc: "Limpe suavemente o rosto com nosso sabonete facial" },
              { step: "02", title: "Tonificação", desc: "Aplique o tônico para equilibrar o pH da pele" },
              { step: "03", title: "Tratamento", desc: "Use o sérum específico para suas necessidades" },
              { step: "04", title: "Hidratação", desc: "Finalize com nosso creme hidratante premium" }
            ].map((item, index) => (
              <div key={index} className="text-center space-y-4 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="w-16 h-16 mx-auto bg-gradient-to-br from-[#D4AF37] to-[#C5A028] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-[#2C2C2C]">{item.title}</h3>
                <p className="text-[#6A6A6A]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-r from-[#D4AF37] to-[#C5A028]">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Receba Ofertas Exclusivas
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Inscreva-se e ganhe 10% de desconto na primeira compra
          </p>
          <div className="max-w-md mx-auto flex flex-col sm:flex-row gap-4">
            <input 
              type="email"
              placeholder="Seu melhor e-mail"
              className="flex-1 px-6 py-4 rounded-full text-[#2C2C2C] focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="px-8 py-4 bg-white text-[#D4AF37] rounded-full font-semibold hover:bg-[#2C2C2C] hover:text-white transition-all duration-300 flex items-center justify-center gap-2">
              Inscrever
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C2C2C] text-white py-12">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4 text-[#D4AF37]">Aurea Beauty Lab</h3>
              <p className="text-white/70">Beleza premium e natural para você</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <div className="space-y-2">
                <Link href="#" className="block text-white/70 hover:text-[#D4AF37] transition-colors">Sobre Nós</Link>
                <Link href="#" className="block text-white/70 hover:text-[#D4AF37] transition-colors">Produtos</Link>
                <Link href="#" className="block text-white/70 hover:text-[#D4AF37] transition-colors">Blog</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <div className="space-y-2">
                <Link href="#" className="block text-white/70 hover:text-[#D4AF37] transition-colors">FAQ</Link>
                <Link href="#" className="block text-white/70 hover:text-[#D4AF37] transition-colors">Contato</Link>
                <Link href="#" className="block text-white/70 hover:text-[#D4AF37] transition-colors">Política de Privacidade</Link>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <div className="space-y-2 text-white/70">
                <p>contato@aureabeautylab.com</p>
                <p>(11) 9999-9999</p>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-white/70">
            <p>&copy; 2024 Aurea Beauty Lab. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Cart Sidebar */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setCartOpen(false)}
          ></div>
          <div className="relative w-full max-w-md bg-white h-full overflow-y-auto animate-slide-in-right">
            <div className="sticky top-0 bg-white border-b border-[#E8E6E1] p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-[#2C2C2C]">Carrinho</h2>
              <button 
                onClick={() => setCartOpen(false)}
                className="p-2 hover:bg-[#F5F5F0] rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-16 h-16 mx-auto text-[#E8E6E1] mb-4" />
                  <p className="text-[#6A6A6A]">Seu carrinho está vazio</p>
                </div>
              ) : (
                <>
                  {cartItems.map((item, index) => (
                    <div key={index} className="flex gap-4 p-4 bg-[#FAFAF8] rounded-xl">
                      <img 
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-[#2C2C2C]">{item.name}</h3>
                        <p className="text-[#D4AF37] font-bold">R$ {item.price.toFixed(2)}</p>
                      </div>
                      <button 
                        onClick={() => removeFromCart(index)}
                        className="p-2 hover:bg-white rounded-full transition-colors h-fit"
                      >
                        <X className="w-5 h-5 text-[#6A6A6A]" />
                      </button>
                    </div>
                  ))}

                  <div className="border-t border-[#E8E6E1] pt-4 space-y-4">
                    <div className="flex justify-between text-lg">
                      <span className="text-[#6A6A6A]">Subtotal:</span>
                      <span className="font-bold text-[#2C2C2C]">R$ {totalCart.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-lg">
                      <span className="text-[#6A6A6A]">Frete:</span>
                      <span className="font-bold text-[#D4AF37]">Grátis</span>
                    </div>
                    <div className="flex justify-between text-2xl border-t border-[#E8E6E1] pt-4">
                      <span className="font-bold text-[#2C2C2C]">Total:</span>
                      <span className="font-bold text-[#D4AF37]">R$ {totalCart.toFixed(2)}</span>
                    </div>
                    <button className="w-full px-6 py-4 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white rounded-full font-semibold hover:shadow-xl transition-all duration-300">
                      Finalizar Compra
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Chatbot */}
      <button 
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white rounded-full shadow-2xl hover:scale-110 transition-all duration-300 flex items-center justify-center z-50"
      >
        {chatOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </button>

      {chatOpen && (
        <div className="fixed bottom-24 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl z-50 overflow-hidden animate-fade-in-up">
          <div className="bg-gradient-to-r from-[#D4AF37] to-[#C5A028] p-4 text-white">
            <h3 className="font-bold text-lg">Assistente Virtual</h3>
            <p className="text-sm text-white/90">Como posso ajudar?</p>
          </div>
          <div className="p-4 h-80 overflow-y-auto space-y-4">
            <div className="bg-[#F5F5F0] p-3 rounded-xl rounded-tl-none">
              <p className="text-sm text-[#2C2C2C]">Olá! Bem-vindo à Aurea Beauty Lab. Posso ajudar você a encontrar o produto perfeito para sua pele!</p>
            </div>
            <div className="flex flex-col gap-2">
              <button className="text-left p-3 bg-white border border-[#E8E6E1] rounded-xl hover:border-[#D4AF37] transition-colors text-sm">
                🌟 Qual produto é ideal para pele seca?
              </button>
              <button className="text-left p-3 bg-white border border-[#E8E6E1] rounded-xl hover:border-[#D4AF37] transition-colors text-sm">
                💧 Como usar o sérum de vitamina C?
              </button>
              <button className="text-left p-3 bg-white border border-[#E8E6E1] rounded-xl hover:border-[#D4AF37] transition-colors text-sm">
                🚚 Qual o prazo de entrega?
              </button>
            </div>
          </div>
          <div className="p-4 border-t border-[#E8E6E1]">
            <div className="flex gap-2">
              <input 
                type="text"
                placeholder="Digite sua mensagem..."
                className="flex-1 px-4 py-2 border border-[#E8E6E1] rounded-full focus:outline-none focus:border-[#D4AF37] text-sm"
              />
              <button className="px-4 py-2 bg-gradient-to-r from-[#D4AF37] to-[#C5A028] text-white rounded-full hover:shadow-lg transition-all">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
