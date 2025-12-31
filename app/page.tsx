"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ChevronDown, Menu, Search, X, ChevronRight, Globe, ChevronLeft } from "lucide-react"
import { useState, useEffect } from "react"
import { useRouter } from 'next/navigation'
import { Input } from "@/components/ui/input"

export default function Home() {
  const [isOpen, setIsOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 2)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open)
    // whenever the sheet closes, reset any active submenu so next open shows the main menu
    if (!open) setActiveMenu(null)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky header placeholder to prevent layout shift */}
      <div className="h-[72px] md:h-[72px] w-full" />
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 1; }
        }

        @keyframes flowLine {
          from { stroke-dashoffset: 1000; }
          to { stroke-dashoffset: 0; }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .trigger-card {
          animation: fadeIn 0.5s ease-in-out forwards;
        }

        .trigger-pulse {
          animation: pulse 1s ease-in-out 0.5s 2;
        }

        .line-1 {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
          animation: flowLine 1s ease-in-out 2.5s forwards;
        }

        .switch-card {
          opacity: 0;
          animation: fadeIn 0.5s ease-in-out 3.5s forwards;
        }

        .switch-pulse {
          animation: pulse 1s ease-in-out 4s 2;
        }

        .branch-line {
          stroke-dasharray: 1000;
          stroke-dashoffset: 1000;
        }

        .branch-true {
          animation: flowLine 1s ease-in-out 6s forwards;
        }

        .branch-false {
          animation: flowLine 1s ease-in-out 6.5s forwards;
        }

        .card-true {
          opacity: 0;
          animation: fadeIn 0.5s ease-in-out 7s forwards;
        }

        .card-false {
          opacity: 0;
          animation: fadeIn 0.5s ease-in-out 7.5s forwards;
        }

        .card-false-running {
          animation: pulse 1s ease-in-out 8s infinite;
        }

        .branch-label {
          opacity: 0;
          animation: fadeIn 0.3s ease-in-out 6s forwards;
        }
      `}</style>

  {/* Navigation */}
  <nav className={`fixed top-0 left-0 right-0 z-50 bg-white flex items-center justify-start px-4 sm:px-6 py-4 transition-all duration-300 border-b ${scrolled ? 'border-b shadow-sm' : ''}`}>
        <div className="flex items-center w-full">
          <a href="/" className="text-xl font-bold">
            
          </a>
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 ml-9">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-1">
                  Products <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Product 1</DropdownMenuItem>
                <DropdownMenuItem>Product 2</DropdownMenuItem>
                <DropdownMenuItem>Product 3</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-1">
                  Resources <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Documentation</DropdownMenuItem>
                <DropdownMenuItem>Tutorials</DropdownMenuItem>
                <DropdownMenuItem>Community</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-1">
                  Company <ChevronDown className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>About Us</DropdownMenuItem>
                <DropdownMenuItem>Careers</DropdownMenuItem>
                <DropdownMenuItem>Contact</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="ghost">Pricing</Button>
            <Button variant="ghost">Blog</Button>
          </div>
        </div>

        {/* Desktop Auth Buttons moved to the left group so center gap is reduced */}
        <div className="hidden md:flex items-center space-x-4 mr-10">
          <div className="flex items-center">
            {isSearchOpen && (
              <div className="animate-in fade-in zoom-in-95 duration-200">
                <Input
                  type="search"
                  placeholder="Search..."
                  className="w-[200px] mr-2"
                  autoFocus
                />
              </div>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="hover:bg-gray-100 rounded-full"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
            >
              {isSearchOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Search className="h-5 w-5" />
              )}
            </Button>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-1">
                Eng <ChevronDown className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>English</DropdownMenuItem>
              <DropdownMenuItem>Español</DropdownMenuItem>
              <DropdownMenuItem>Français</DropdownMenuItem>
              <DropdownMenuItem>Deutsch</DropdownMenuItem>
              <DropdownMenuItem>中文</DropdownMenuItem>
              <DropdownMenuItem>日本語</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="ghost">Log In</Button>
          <Button className="bg-black">Download</Button>
        </div>

        {/* Mobile Menu Button */}
        <Sheet open={isOpen} onOpenChange={handleOpenChange}>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden ml-auto"
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            <Search className="h-6 w-6" />
          </Button>

          {/* Mobile-only search input overlay */}
          {isSearchOpen && (
            <div className="md:hidden absolute inset-x-4 top-full mt-2">
              <div className="flex items-center bg-white border rounded-md px-2 py-1 shadow-sm">
                <Input type="search" placeholder="Search..." className="flex-1" autoFocus />
                <Button variant="ghost" size="icon" onClick={() => setIsSearchOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>
          )}
          <SheetTrigger asChild className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => {
                // if the sheet is open and user clicks the cross, close menus and navigate home
                if (isOpen) {
                  setActiveMenu(null)
                  setIsOpen(false)
                  // navigate to home so the page shows main content; router.push will work client-side
                  router.push('/')
                }
              }}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-full sm:w-[400px]">
            {!activeMenu ? (
              <>
                <nav className="flex flex-col divide-y divide-gray-200 mt-4">
                  <div
                    className="py-5 px-4 flex items-center justify-between text-base font-semibold cursor-pointer"
                    onClick={() => setActiveMenu('products')}
                  >
                    <span>Products</span>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                  <div
                    className="py-5 px-4 flex items-center justify-between text-base font-semibold cursor-pointer"
                    onClick={() => setActiveMenu('resources')}
                  >
                    <span>Resources</span>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                  <div
                    className="py-5 px-4 flex items-center justify-between text-base font-semibold cursor-pointer"
                    onClick={() => setActiveMenu('company')}
                  >
                    <span>Company</span>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                  <div className="py-5 px-4 text-base font-normal">Pricing</div>
                  <div className="py-5 px-4 text-base font-normal">Support</div>

                  <div
                    className="py-5 px-4 flex items-center justify-between text-base font-semibold cursor-pointer"
                    onClick={() => setActiveMenu('language')}
                  >
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-gray-600" />
                      <span>English</span>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </div>
                </nav>

                <div className="px-4 py-6 bg-transparent">
                  <button className="w-full bg-grey text-black border py-3 rounded-md mb-3">Sign In</button>
                  <button className="w-full bg-black text-white py-3 rounded-md">Download</button>
                </div>
              </>
            ) : (
              <>
                <div className="border-b flex items-center">
                  <button
                    className="flex items-center gap-2 text-sm text-gray-700 px-4 py-3"
                    onClick={() => setActiveMenu(null)}
                  >
                    <span>Back</span>
                  </button>
                </div>
                <div className="p-4">
                  {activeMenu === 'products' && (
                    <ul className="flex flex-col gap-4">
                      <li className="text-blue-600 font-medium">Product 1</li>
                      <li className="text-gray-700">Product 2</li>
                      <li className="text-gray-700">Product 3</li>
                      <li className="text-gray-700">Product 4</li>
                    </ul>
                  )}
                  {activeMenu === 'resources' && (
                    <ul className="flex flex-col gap-4">
                      <li className="text-blue-600 font-medium">Documentation</li>
                      <li className="text-gray-700">Tutorials</li>
                      <li className="text-gray-700">API Reference</li>
                      <li className="text-gray-700">Community</li>
                    </ul>
                  )}
                  {activeMenu === 'company' && (
                    <ul className="flex flex-col gap-4">
                      <li className="text-blue-600 font-medium">About</li>
                      <li className="text-gray-700">Careers</li>
                      <li className="text-gray-700">Press</li>
                    </ul>
                  )}
                  {activeMenu === 'language' && (
                    <ul className="flex flex-col gap-4">
                      {['English','Português','Español','한국어','日本語','Italiano','Deutsch','Français','简体中文'].map((lng)=> (
                        <li key={lng} className={lng==='English'? 'text-blue-600 font-medium':'text-gray-700'}>{lng}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </>
            )}
          </SheetContent>
        </Sheet>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
  
        {/* Hero Section */}
        <div className="flex flex-col md:flex-row justify-between items-start py-16 md:py-22 gap-6 md:gap-1">
          <div className="flex-1">
            <h1 className="text-4xl sm:text-6xl md:text-[80px] font-medium tracking-tight text-gray-900 leading-tight sm:leading-snug md:leading-[1.1]">
              Build <span className="relative">
                workflow
                <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-gray-500"></span>
              </span>
            </h1>
          </div>
          <div className="flex flex-col items-start md:items-end text-justify">
            <div className="max-w-full sm:max-w-[420px]">
              <p className="text-lg sm:text-2xl text-gray-600 leading-relaxed mb-8 sm:mb-12">
                Build your workflows and see how easy it is to automate, manage, and scale in few steps.
              </p>
              
              {/* Mobile SVG - shown only on mobile */}
              <div className="flex md:hidden justify-start items-center w-full" aria-hidden>
                <svg className="w-full h-auto" viewBox="0 0 770 360" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <filter id="cardShadowMobile" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur in="SourceAlpha" stdDeviation="8"/>
                      <feOffset dx="0" dy="2" result="offsetblur"/>
                      <feComponentTransfer>
                        <feFuncA type="linear" slope="0.08"/>
                      </feComponentTransfer>
                      <feMerge>
                        <feMergeNode/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Left card - Trigger */}
                  <g transform="translate(60,60)">
                    <rect x="0" y="0" width="280" height="100" rx="8" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.5" filter="url(#cardShadowMobile)" />
                    
                    {/* Icon */}
                    <circle cx="24" cy="32" r="12" fill="#e0e7ff" stroke="#c7d2fe" strokeWidth="1"/>
                    <path d="M24 27 L24 37 M19 32 L29 32" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round"/>
                    
                    {/* Trigger badge */}
                    <rect x="12" y="-18" width="56" height="15" rx="4" fill="#f3f4f6"/>
                    <circle cx="20" cy="-11" r="3" fill="#10b981"/>
                    <text x="26" y="-8" fill="#374151" fontSize="10" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">Trigger</text>
                    
                    {/* Completed badge */}
                    <rect x="200" y="-25" width="68" height="18" rx="4" fill="#d1fae5" stroke="#10b981" strokeWidth="1"/>
                    <text x="205" y="-13" fill="#065f46" fontSize="10" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">✓ Completed</text>
                    
                    {/* Title */}
                    <text x="44" y="32" fill="#111827" fontSize="14" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">When Deal updated</text>
                    
                    {/* Tag */}
                    <rect x="202" y="18" width="40" height="18" rx="4" fill="#f3f4f6"/>
                    <text x="210" y="31" fill="#6b7280" fontSize="11" fontFamily="system-ui, -apple-system, sans-serif">Deals</text>
                    
                    {/* Description */}
                    <text x="44" y="56" fill="#6b7280" fontSize="12" fontFamily="system-ui, -apple-system, sans-serif">Trigger when Deal stage updated.</text>
                    
                    {/* Connection dot */}
                    <circle cx="140" cy="100" r="4" fill="#d1d5db"/>
                    <circle cx="140" cy="100" r="2" fill="#ffffff"/>
                  </g>

                  {/* Connector line from Trigger to Switch */}
                  <line x1="200" y1="164" x2="200" y2="200" stroke="#cbd5e1" strokeWidth="2"/>

                  {/* Middle card - Switch */}
                  <g transform="translate(110,200)">
                    <rect x="0" y="0" width="180" height="80" rx="8" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.5" filter="url(#cardShadowMobile)" />
                    
                    {/* Icon */}
                    <circle cx="20" cy="26" r="12" fill="#fef3c7" stroke="#fbbf24" strokeWidth="1"/>
                    <path d="M16 26 L24 26 M20 22 L24 26 L20 30" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    
                    {/* Condition badge */}
                    <rect x="12" y="-20" width="68" height="18" rx="4" fill="#f3f4f6"/>
                    <circle cx="20" cy="-11" r="3" fill="#10b981"/>
                    <text x="26" y="-8" fill="#374151" fontSize="11" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">Condition</text>
                    
                    {/* Completed badge */}
                    <rect x="110" y="-25" width="68" height="18" rx="4" fill="#d1fae5" stroke="#10b981" strokeWidth="1"/>
                    <text x="115" y="-13" fill="#065f46" fontSize="10" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">✓ Completed</text>
                    
                    {/* Title */}
                    <text x="40" y="32" fill="#111827" fontSize="14" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">Switch</text>
                    
                    {/* Description */}
                    <text x="40" y="52" fill="#6b7280" fontSize="12" fontFamily="system-ui, -apple-system, sans-serif">Route to false or true.</text>
                    
                    {/* Connection dots */}
                    <circle cx="0" cy="40" r="4" fill="#cbd5e1"/>
                    <circle cx="0" cy="40" r="2" fill="#ffffff"/>
                    <circle cx="180" cy="40" r="4" fill="#cbd5e1"/>
                    <circle cx="180" cy="40" r="2" fill="#ffffff"/>
                  </g>

                  {/* Branch lines */}
                  <path d="M290 240 L400 240 L480 140" stroke="#cbd5e1" strokeWidth="2" fill="none"/>
                  <path d="M290 240 L400 240 L480 240" stroke="#cbd5e1" strokeWidth="2" fill="none"/>
                  
                  {/* Branch labels */}
                  <text x="360" y="230" fill="#10b981" fontSize="12" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">True</text>
                  <text x="360" y="260" fill="#3b82f6" fontSize="12" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">False</text>

                  {/* Top right card - Nurture sequence */}
                  <g transform="translate(480,100)">
                    <rect x="0" y="0" width="280" height="80" rx="8" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.5" filter="url(#cardShadowMobile)" />
                    
                    {/* Icon */}
                    <circle cx="20" cy="26" r="12" fill="#e0e7ff" stroke="#c7d2fe" strokeWidth="1"/>
                    <path d="M16 26 L24 26 M20 22 L24 26 L20 30" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    
                    {/* Sequences badge */}
                    <rect x="200" y="20" width="68" height="18" rx="4" fill="#f3f4f6"/>
                    <text x="206" y="32" fill="#6b7280" fontSize="11" fontFamily="system-ui, -apple-system, sans-serif">Sequences</text>
                    
                    {/* Title */}
                    <text x="40" y="32" fill="#111827" fontSize="14" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">Enroll in sequence</text>
                    
                    {/* Description */}
                    <text x="40" y="52" fill="#6b7280" fontSize="12" fontFamily="system-ui, -apple-system, sans-serif">Enroll person in "True" sequence.</text>
                    
                    {/* Connection dot */}
                    <circle cx="0" cy="40" r="4" fill="#cbd5e1"/>
                    <circle cx="0" cy="40" r="2" fill="#ffffff"/>
                  </g>

                  {/* Bottom right card - Upsell sequence */}
                  <g transform="translate(480,200)">
                    <rect x="0" y="0" width="280" height="80" rx="8" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.5" filter="url(#cardShadowMobile)" />
                    
                    {/* Icon */}
                    <circle cx="20" cy="26" r="12" fill="#e0e7ff" stroke="#c7d2fe" strokeWidth="1"/>
                    <path d="M16 26 L24 26 M20 22 L24 26 L20 30" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                    
                    {/* Sequences badge */}
                    <rect x="200" y="20" width="68" height="18" rx="4" fill="#f3f4f6"/>
                    <text x="206" y="32" fill="#6b7280" fontSize="11" fontFamily="system-ui, -apple-system, sans-serif">Sequences</text>
                    
                    {/* Title */}
                    <text x="40" y="32" fill="#111827" fontSize="14" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">Enroll in sequence</text>
                    
                    {/* Description */}
                    <text x="40" y="52" fill="#6b7280" fontSize="12" fontFamily="system-ui, -apple-system, sans-serif">Enroll person in "False" sequence.</text>
                    
                    {/* Connection dot */}
                    <circle cx="0" cy="40" r="4" fill="#cbd5e1"/>
                    <circle cx="0" cy="40" r="2" fill="#ffffff"/>
                  </g>
                </svg>
              </div>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <Button className="bg-gray-700 text-white font-medium py-3 px-20 h-auto text-[15px] rounded sm:w-auto w-full">
                  Sign In
                </Button>
                <Button variant="outline" className="border border-gray-300 hover:bg-gray-50/50 text-gray-900 font-medium px-14 py-3 h-auto text-[15px] rounded sm:w-auto w-full">
                  Installation
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop SVG with Animation */}
        <div className="hidden md:flex justify-start items-center border-t border-b" aria-hidden>
          <svg className="w-full h-auto" viewBox="0 0 800 360" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <filter id="cardShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="8"/>
                <feOffset dx="0" dy="2" result="offsetblur"/>
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.08"/>
                </feComponentTransfer>
                <feMerge>
                  <feMergeNode/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Connector line from Trigger to Switch */}
            <line className="line-1" x1="200" y1="164" x2="200" y2="200" stroke="#cbd5e1" strokeWidth="2"/>

            {/* Branch lines */}
            <path className="branch-line branch-true" d="M290 240 L400 240 L480 140" stroke="#cbd5e1" strokeWidth="2" fill="none"/>
            <path className="branch-line branch-false" d="M290 240 L400 240 L480 240" stroke="#cbd5e1" strokeWidth="2" fill="none"/>
            
            {/* Branch labels */}
            <text className="branch-label" x="360" y="230" fill="#10b981" fontSize="12" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">True</text>
            <text className="branch-label" x="360" y="260" fill="#3b82f6" fontSize="12" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">False</text>

            {/* Left card - Trigger */}
            <g className="trigger-card" transform="translate(60,60)">
              <rect x="0" y="0" width="280" height="100" rx="8" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.5" filter="url(#cardShadow)" />
              
              {/* Icon */}
              <circle cx="24" cy="32" r="12" fill="#e0e7ff" stroke="#c7d2fe" strokeWidth="1"/>
              <path d="M24 27 L24 37 M19 32 L29 32" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round"/>
              
              {/* Trigger badge */}
              <rect x="12" y="-18" width="56" height="15" rx="4" fill="#f3f4f6"/>
              <circle className="trigger-pulse" cx="20" cy="-11" r="3" fill="#10b981"/>
              <text x="26" y="-8" fill="#374151" fontSize="10" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">Trigger</text>
              
              {/* Completed badge */}
              <rect x="200" y="-25" width="68" height="18" rx="4" fill="#d1fae5" stroke="#10b981" strokeWidth="1"/>
              <text x="205" y="-13" fill="#065f46" fontSize="10" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">✓ Completed</text>
              
              {/* Title */}
              <text x="44" y="32" fill="#111827" fontSize="14" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">When Deal updated</text>
              
              {/* Tag */}
              <rect x="202" y="18" width="40" height="18" rx="4" fill="#f3f4f6"/>
              <text x="210" y="31" fill="#6b7280" fontSize="11" fontFamily="system-ui, -apple-system, sans-serif">Deals</text>
              
              {/* Description */}
              <text x="44" y="56" fill="#6b7280" fontSize="12" fontFamily="system-ui, -apple-system, sans-serif">Trigger when Deal stage updated.</text>
              
              {/* Connection dot */}
              <circle cx="140" cy="100" r="4" fill="#d1d5db"/>
              <circle cx="140" cy="100" r="2" fill="#ffffff"/>
            </g>

            {/* Middle card - Switch */}
            <g className="switch-card" transform="translate(110,200)">
              <rect x="0" y="0" width="180" height="80" rx="8" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.5" filter="url(#cardShadow)" />
              
              {/* Icon */}
              <circle cx="20" cy="26" r="12" fill="#fef3c7" stroke="#fbbf24" strokeWidth="1"/>
              <path d="M16 26 L24 26 M20 22 L24 26 L20 30" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              
              {/* Condition badge */}
              <rect x="12" y="-20" width="68" height="18" rx="4" fill="#f3f4f6"/>
              <circle className="switch-pulse" cx="20" cy="-11" r="3" fill="#10b981"/>
              <text x="26" y="-8" fill="#374151" fontSize="11" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">Condition</text>
              
              {/* Completed badge */}
              <rect x="110" y="-25" width="68" height="18" rx="4" fill="#d1fae5" stroke="#10b981" strokeWidth="1"/>
              <text x="115" y="-13" fill="#065f46" fontSize="10" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">✓ Completed</text>
              
              {/* Title */}
              <text x="40" y="32" fill="#111827" fontSize="14" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">Switch</text>
              
              {/* Description */}
              <text x="40" y="52" fill="#6b7280" fontSize="12" fontFamily="system-ui, -apple-system, sans-serif">Route to false or true.</text>
              
              {/* Connection dots */}
              <circle cx="0" cy="40" r="4" fill="#cbd5e1"/>
              <circle cx="0" cy="40" r="2" fill="#ffffff"/>
              <circle cx="180" cy="40" r="4" fill="#cbd5e1"/>
              <circle cx="180" cy="40" r="2" fill="#ffffff"/>
            </g>

            {/* Top right card - Nurture sequence */}
            <g className="card-true" transform="translate(480,100)">
              <rect x="0" y="0" width="280" height="80" rx="8" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.5" filter="url(#cardShadow)" />
              
              {/* Icon */}
              <circle cx="20" cy="26" r="12" fill="#e0e7ff" stroke="#c7d2fe" strokeWidth="1"/>
              <path d="M16 26 L24 26 M20 22 L24 26 L20 30" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              
              {/* Sequences badge */}
              <rect x="200" y="20" width="68" height="18" rx="4" fill="#f3f4f6"/>
              <text x="206" y="32" fill="#6b7280" fontSize="11" fontFamily="system-ui, -apple-system, sans-serif">Sequences</text>
              
              {/* Title */}
              <text x="40" y="32" fill="#111827" fontSize="14" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">Enroll in sequence</text>
              
              {/* Description */}
              <text x="40" y="52" fill="#6b7280" fontSize="12" fontFamily="system-ui, -apple-system, sans-serif">Enroll person in "True" sequence.</text>
              
              {/* Connection dot */}
              <circle cx="0" cy="40" r="4" fill="#cbd5e1"/>
              <circle cx="0" cy="40" r="2" fill="#ffffff"/>
            </g>

            {/* Bottom right card - Upsell sequence */}
            <g className="card-false" transform="translate(480,200)">
              <rect x="0" y="0" width="280" height="80" rx="8" fill="#ffffff" stroke="#d1d5db" strokeWidth="1.5" filter="url(#cardShadow)" />
              
              {/* Icon */}
              <circle cx="20" cy="26" r="12" fill="#e0e7ff" stroke="#c7d2fe" strokeWidth="1"/>
              <path d="M16 26 L24 26 M20 22 L24 26 L20 30" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              
              {/* Sequences badge */}
              <rect x="200" y="20" width="68" height="18" rx="4" fill="#f3f4f6"/>
              <text x="206" y="32" fill="#6b7280" fontSize="11" fontFamily="system-ui, -apple-system, sans-serif">Sequences</text>
              
              {/* Title */}
              <text x="40" y="32" fill="#111827" fontSize="14" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="500">Enroll in sequence</text>
              
              {/* Description */}
              <text x="40" y="52" fill="#6b7280" fontSize="12" fontFamily="system-ui, -apple-system, sans-serif">Enroll person in "False" sequence.</text>
              
              {/* Connection dot */}
              <circle cx="0" cy="40" r="4" fill="#cbd5e1"/>
              <circle cx="0" cy="40" r="2" fill="#ffffff"/>
            </g>
          </svg>
        </div>

      </main>
    </div>
  )
}