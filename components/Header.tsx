"use client";

import { useState, useEffect } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { useCart } from "./CartContext";
import Image from "next/image";
import Link from "next/link";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Card, CardContent } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Plus, Minus, Trash2 } from "lucide-react";
import { toast } from "sonner";

const WHATSAPP_NUMBER = "+250781141080";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [cartOpen, setCartOpen] = useState(false);
  const { cart, getCartItemsCount, removeFromCart, updateQuantity, getCartTotal } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["services", "shop", "about", "contact"];
      const scrollPosition = window.scrollY + 100;

      // Check if we're at the top (home section)
      if (window.scrollY < 200) {
        setActiveSection("home");
        return;
      }

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
      setActiveSection(id);
    }
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    const cartItems = cart.map(item => 
      `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
    ).join("\n");
    
    const total = getCartTotal().toFixed(2);
    const message = `Hello! I would like to purchase the following items:\n\n${cartItems}\n\nTotal: $${total}\n\nPlease confirm availability and payment details.`;
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, "")}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, "_blank");
    
    toast.success("Opening WhatsApp...", {
      description: "You will be redirected to WhatsApp to complete your order."
    });
  };

  const navItems = [
    { id: "services", label: "Services" },
    { id: "shop", label: "Shop" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-gray-200 shadow-sm">
      <div className="max-w-[1200px] mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image 
              src="/assets/logo.png" 
              alt="Lamar IT Solutions" 
              width={56} 
              height={56}
              className="h-12 md:h-14 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 flex-1 justify-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`transition-colors ${
                  activeSection === item.id
                    ? "text-[#e31e24]"
                    : "text-gray-700 hover:text-[#003d7a]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Sheet open={cartOpen} onOpenChange={setCartOpen}>
              <SheetTrigger asChild>
                <button className="relative text-gray-700 hover:text-[#003d7a] transition-colors">
                  <ShoppingCart className="h-6 w-6" />
                  {getCartItemsCount() > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-[#e31e24] hover:bg-[#e31e24]">
                      {getCartItemsCount()}
                    </Badge>
                  )}
                </button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md px-6">
                <SheetHeader className="px-0">
                  <SheetTitle className="text-[#003d7a]">Shopping Cart</SheetTitle>
                  <SheetDescription className="px-0">
                    {cart.length === 0 ? "Your cart is empty" : `${cart.length} item(s) in cart`}
                  </SheetDescription>
                </SheetHeader>
                <div className="mt-8 space-y-4 px-0">
                  {cart.map((item, index) => (
                    <Card 
                      key={item.id} 
                      className="border-gray-200 slide-in-from-right-stagger"
                      style={{
                        animationDelay: `${index * 50}ms`,
                        animationDuration: '0.3s',
                        animationFillMode: 'both'
                      }}
                    >
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-20 h-20 object-cover rounded"
                          />
                          <div className="flex-1">
                            <h4 className="text-sm text-[#003d7a] mb-1">{item.name}</h4>
                            <p className="text-sm text-gray-600 mb-2">${item.price.toFixed(2)}</p>
                            <div className="flex items-center gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="h-7 w-7 p-0"
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                              <span className="text-sm w-8 text-center">{item.quantity}</span>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="h-7 w-7 p-0"
                              >
                                <Plus className="h-3 w-3" />
                              </Button>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => removeFromCart(item.id)}
                                className="h-7 w-7 p-0 ml-auto text-[#e31e24]"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {cart.length > 0 && (
                    <div className="pt-4 border-t space-y-4 px-0">
                      <div className="flex justify-between items-center">
                        <span className="text-[#003d7a]">Total:</span>
                        <span className="text-[#003d7a]">${getCartTotal().toFixed(2)}</span>
                      </div>
                      <Button 
                        onClick={handleCheckout}
                        className="w-full bg-[#e31e24] hover:bg-[#c41a20] text-white"
                      >
                        Checkout via WhatsApp
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-[#e31e24] hover:bg-[#c41a20] text-white"
            >
              Get Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`transition-colors text-left ${
                  activeSection === item.id
                    ? "text-[#e31e24] font-semibold"
                    : "text-gray-700 hover:text-[#003d7a]"
                } ${item.id === "shop" ? "flex items-center gap-2" : ""}`}
              >
                {item.label}
                {item.id === "shop" && getCartItemsCount() > 0 && (
                  <Badge className="bg-[#e31e24] hover:bg-[#e31e24]">
                    {getCartItemsCount()}
                  </Badge>
                )}
              </button>
            ))}
            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-[#e31e24] hover:bg-[#c41a20] text-white w-full"
            >
              Get Quote
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}

