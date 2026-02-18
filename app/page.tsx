import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, ShoppingCart, ArrowRight } from "lucide-react";

export default function Home() {
  const categories = [
    { 
      id: "pokemon", 
      name: "การ์ดโปเกมอน", 
      theme: "bg-[#FFB800]", 
      text: "text-white", 
      heroImg: "/ex.jpg", 
      cards: [
        { name: "EX", img: "/ex.jpg" },       // Charizard (OK)
        { name: "V", img: "/v.jpg" },         // Victini (OK)
        { name: "VMax", img: "/vmax.jpg" },   // Mew (OK)
        { name: "GX", img: "/gx.png" },       // Blastoise (แก้จาก .jpg เป็น .png ตามไฟล์จริง)
        { name: "Shiny", img: "/shiny1.jpg" } // Alakazam (OK)
      ] 
    },
    { 
      id: "onepiece", 
      name: "การ์ด One Piece", 
      theme: "bg-[#E6F3FF]", 
      text: "text-blue-900", 
      heroImg: "/vmax.jpg", 
      cards: [
        { name: "OP-12", img: "/ex.jpg" }, 
        { name: "OP-11", img: "/v.jpg" },
        { name: "EB-02", img: "/vmax.jpg" },
        { name: "OP-10", img: "/gx.png" },    // แก้เป็น .png
        { name: "OP-09", img: "/shiny1.jpg" }
      ] 
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* --- NAV BAR --- */}
      <nav className="p-4 px-8 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-sm z-50 border-b">
        <div className="flex items-center gap-10">
          <div className="text-2xl font-black italic tracking-tighter">
            <span className="text-[#0066CC]">TCG</span><span className="text-red-600">NIPPON</span>
          </div>
          <div className="relative hidden lg:block w-[400px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <Input className="pl-12 rounded-full bg-zinc-100 border-none" placeholder="ค้นหาการ์ดสะสมจากญี่ปุ่น..." />
          </div>
        </div>
        <div className="flex gap-4">
          <Button variant="ghost" size="icon" className="relative">
            <ShoppingCart className="w-5 h-5" />
            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center bg-red-600 text-[10px] text-white border-none rounded-full">0</Badge>
          </Button>
          <Button className="bg-[#0066CC] hover:bg-blue-700 rounded-full px-8 font-bold text-white transition-colors">สมัครสมาชิก</Button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="bg-[#EBF5FF] py-20 px-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center relative z-10">
          <div className="space-y-6">
            <h1 className="text-6xl font-black text-blue-900 leading-none tracking-tighter uppercase">ซื้อการ์ดสะสม<br/>จากญี่ปุ่น</h1>
            <p className="text-blue-800/70 text-lg max-w-sm">ZenMarket พร้อมช่วยคุณค้นหาการ์ดใบโปรดได้ง่ายๆ ส่งตรงจากญี่ปุ่น! เริ่มสะสมการ์ดในฝันได้เลยวันนี้</p>
            <Button size="lg" className="bg-[#0066CC] hover:bg-blue-700 rounded-full h-14 px-10 text-lg shadow-xl shadow-blue-200 text-white transition-all hover:scale-105 active:scale-95">สมัครฟรี</Button>
          </div>
          
          <div className="flex justify-end gap-4 rotate-3 relative h-[400px]">
             <div className="relative w-48 h-64 shadow-2xl z-10 -rotate-12 translate-y-10 transition-transform hover:scale-110 duration-500">
                <Image src="/ex.jpg" alt="Hero Charizard" fill className="object-cover rounded-2xl border-4 border-white" priority />
             </div>
             <div className="relative w-48 h-64 shadow-2xl rotate-6 transition-transform hover:scale-110 duration-500">
                <Image src="/vmax.jpg" alt="Hero Mew" fill className="object-cover rounded-2xl border-4 border-white" priority />
             </div>
          </div>
        </div>
        
        {/* Wave Decoration */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
            <svg className="relative block w-full h-[60px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#FFFFFF"></path>
            </svg>
        </div>
      </section>

      {/* --- DYNAMIC SECTIONS --- */}
      {categories.map((cat) => (
        <section key={cat.id} className={`${cat.theme} py-24 relative overflow-hidden`}>
          <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row items-center gap-12 relative z-10">
            <div className={`md:w-1/3 space-y-4 ${cat.text}`}>
              <h2 className="text-4xl font-black italic tracking-tighter uppercase">{cat.name}</h2>
              <p className="opacity-90">พบกับการ์ด {cat.name} หายากส่งตรงจากญี่ปุ่นที่เราคัดสรรมาเพื่อคุณ!</p>
              <Button variant="outline" className="rounded-full bg-white/20 border-white hover:bg-white/40 text-current backdrop-blur-sm transition-all">
                ดูทั้งหมด <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="md:w-2/3 flex gap-6 overflow-x-auto pb-8 no-scrollbar pt-4">
              {cat.cards.map((card, i) => (
                <Card key={i} className="min-w-[180px] border-none shadow-2xl rounded-2xl overflow-hidden group hover:-translate-y-3 transition-all duration-300 bg-white">
                  <CardContent className="p-0">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <Image 
                        src={card.img} 
                        alt={card.name} 
                        fill 
                        className="object-cover transition-transform duration-500 group-hover:scale-110" 
                        sizes="180px"
                      />
                    </div>
                    <div className="p-4 text-center font-bold text-zinc-800 text-sm">{card.name}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 opacity-10 pointer-events-none w-[400px] h-[400px]">
             <Image src={cat.heroImg} alt="decor" fill className="object-contain" />
          </div>
        </section>
      ))}

      {/* --- FOOTER --- */}
      <footer className="bg-zinc-900 text-white py-16 px-10 text-center">
        <div className="text-3xl font-black italic mb-4">
          <span className="text-[#0066CC]">TCG</span><span className="text-red-600">NIPPON</span>
        </div>
        <p className="text-zinc-500 text-sm italic uppercase tracking-[0.3em]">Your Professional Proxy Service from Japan</p>
      </footer>
    </div>
  );
}