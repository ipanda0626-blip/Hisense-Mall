/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  User, 
  ChevronRight, 
  Home, 
  LayoutGrid, 
  ShoppingCart, 
  User as UserIcon,
  ArrowUp,
  Share2,
  ChevronLeft,
  MessageSquare,
  MoreHorizontal,
  ShieldCheck,
  RefreshCw,
  Truck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Product {
  id: string;
  name: string;
  desc: string;
  price: number;
  image: string;
  tag?: string;
}

interface Category {
  id: string;
  name: string;
  icon: string;
}

// --- Mock Data ---
const SIDEBAR_CATEGORIES = [
  '套购推荐', '新品推荐', '璀璨专区', '海信电视', 'Vidaa电视', '东芝电视', '激光电视', 
  '场景显示', '海信空调', '科龙空调', '海信冰箱', '容声冰箱', '洗衣机', '冷柜', '热水器', '厨电专区'
];

const CATEGORY_PRODUCTS = [
  { id: 'cp1', name: '超画质AI电视', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200' },
  { id: 'cp2', name: '超画质AI电视', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200' },
  { id: 'cp3', name: '超画质AI电视', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200' },
  { id: 'cp4', name: '超画质AI电视', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200' },
  { id: 'cp5', name: '超画质AI电视', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200' },
  { id: 'cp6', name: '超画质AI电视', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200' },
];

const CART_ITEMS = [
  {
    store: '青岛市市南区海信广场会员精品专专青岛市南...',
    items: [
      { id: 'c1', name: '75英寸/120Hz疾速刷新/U画质引擎/2+32GB/AI远场语2+32GB...', price: 2099, originalPrice: 6999.18, count: 2, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200' },
      { id: 'c2', name: '75英寸/120Hz疾速刷新/U画质引擎/2+32GB', price: 1080.29, originalPrice: 6999.18, count: 5, priceDrop: 299, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200' },
      { id: 'c3', name: '75英寸/120Hz疾速刷新/U画质引擎/2+32GB/AI远场语', price: 6999.99, originalPrice: 6999.18, count: 999, priceDrop: 30, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200' },
      { id: 'c4', name: '75英寸/120Hz疾速刷新/U画质引擎/2+32GB/AI远场语', price: 1999.99, status: '无货，请更换地址或设置到货提醒', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200' },
    ]
  },
  {
    store: '青岛市市南区海信广场',
    items: [
      { id: 'c5', name: '75英寸/120Hz疾速刷新/U画质引擎/2+32GB/AI远场语2+32GB...', price: 2099, originalPrice: 6999.18, count: 2, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200' },
    ]
  }
];

const INVALID_ITEMS = [
  { id: 'i1', name: '75英寸/120Hz疾速刷新/U画质引擎/2+32GB/AI远场语2+32GB...', price: 2099, status: '已下架', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200' },
  { id: 'i2', name: '75英寸/120Hz疾速刷新/U画质引擎/2+32GB/AI远场语2GB...', price: 1999.99, originalPrice: 6999.18, status: '已售罄', image: 'https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&q=80&w=200' },
  { id: 'i3', name: '75英寸/120Hz疾速刷新/U画质引擎/2+32GB/AI远场语2+32GB...', price: 6999.99, status: '已失效', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=200' },
];
const CATEGORIES: Category[] = [
  { id: '1', name: '电视', icon: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&q=80&w=300' },
  { id: '2', name: '空调', icon: 'https://images.unsplash.com/photo-1628913501419-b3e5830ef582?auto=format&fit=crop&q=80&w=300' },
  { id: '3', name: '冰箱', icon: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=300' },
  { id: '4', name: '洗衣机', icon: 'https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&q=80&w=300' },
  { id: '5', name: '干衣机', icon: 'https://images.unsplash.com/photo-1545173168-9f1947eebb7f?auto=format&fit=crop&q=80&w=300' },
  { id: '6', name: '冷柜', icon: 'https://images.unsplash.com/photo-1571175432230-01c24844c022?auto=format&fit=crop&q=80&w=300' },
  { id: '7', name: '小家电', icon: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?auto=format&fit=crop&q=80&w=300' },
  { id: '8', name: '厨卫', icon: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=300' },
  { id: '9', name: '家庭影院', icon: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&q=80&w=300' },
  { id: '10', name: '配件', icon: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&q=80&w=300' },
];

const TV_PRODUCTS: Product[] = [
  { id: 'tv1', name: '75E8S-PRO', desc: 'Mini LED | AI画质', price: 4399, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=400' },
  { id: 'tv2', name: '75E8S-PRO', desc: 'Mini LED | AI画质', price: 4399, image: 'https://images.unsplash.com/photo-1552975084-6e027cd345c2?auto=format&fit=crop&q=80&w=400' },
  { id: 'tv3', name: '75E8S-PRO', desc: 'Mini LED | AI画质', price: 4399, image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&q=80&w=400' },
];

const AC_PRODUCTS: Product[] = [
  { id: 'ac1', name: 'X8-MAX', desc: '变频技术 | 快速制冷', price: 4399, image: 'https://images.unsplash.com/photo-1628913501419-b3e5830ef582?auto=format&fit=crop&q=80&w=400' },
  { id: 'ac2', name: 'X8-MAX', desc: '变频技术 | 快速制冷', price: 4399, image: 'https://images.unsplash.com/photo-1628913501419-b3e5830ef582?auto=format&fit=crop&q=80&w=400' },
  { id: 'ac3', name: 'X8-MAX', desc: '变频技术 | 快速制冷', price: 4399, image: 'https://images.unsplash.com/photo-1628913501419-b3e5830ef582?auto=format&fit=crop&q=80&w=400' },
];

// --- Components ---

const ReminderPopup = ({ onClose }: { onClose: () => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 pointer-events-none"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 20 }}
        className="bg-white rounded-[32px] overflow-hidden w-full max-w-[280px] relative shadow-[0_20px_50px_rgba(0,0,0,0.15)] pointer-events-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Section */}
        <div className="bg-gradient-to-b from-[#FFF9E5] to-[#FFF1C2] p-6 pb-3 relative">
          {/* Decorative Background Circles */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
            <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full border-[12px] border-white" />
            <div className="absolute top-8 left-16 w-16 h-16 rounded-full border-[8px] border-white" />
          </div>

          <div className="relative z-10">
            <h3 className="text-[#FF4D26] text-[24px] font-bold leading-tight">线索跟进提醒</h3>
          </div>

          {/* Bell Icon - Recreated with CSS for 3D effect */}
          <div className="absolute -top-2 -right-1 w-28 h-28 drop-shadow-lg pointer-events-none">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Star */}
              <div className="absolute top-8 left-4 w-8 h-8 bg-[#FFD5A1] rounded-lg rotate-[15deg] opacity-80">
                <div className="w-full h-full bg-gradient-to-br from-white/40 to-transparent rounded-lg" />
              </div>
              {/* Bell Body */}
              <div className="relative w-18 h-22 bg-gradient-to-b from-[#FFD5A1] via-[#FF9F5A] to-[#FF7E3D] rounded-t-[40px] rounded-b-[8px] transform rotate-[15deg] shadow-md">
                {/* Bell Shine */}
                <div className="absolute top-3 left-4 w-4 h-10 bg-white/30 rounded-full blur-[3px]" />
              </div>
              {/* Bell Clapper */}
              <div className="absolute bottom-5 right-6 w-6 h-6 bg-[#E65100] rounded-full shadow-inner transform translate-x-1.5" />
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="px-5 py-6">
          <div className="bg-white rounded-[20px] p-4 shadow-[0_4px_15px_rgba(0,0,0,0.03)] border border-gray-50 mb-6">
            <p className="text-[#333333] text-[15px] leading-[1.5] font-medium">
              您的预约提醒，别忘了今日下午4:00电话沟通客户送货时间～
            </p>
          </div>

          {/* Action Button */}
          <button 
            onClick={onClose}
            className="w-full py-3 bg-gradient-to-r from-[#FFA15C] to-[#FF6B4A] text-white text-[18px] font-bold rounded-full shadow-[0_6px_20px_rgba(255,107,74,0.25)] active:scale-[0.98] transition-all"
          >
            查看详情
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Header = () => (
  <header className="sticky top-0 z-50 bg-gradient-to-b from-cyan-100 via-cyan-50 to-white px-4 py-2 flex flex-col gap-2 shadow-sm">
    <div className="flex items-center justify-between">
      <h1 className="text-lg font-bold text-cyan-900">海信商城</h1>
      <div className="flex gap-4">
        <div className="w-8 h-8 rounded-full bg-white/50 backdrop-blur-sm flex items-center justify-center">
          <span className="text-xs font-bold">...</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-white/50 backdrop-blur-sm flex items-center justify-center">
          <div className="w-4 h-4 rounded-full border-2 border-black flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
          </div>
        </div>
      </div>
    </div>
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-cyan-600 w-4 h-4" />
      <input 
        type="text" 
        placeholder="国家补贴至高享85折" 
        className="w-full bg-white/80 backdrop-blur-sm rounded-full py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-cyan-400 transition-all border border-cyan-100"
      />
    </div>
  </header>
);

const StoreCard = () => (
  <div className="mx-4 mt-4 bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
    <div className="flex gap-2 mb-2">
      <span className="text-[10px] px-1.5 py-0.5 bg-cyan-50 text-cyan-600 rounded flex items-center gap-1">
        <div className="w-1 h-1 rounded-full bg-cyan-500"></div> 官方正品
      </span>
      <span className="text-[10px] px-1.5 py-0.5 bg-cyan-50 text-cyan-600 rounded flex items-center gap-1">
        <div className="w-1 h-1 rounded-full bg-cyan-500"></div> 送货上门
      </span>
      <span className="text-[10px] px-1.5 py-0.5 bg-cyan-50 text-cyan-600 rounded flex items-center gap-1">
        <div className="w-1 h-1 rounded-full bg-cyan-500"></div> 专业安装
      </span>
    </div>
    <h2 className="text-sm font-medium leading-tight mb-3">
      新疆维吾尔自治区伊犁哈萨克自治州新源县那拉提镇海信金牌会员专卖店加最长专卖店名称去省略...
    </h2>
    <div className="flex gap-2">
      <button className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-cyan-50 text-cyan-600 rounded-full text-xs font-medium">
        <MapPin className="w-3 h-3" /> 距您700.5m
      </button>
      <div className="w-px bg-gray-200 my-1"></div>
      <button className="flex-1 flex items-center justify-center gap-1 py-1.5 bg-cyan-50 text-cyan-600 rounded-full text-xs font-medium">
        <User className="w-3 h-3" /> 体验顾问
      </button>
    </div>
  </div>
);

const Banner = ({ onProductClick }: { onProductClick: (p: any) => void }) => {
  const [current, setCurrent] = useState(0);
  const images = [
    'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1552975084-6e027cd345c2?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=800',
  ];

  useEffect(() => {
    const timer = setInterval(() => setCurrent(prev => (prev + 1) % images.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div 
      className="mx-4 mt-4 relative rounded-3xl overflow-hidden aspect-[16/9] shadow-md cursor-pointer"
      onClick={() => onProductClick({ name: '海信家庭影院', desc: '移动长续航 | 护眼类纸屏', image: images[current], price: 8999 })}
    >
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={images[current]}
          alt="Banner"
          className="w-full h-full object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          referrerPolicy="no-referrer"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-6 flex flex-col justify-end">
        <h3 className="text-white text-2xl font-bold mb-1">海信家庭影院</h3>
        <p className="text-white/80 text-xs mb-4">移动长续航 | 护眼类纸屏 | 8核强力芯片</p>
        <button className="w-fit bg-white/20 backdrop-blur-md text-white text-[10px] px-3 py-1.5 rounded-full flex items-center gap-1 border border-white/30">
          赠指尖控鼠遥控器 | 立即抢购 <ChevronRight className="w-3 h-3" />
        </button>
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
        {images.map((_, i) => (
          <div 
            key={i} 
            className={`h-1 rounded-full transition-all duration-300 ${i === current ? 'w-4 bg-white' : 'w-1.5 bg-white/50'}`}
          />
        ))}
      </div>
    </div>
  );
};

const CategoryGrid = () => (
  <div className="grid grid-cols-5 gap-y-6 px-4 py-6">
    {CATEGORIES.map(cat => (
      <div key={cat.id} className="flex flex-col items-center gap-2">
        <div className="w-14 h-14 rounded-xl overflow-hidden shadow-sm border border-gray-100">
          <img 
            src={cat.icon} 
            alt={cat.name} 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer" 
          />
        </div>
        <span className="text-[11px] text-gray-700 font-medium">{cat.name}</span>
      </div>
    ))}
  </div>
);

const SectionHeader = ({ title, showMore = false }: { title: string; showMore?: boolean }) => (
  <div className="px-4 py-4 flex items-center justify-between">
    <h3 className="text-lg font-bold text-gray-900">{title}</h3>
    {showMore && <ChevronRight className="w-5 h-5 text-gray-400" />}
  </div>
);

const STAR_PRODUCTS_DATA = [
  { id: 's1', title: 'RGB-Mini LED', subtitle: '开创者', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=800' },
  { id: 's2', title: '激光电视', subtitle: '影院级体验', image: 'https://images.unsplash.com/photo-1552975084-6e027cd345c2?auto=format&fit=crop&q=80&w=800' },
  { id: 's3', title: '智能冰箱', subtitle: '新鲜生活', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800' },
  { id: 's4', title: '滚筒洗衣机', subtitle: '强力去污', image: 'https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&q=80&w=800' },
  { id: 's5', title: '智能空调', subtitle: '极速制冷', image: 'https://images.unsplash.com/photo-1631545866282-2f363fe5e93c?auto=format&fit=crop&q=80&w=800' },
];

const StarProducts = ({ onProductClick }: { onProductClick: (p: any) => void }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex(prev => (prev + 1) % STAR_PRODUCTS_DATA.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative overflow-hidden py-4">
      <div className="flex items-center">
        <motion.div 
          className="flex gap-4 px-[15vw]"
          animate={{ x: `calc(-${index * 70}vw - ${index * 16}px)` }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          {STAR_PRODUCTS_DATA.map((p, i) => {
            const isActive = i === index;
            return (
              <motion.div
                key={p.id}
                className="relative flex-shrink-0 w-[70vw] aspect-square rounded-3xl overflow-hidden shadow-xl cursor-pointer"
                animate={{ 
                  scale: isActive ? 1 : 0.9,
                  opacity: isActive ? 1 : 0.8
                }}
                onClick={() => {
                  if (isActive) onProductClick(p);
                  else setIndex(i);
                }}
              >
                <img src={p.image} alt={p.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent p-6 flex flex-col justify-end">
                  <h4 className="text-white text-xl font-bold mb-1">{p.title}</h4>
                  <p className="text-white/80 text-sm">{p.subtitle}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
      <div className="flex justify-center gap-2 mt-6">
        {STAR_PRODUCTS_DATA.map((_, i) => (
          <div 
            key={i} 
            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === index ? 'bg-cyan-500 w-4' : 'bg-gray-300'}`}
          />
        ))}
      </div>
    </div>
  );
};

const BrandActivity = () => (
  <div className="mx-4 mb-6 rounded-3xl overflow-hidden relative aspect-[16/9]">
    <img 
      src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800" 
      alt="Activity" 
      className="w-full h-full object-cover"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-black/30 p-6 flex flex-col justify-end">
      <h4 className="text-white text-lg font-bold">海信激光电视品牌活动日</h4>
      <p className="text-white/80 text-xs">---618活动大促</p>
    </div>
  </div>
);

const ProductSection = ({ title, featured, products, onProductClick }: { title: string; featured: any; products: Product[]; onProductClick: (p: any) => void }) => (
  <div className="mb-8">
    <SectionHeader title={title} showMore />
    <div 
      className="mx-4 mb-4 rounded-3xl overflow-hidden relative aspect-[16/9] shadow-md cursor-pointer"
      onClick={() => onProductClick(featured)}
    >
      <img src={featured.image} alt={featured.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      <div className="absolute top-4 right-4 bg-cyan-500 text-white text-[10px] px-2 py-0.5 rounded">
        {featured.badge}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent p-6 flex flex-col justify-end">
        <h4 className="text-white text-lg font-bold">{featured.name}</h4>
        <p className="text-white/80 text-xs mb-4">{featured.desc}</p>
        <button className="w-fit bg-white/20 backdrop-blur-md text-white text-[10px] px-3 py-1.5 rounded-full flex items-center gap-1 border border-white/30">
          {featured.btnText} <ChevronRight className="w-3 h-3" />
        </button>
      </div>
    </div>
    <div className="flex overflow-x-auto gap-3 px-4 no-scrollbar">
      {products.map(p => (
        <div 
          key={p.id} 
          className="flex-shrink-0 w-36 bg-white rounded-2xl p-2 shadow-sm border border-gray-50 cursor-pointer"
          onClick={() => onProductClick(p)}
        >
          <img src={p.image} alt={p.name} className="w-full aspect-square object-cover rounded-xl mb-2" referrerPolicy="no-referrer" />
          <h5 className="text-xs font-bold text-gray-900 truncate">{p.name}</h5>
          <p className="text-[10px] text-gray-500 mb-2">{p.desc}</p>
          <p className="text-sm font-bold text-red-500">¥{p.price}</p>
        </div>
      ))}
      <div className="flex-shrink-0 w-36 flex flex-col items-center justify-center gap-2">
        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
          <ChevronRight className="w-6 h-6 text-gray-400" />
        </div>
        <span className="text-xs text-gray-500">查看更多</span>
      </div>
    </div>
  </div>
);

const CartPage = () => (
  <div className="flex flex-col min-h-screen bg-gray-50 pb-32">
    <header className="sticky top-0 z-50 bg-gradient-to-b from-cyan-50 to-white px-4 py-3 flex flex-col gap-3 shadow-sm">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold text-gray-800 ml-auto mr-auto">海信商城</h1>
        <div className="flex gap-4 absolute right-4">
          <div className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center border border-gray-100">
            <span className="text-xs font-bold">...</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center border border-gray-100">
            <div className="w-4 h-4 rounded-full border-2 border-black flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-cyan-600 text-xs max-w-[70%]">
          <MapPin className="w-3 h-3 flex-shrink-0" />
          <span className="truncate">山东省青岛市市南区湛山街道江西路海...</span>
          <ChevronRight className="w-3 h-3 flex-shrink-0" />
        </div>
        <button className="text-sm text-gray-600">管理</button>
      </div>
    </header>

    <div className="p-4 flex flex-col gap-4">
      {CART_ITEMS.map((group, idx) => (
        <div key={idx} className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-4 h-4 rounded-full border border-gray-300"></div>
            <div className="flex items-center gap-1">
              <div className="w-4 h-4 rounded bg-gray-100 flex items-center justify-center">
                <Home className="w-3 h-3 text-gray-400" />
              </div>
              <span className="text-xs font-bold text-gray-800 truncate max-w-[200px]">{group.store}</span>
              <ChevronRight className="w-3 h-3 text-gray-400" />
            </div>
          </div>
          <div className="flex flex-col gap-6">
            {group.items.map(item => (
              <div key={item.id} className="flex gap-3">
                <div className="w-5 h-5 rounded-full border border-gray-300 mt-8 flex-shrink-0"></div>
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                  <img src={item.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <h4 className="text-xs text-gray-800 leading-tight line-clamp-2">{item.name}</h4>
                  {item.priceDrop && (
                    <span className="text-[10px] text-red-500 bg-red-50 w-fit px-1 rounded">比加入时降价了{item.priceDrop}元</span>
                  )}
                  {item.status && (
                    <span className="text-[10px] text-orange-500">{item.status}</span>
                  )}
                  <div className="mt-auto flex items-end justify-between">
                    <div className="flex flex-col">
                      <div className="flex items-baseline gap-0.5">
                        <span className="text-[10px] text-red-500 font-bold">¥</span>
                        <span className="text-base text-red-500 font-bold">{Math.floor(item.price)}</span>
                        <span className="text-[10px] text-red-500 font-bold">.{String(item.price % 1).split('.')[1]?.slice(0, 2) || '00'}</span>
                      </div>
                      {item.originalPrice && (
                        <span className="text-[10px] text-gray-400 line-through">¥{item.originalPrice}</span>
                      )}
                    </div>
                    {item.count && (
                      <div className="flex items-center gap-3 bg-gray-50 rounded-full px-2 py-1">
                        <span className="text-gray-400 text-lg leading-none">−</span>
                        <span className="text-xs font-bold w-4 text-center">{item.count}</span>
                        <span className="text-gray-800 text-lg leading-none">+</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="mt-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-bold text-gray-900">失效商品(3)</h3>
          <button className="text-xs text-gray-400 flex items-center gap-1">
            <ShoppingCart className="w-3 h-3" /> 清空
          </button>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-4 h-4 rounded-full bg-gray-100"></div>
            <span className="text-xs font-bold text-gray-400">青岛市市南区海信广场</span>
          </div>
          <div className="flex flex-col gap-6">
            {INVALID_ITEMS.map(item => (
              <div key={item.id} className="flex gap-3 opacity-60">
                <div className="w-5 h-5 rounded-full bg-gray-100 mt-8 flex-shrink-0"></div>
                <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0 relative">
                  <img src={item.image} alt="" className="w-full h-full object-cover grayscale" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-white text-[10px]">{item.status}</span>
                  </div>
                </div>
                <div className="flex-1 flex flex-col gap-1">
                  <h4 className="text-xs text-gray-400 leading-tight line-clamp-2">{item.name}</h4>
                  <div className="mt-auto">
                    <span className="text-sm text-gray-400 font-bold">¥{item.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="fixed bottom-16 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 flex items-center justify-between z-40">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-full border border-gray-300"></div>
        <span className="text-xs text-gray-600">全选</span>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex flex-col items-end">
          <div className="flex items-baseline gap-1">
            <span className="text-xs text-gray-900">合计</span>
            <span className="text-base text-red-500 font-bold">¥0.00</span>
          </div>
          <span className="text-[10px] text-gray-400">已选0件</span>
        </div>
        <button className="bg-red-500 text-white px-8 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-red-200">
          去结算
        </button>
      </div>
    </div>
  </div>
);

const ProductDetailPage = ({ product, onBack }: { product: any; onBack: () => void }) => {
  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-white/80 backdrop-blur-md">
        <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
            <MoreHorizontal className="w-5 h-5" />
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full border-2 border-black flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Image */}
      <div className="relative aspect-square bg-white pt-12">
        <img src={product.image} alt={product.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
        <div className="absolute bottom-4 right-4 bg-black/30 text-white text-[10px] px-2 py-0.5 rounded-full">
          1/6
        </div>
      </div>

      {/* Price & Info */}
      <div className="m-4 bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-baseline gap-1 mb-2">
          <span className="text-red-500 text-sm font-bold">¥</span>
          <span className="text-red-500 text-2xl font-bold">{product.price || '6999'}</span>
          <span className="text-red-500 text-sm font-bold">.18</span>
          <span className="ml-2 text-[10px] bg-red-500 text-white px-1 rounded">到手价</span>
          <span className="ml-2 text-xs text-gray-400 line-through">¥7999.00</span>
          <span className="ml-auto text-xs text-gray-400">已售36台</span>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {['满3000减300', '招商免息', '电视优惠券', '政府补贴'].map(tag => (
            <span key={tag} className="text-[10px] text-red-500 border border-red-200 px-1.5 py-0.5 rounded">{tag}</span>
          ))}
          <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
        </div>

        <h1 className="text-sm font-bold leading-relaxed mb-3">
          <span className="bg-cyan-500 text-white text-[10px] px-1 rounded mr-1">自营</span>
          {product.name} | {product.desc}
        </h1>

        <div className="flex gap-2 mb-4">
          {['墨晶评纯黑无影', 'U+MiniLED无光晕', '莱茵低蓝光护眼'].map(tag => (
            <span key={tag} className="text-[10px] text-gray-500 bg-gray-50 px-1.5 py-0.5 rounded">{tag}</span>
          ))}
        </div>

        <div className="bg-red-50 p-3 rounded-xl flex items-center justify-between">
          <span className="text-[10px] text-red-500 font-medium">咨询客服领取补贴更优惠!预估7-15天左右发货! ...</span>
          <ChevronRight className="w-4 h-4 text-red-400" />
        </div>
      </div>

      {/* Specs Grid */}
      <div className="mx-4 mb-4 bg-white rounded-2xl p-4 grid grid-cols-5 gap-2 shadow-sm">
        {[
          { label: '2000', sub: '吸力' },
          { label: '45分钟', sub: '续航' },
          { label: '1.5K', sub: '重量' },
          { label: '0.6L', sub: '尘杯容量' },
          { label: '1级', sub: '能效' }
        ].map(spec => (
          <div key={spec.sub} className="flex flex-col items-center">
            <span className="text-xs font-bold">{spec.label}</span>
            <span className="text-[10px] text-gray-400">{spec.sub}</span>
          </div>
        ))}
      </div>

      {/* Guarantees */}
      <div className="mx-4 mb-4 bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <span className="text-xs font-bold text-gray-900">官方保障</span>
          <div className="flex gap-2 text-[10px] text-gray-500">
            <span>· 30天保价</span>
            <span>· 7天无理由</span>
            <span>· 全场包邮</span>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-400" />
      </div>

      {/* Address */}
      <div className="mx-4 mb-4 bg-white rounded-2xl p-4 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-gray-900">地址</span>
            <span className="text-xs text-gray-600">山东 青岛 市北区 登州路街道</span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </div>
        <div className="bg-gray-50 p-3 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-gray-400" />
            <span className="text-xs text-gray-600">商城配送，预计<span className="text-orange-500">3月30日</span>送达</span>
          </div>
          <ShieldCheck className="w-4 h-4 text-cyan-500" />
        </div>
      </div>

      {/* Details Image */}
      <div className="mx-4 mb-4 bg-white rounded-2xl overflow-hidden shadow-sm">
        <div className="flex border-b border-gray-100">
          {['图文详情', '规格参数', '安装服务'].map((tab, i) => (
            <div key={tab} className={`flex-1 text-center py-3 text-xs font-medium ${i === 0 ? 'text-cyan-600 border-b-2 border-cyan-500' : 'text-gray-500'}`}>
              {tab}
            </div>
          ))}
        </div>
        <img 
          src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=800" 
          alt="Detail" 
          className="w-full"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-2 flex items-center gap-4 z-50">
        <div className="flex gap-4 text-gray-500">
          <div className="flex flex-col items-center gap-1">
            <Home className="w-5 h-5" />
            <span className="text-[10px]">首页</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <MessageSquare className="w-5 h-5" />
            <span className="text-[10px]">客服</span>
          </div>
          <div className="flex flex-col items-center gap-1 relative">
            <ShoppingCart className="w-5 h-5" />
            <span className="text-[10px]">购物车</span>
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] w-3 h-3 rounded-full flex items-center justify-center">9</span>
          </div>
        </div>
        <div className="flex-1 flex gap-2">
          <button className="flex-1 py-2.5 rounded-full border border-red-500 text-red-500 text-sm font-bold">加入购物车</button>
          <button className="flex-1 py-2.5 rounded-full bg-red-500 text-white text-sm font-bold">立即购买</button>
        </div>
      </div>
    </div>
  );
};

const CategoryPage = ({ onProductClick }: { onProductClick: (p: any) => void }) => {
  const [activeSidebar, setActiveSidebar] = useState('海信电视');

  const getSections = () => {
    if (activeSidebar === '海信电视') return ['海信电视', 'Vidaa电视', '东芝电视', '激光电视'];
    if (activeSidebar === '海信空调') return ['挂机空调', '柜机空调', '中央空调'];
    if (activeSidebar === '海信冰箱') return ['双门冰箱', '多门冰箱', '对开门冰箱'];
    if (activeSidebar === '洗衣机') return ['滚筒洗衣机', '波轮洗衣机', '迷你洗衣机'];
    return [activeSidebar];
  };

  const getProducts = () => {
    if (activeSidebar.includes('电视')) return TV_PRODUCTS;
    if (activeSidebar.includes('空调')) return AC_PRODUCTS;
    if (activeSidebar.includes('冰箱')) return [
      { id: 'ref1', name: '十字对开门', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=200' },
      { id: 'ref2', name: '法式多门', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=200' },
      { id: 'ref3', name: '超薄嵌入式', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=200' },
    ];
    return CATEGORY_PRODUCTS;
  };

  const sections = getSections();
  const products = getProducts();

  return (
    <div className="flex flex-col h-screen bg-white">
      <header className="px-4 py-2 bg-gradient-to-b from-cyan-50 to-white">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-lg font-bold text-gray-800">海信商城</h1>
          <div className="flex gap-4">
            <div className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center border border-gray-100">
              <span className="text-xs font-bold">...</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center border border-gray-100">
              <div className="w-4 h-4 rounded-full border-2 border-black flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-black"></div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input 
            type="text" 
            placeholder="国家补贴至高享85折" 
            className="w-full bg-gray-100 rounded-full py-2 pl-10 pr-4 text-sm outline-none"
          />
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-24 bg-gray-50 overflow-y-auto no-scrollbar">
          {SIDEBAR_CATEGORIES.map(cat => (
            <div 
              key={cat}
              onClick={() => setActiveSidebar(cat)}
              className={`relative py-5 px-2 text-center text-xs transition-all cursor-pointer ${
                activeSidebar === cat 
                  ? 'bg-white text-cyan-600 font-bold' 
                  : 'text-gray-500'
              }`}
            >
              {activeSidebar === cat && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-cyan-500 rounded-r-full" />
              )}
              {cat}
            </div>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 no-scrollbar">
          {sections.map(section => (
            <div key={section} className="mb-8">
              <h3 className="text-sm font-bold text-gray-900 mb-4">{section}</h3>
              <div className="grid grid-cols-3 gap-x-2 gap-y-6">
                {products.map(p => (
                  <div 
                    key={p.id + section} 
                    className="flex flex-col items-center gap-2 cursor-pointer"
                    onClick={() => onProductClick(p)}
                  >
                    <div className="w-full aspect-square bg-gray-50 rounded-lg overflow-hidden">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <span className="text-[10px] text-gray-600 text-center leading-tight">{p.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <div className="fixed right-4 bottom-24">
        <button className="w-10 h-10 rounded-full bg-white shadow-lg flex flex-col items-center justify-center text-gray-400 border border-gray-100">
          <ArrowUp className="w-4 h-4" />
          <span className="text-[8px]">顶部</span>
        </button>
      </div>
    </div>
  );
};

const HomePage = ({ onProductClick }: { onProductClick: (p: any) => void }) => (
  <main className="max-w-md mx-auto">
    <StoreCard />
    <Banner onProductClick={onProductClick} />
    <CategoryGrid />
    
    <SectionHeader title="明星单品" />
    <StarProducts onProductClick={onProductClick} />
    
    <SectionHeader title="品牌活动" />
    <BrandActivity />
    
    <ProductSection 
      title="电视" 
      onProductClick={onProductClick}
      featured={{
        name: 'RGB-Mini LED 开创者',
        desc: 'E8S Pro 三生万色 影游旗舰',
        btnText: '免费送装一体 | 立即抢购',
        badge: '75吋',
        image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&q=80&w=800'
      }}
      products={TV_PRODUCTS}
    />
    
    <ProductSection 
      title="空调" 
      onProductClick={onProductClick}
      featured={{
        name: 'X8S-ULTRA 智能空调',
        desc: 'AI温控 静音舒适 节能省电',
        btnText: '免费安装 | 立即抢购',
        badge: '3匹',
        image: 'https://images.unsplash.com/photo-1628913501419-b3e5830ef582?auto=format&fit=crop&q=80&w=800'
      }}
      products={AC_PRODUCTS}
    />
  </main>
);

const BottomNav = ({ activeTab, setActiveTab }: { activeTab: string; setActiveTab: (t: string) => void }) => (
  <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-gray-100 px-6 py-2 flex justify-between items-center z-50">
    <div 
      onClick={() => setActiveTab('home')}
      className={`flex flex-col items-center gap-1 cursor-pointer ${activeTab === 'home' ? 'text-cyan-500' : 'text-gray-400'}`}
    >
      <Home className="w-6 h-6" />
      <span className="text-[10px] font-medium">首页</span>
    </div>
    <div 
      onClick={() => setActiveTab('category')}
      className={`flex flex-col items-center gap-1 cursor-pointer ${activeTab === 'category' ? 'text-cyan-500' : 'text-gray-400'}`}
    >
      <LayoutGrid className="w-6 h-6" />
      <span className="text-[10px] font-medium">分类</span>
    </div>
    <div 
      onClick={() => setActiveTab('cart')}
      className={`flex flex-col items-center gap-1 cursor-pointer ${activeTab === 'cart' ? 'text-cyan-500' : 'text-gray-400'}`}
    >
      <ShoppingCart className="w-6 h-6" />
      <span className="text-[10px] font-medium">购物车</span>
    </div>
    <div 
      onClick={() => setActiveTab('user')}
      className={`flex flex-col items-center gap-1 cursor-pointer ${activeTab === 'user' ? 'text-cyan-500' : 'text-gray-400'}`}
    >
      <UserIcon className="w-6 h-6" />
      <span className="text-[10px] font-medium">我的</span>
    </div>
  </nav>
);

const FloatingButtons = () => (
  <div className="fixed right-4 bottom-24 flex flex-col gap-3 z-40">
    <button className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-600 border border-gray-100">
      <ArrowUp className="w-5 h-5" />
    </button>
    <button className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center text-gray-600 border border-gray-100">
      <Share2 className="w-5 h-5" />
    </button>
  </div>
);

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Show popup on load
    setShowPopup(true);
    
    // Hide after 6 seconds
    const timer = setTimeout(() => {
      setShowPopup(false);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setActiveTab('detail');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24 font-sans text-gray-900">
      {activeTab === 'home' ? (
        <>
          <Header />
          <HomePage onProductClick={handleProductClick} />
          <FloatingButtons />
        </>
      ) : activeTab === 'category' ? (
        <CategoryPage onProductClick={handleProductClick} />
      ) : activeTab === 'cart' ? (
        <CartPage />
      ) : activeTab === 'detail' ? (
        <ProductDetailPage product={selectedProduct} onBack={() => setActiveTab('home')} />
      ) : (
        <div className="flex items-center justify-center h-screen text-gray-400">
          页面开发中...
        </div>
      )}

      {activeTab !== 'detail' && <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />}

      <AnimatePresence>
        {showPopup && <ReminderPopup onClose={() => setShowPopup(false)} />}
      </AnimatePresence>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}
