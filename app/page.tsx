import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Search, ShoppingCart, ChevronRight, ArrowRight } from "lucide-react";

export default function Home() {
  const categories = [
    { id: "pokemon", name: "การ์ดโปเกมอน", theme: "bg-[#FFB800]", text: "text-white", cards: ["EX", "V", "VMax", "GX", "Shiny"], img: "/images/pokemon-hero.png" },
    { id: "onepiece", name: "การ์ด One Piece", theme: "bg-[#E6F3FF]", text: "text-blue-900", cards: ["OP-12", "OP-11", "EB-02", "OP-10", "OP-09"], img: "/images/op-hero.png" },
    { id: "yugi", name: "การ์ดยูกิ", theme: "bg-[#F3E8FF]", text: "text-purple-900", cards: ["Bandai", "Quarter Century", "Limited Pack"], img: "/images/yugi-hero.png" },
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
            <Badge className="absolute -top-1 -right-1 h-4 w-4 p-0 flex items-center justify-center bg-red-600 text-[10px]">0</Badge>
          </Button>
          <Button className="bg-[#0066CC] hover:bg-blue-700 rounded-full px-8 font-bold">สมัครสมาชิก</Button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <section className="bg-[#EBF5FF] py-20 px-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center relative z-10">
          <div className="space-y-6">
            <h1 className="text-6xl font-black text-blue-900 leading-none tracking-tighter">ซื้อการ์ดสะสม<br/>จากญี่ปุ่น</h1>
            <p className="text-blue-800/70 text-lg max-w-sm">ZenMarket พร้อมช่วยคุณค้นหาการ์ดใบโปรดได้ง่ายๆ ส่งตรงจากญี่ปุ่น! เริ่มสะสมการ์ดในฝันได้เลยวันนี้</p>
            <Button size="lg" className="bg-[#0066CC] hover:bg-blue-700 rounded-full h-14 px-10 text-lg shadow-xl shadow-blue-200">สมัครฟรี</Button>
          </div>
          
          {/* จุดที่ 1: รูปภาพในหน้าแรก (Hero) */}
          <div className="flex justify-end gap-4 rotate-3 relative h-[400px]">
             <div className="relative w-48 h-64 shadow-2xl z-10 -rotate-12 translate-y-10">
                <Image 
                  src="/ex.jpg" // แก้ชื่อไฟล์รูปภาพของคุณตรงนี้
                  alt="Japan TCG Card"
                  fill
                  className="object-cover rounded-2xl border-4 border-white"
                />
             </div>
             <div className="relative w-48 h-64 shadow-2xl rotate-6">
                <Image 
                  src="/images/hero-card-2.png" // แก้ชื่อไฟล์รูปภาพของคุณตรงนี้
                  alt="Japan TCG Card"
                  fill
                  className="object-cover rounded-2xl border-4 border-white"
                />
             </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
            <svg className="relative block w-full h-[60px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#FFFFFF"></path>
            </svg>
        </div>
      </section>

      {/* --- DYNAMIC SECTIONS --- */}
      {categories.map((cat, idx) => (
        <section key={cat.id} className={`${cat.theme} py-24 relative overflow-hidden`}>
          <div className="absolute top-0 left-0 w-full rotate-180 overflow-hidden leading-[0]">
            <svg className="relative block w-full h-[60px]" viewBox="0 0 1200 120" preserveAspectRatio="none">
                <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" fill="#FFFFFF"></path>
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row items-center gap-12 relative z-10">
            <div className={`md:w-1/3 space-y-4 ${cat.text}`}>
              <h2 className="text-4xl font-black italic tracking-tighter uppercase">{cat.name}</h2>
              <p className="opacity-80">พบกับการ์ด {cat.name} ที่เราคัดสรรมาไว้ให้คุณโดยเฉพาะ!</p>
              <Button variant="outline" className="rounded-full bg-white/20 border-white hover:bg-white/40 text-current">
                ดูทั้งหมด <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="md:w-2/3 flex gap-4 overflow-x-auto pb-6 no-scrollbar">
              {cat.cards.map((cardName, i) => (
                <Card key={i} className="min-w-[160px] border-none shadow-xl rounded-2xl overflow-hidden group hover:-translate-y-2 transition-transform">
                  <CardContent className="p-0">
                    
                    {/* จุดที่ 2: รูปภาพการ์ดแต่ละใบในรายการ */}
                    <div className="relative aspect-[3/4] bg-zinc-200">
                      <Image 
                        src={`/images/cards/${cat.id}-${i}.png`} // ตั้งชื่อไฟล์ให้ตรง เช่น pokemon-0.png, pokemon-1.png
                        alt={cardName}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    
                    <div className="p-3 text-center bg-white font-bold text-sm">{cardName}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
          {/* รูปพื้นหลังจางๆ ด้านขวา (ถ้ามี) */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10 pointer-events-none">
             <Image src={cat.img} alt="bg" width={400} height={400} />
          </div>
        </section>
      ))}

      {/* --- FOOTER --- */}
      <footer className="bg-zinc-900 text-white py-10 px-10 text-center">
        <div className="text-2xl font-black italic mb-4">TCG NIPPON</div>
        <p className="text-zinc-500 text-sm italic uppercase tracking-widest">Your Professional Proxy Service from Japan</p>
      </footer>
    </div>
  );
}