"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "./ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ShoppingCart, Plus, Minus, Trash2, Package, Filter } from "lucide-react";
import { useCart, Product } from "./CartContext";
import { toast } from "sonner";
import { motion } from "framer-motion";

const WHATSAPP_NUMBER = "+250781141080";

export function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { cart, addToCart, removeFromCart, updateQuantity, getCartTotal } = useCart();

  useEffect(() => {
    // Fetch products from API
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setLoading(false);
      });
  }, []);

  const categories = ["all", ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success("Added to cart!", {
      description: `${product.name} has been added to your cart.`
    });
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    // Create WhatsApp message with cart items
    const cartItems = cart.map(item => 
      `${item.name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}`
    ).join("\n");
    
    const total = getCartTotal().toFixed(2);
    const message = `Hello! I would like to purchase the following items:\n\n${cartItems}\n\nTotal: $${total}\n\nPlease confirm availability and payment details.`;
    
    // Encode message for URL
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, "")}?text=${encodedMessage}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, "_blank");
    
    toast.success("Opening WhatsApp...", {
      description: "You will be redirected to WhatsApp to complete your order."
    });
  };

  if (loading) {
    return (
      <section id="shop" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="text-center">
            <p className="text-gray-600">Loading products...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="shop" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-[1200px] mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-block px-4 py-2 bg-[#e31e24]/10 rounded-full mb-4">
            <span className="text-[#e31e24]">Our Products</span>
          </div>
          <h2 className="text-3xl md:text-4xl text-[#003d7a] mb-4">Shop IT Equipment</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse our selection of premium networking equipment, security cameras, and IT accessories.
          </p>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between"
        >
          <div className="flex items-center gap-4 w-full md:w-auto">
            <Filter className="h-5 w-5 text-[#003d7a]" />
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-[200px] border-gray-300">
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => (
                  <SelectItem key={category} value={category}>
                    {category === "all" ? "All Categories" : category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-4 w-full md:w-auto">
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full md:w-[300px] border-gray-300"
            />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="relative border-[#003d7a] text-[#003d7a]">
                  <ShoppingCart className="h-5 w-5" />
                  {cart.length > 0 && (
                    <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 bg-[#e31e24]">
                      {cart.reduce((sum, item) => sum + item.quantity, 0)}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md px-6">
                <SheetHeader className="px-0">
                  <SheetTitle className="text-[#003d7a]">Shopping Cart</SheetTitle>
                  <SheetDescription className="px-0">
                    {cart.length === 0 ? "Your cart is empty" : `${cart.length} item(s) in cart`}
                  </SheetDescription>
                </SheetHeader>
                <div className="mt-8 space-y-4 px-0">
                  {cart.map((item) => (
                    <Card key={item.id} className="border-gray-200">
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
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="border-gray-200 hover:border-[#003d7a] transition-all hover:shadow-xl group h-full flex flex-col gap-0">
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden rounded-t-lg">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <Badge className="absolute top-3 right-3 bg-[#003d7a] hover:bg-[#003d7a]">
                      {product.category}
                    </Badge>
                    {product.stock < 10 && (
                      <Badge className="absolute top-3 left-3 bg-[#e31e24] hover:bg-[#e31e24]">
                        Low Stock
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="p-4 flex-1 flex flex-col">
                  <CardTitle className="text-[#003d7a] mb-2">{product.name}</CardTitle>
                  <CardDescription className="text-sm text-gray-600 mb-4 flex-1">
                    {product.description}
                  </CardDescription>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <Package className="h-4 w-4" />
                    <span>{product.stock} in stock</span>
                  </div>
                  <div className="text-2xl text-[#003d7a] mb-3">${product.price.toFixed(2)}</div>
                </CardContent>
                <CardFooter className="p-4 pt-0">
                  <Button
                    onClick={() => handleAddToCart(product)}
                    className="w-full bg-[#e31e24] hover:bg-[#c41a20] text-white"
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl text-gray-600 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your filters or search query.</p>
          </div>
        )}
      </div>
    </section>
  );
}

