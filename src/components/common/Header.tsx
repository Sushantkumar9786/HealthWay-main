/**
 * HealthWay - Global Navigation Header
 * Integrated Rural Health Platform
 */

import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ArrowRight,
  Home,
  Users,
  Stethoscope,
  HeartPulse,
  Building2,
  Hospital,
  PhoneCall,
  FlaskConical,
  Tv,
  Network,
  ChevronDown,
  Layers,
  LogOut,
  User
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import NotificationBell from '../shared/NotificationBell';

interface HeaderProps {
  onOpenModal?: () => void;
}

export default function Header({ onOpenModal: _onOpenModal }: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hubsDropdownOpen, setHubsDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const hubsRef = useRef<HTMLDivElement>(null);
  const userMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (hubsRef.current && !hubsRef.current.contains(e.target as Node)) {
        setHubsDropdownOpen(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const navLinks = [
    {
      label: 'Home',
      path: '/',
      icon: Home
    },
    {
      label: 'Patient',
      path: '/patient',
      icon: Users,
      badge: 'ABHA'
    },
    {
      label: 'ASHA',
      path: '/asha',
      icon: Stethoscope,
      badge: 'Field'
    },
    {
      label: 'Doctor',
      path: '/doctor',
      icon: HeartPulse,
      badge: '24/7'
    },
    {
      label: 'Admin',
      path: '/admin',
      icon: Building2,
      badge: 'Live'
    }
  ];

  const operationalHubs = [
    {
      title: 'Referral Pipeline',
      desc: 'Cross-facility hospital transfer tracking',
      path: '/referrals',
      icon: Hospital,
      color: 'text-blue-600 bg-blue-50'
    },
    {
      title: 'Diagnostic Lab Hub',
      desc: '40+ blood/urine tests with automated sync',
      path: '/diagnostic',
      icon: FlaskConical,
      color: 'text-amber-600 bg-amber-50'
    },
    {
      title: 'Queue Display TV',
      desc: 'OPD waiting room full-screen display',
      path: '/queue-display',
      icon: Tv,
      color: 'text-emerald-600 bg-emerald-50'
    },
    {
      title: 'ABDM & FHIR Gateway',
      desc: 'National interoperability & health locker',
      path: '/interoperability',
      icon: Network,
      color: 'text-sky-600 bg-sky-50'
    }
  ];

  return (
    <header className="bg-white border-b border-[#CFD8DC] sticky top-0 z-40 shadow-xs select-none">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-[68px] gap-2 sm:gap-4">
          {/* 1. Left: Brand & Emblem */}
          <div
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer group shrink-0"
            title="HealthWay Healthcare Platform"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-[#0B2545] via-[#1A4B8C] to-[#0D3470] text-white flex items-center justify-center font-black text-sm sm:text-base shadow-sm ring-1 ring-blue-900/20 group-hover:scale-105 transition-transform duration-200 shrink-0">
              HW
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base sm:text-xl tracking-tight text-[#1A4B8C] leading-none">
                  HealthWay
                </span>
              </div>
              <p className="text-[10px] text-[#546E7A] font-semibold tracking-wide truncate max-w-[140px] sm:max-w-none mt-1">
                Integrated Rural Health Platform
              </p>
            </div>
          </div>

          {/* 2. Middle: Desktop Primary Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => {
              const active =
                item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path);
              const Icon = item.icon;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => navigate(item.path)}
                  className={`px-2.5 xl:px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-150 flex items-center gap-1.5 cursor-pointer relative ${
                    active
                      ? 'text-[#1A4B8C] bg-[#E8F0FE] ring-1 ring-blue-300/60 shadow-xs'
                      : 'text-[#475569] hover:text-[#1A4B8C] hover:bg-slate-100'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#1A4B8C]' : 'text-[#64748B]'}`} />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                        active ? 'bg-[#1A4B8C] text-white' : 'bg-slate-200/70 text-slate-600'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Quick Operational Hubs Dropdown */}
            <div className="relative" ref={hubsRef}>
              <button
                type="button"
                onClick={() => setHubsDropdownOpen(!hubsDropdownOpen)}
                className={`px-2 xl:px-2.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-150 flex items-center gap-1 cursor-pointer ${
                  hubsDropdownOpen ||
                  ['/referrals', '/diagnostic', '/diagnostics', '/queue-display', '/interoperability'].some((p) =>
                    location.pathname.startsWith(p)
                  )
                    ? 'text-[#1A4B8C] bg-[#E8F0FE]'
                    : 'text-[#475569] hover:text-[#1A4B8C] hover:bg-slate-100'
                }`}
                title="Operational Hubs: Referrals, Labs, Queue TV, Standards"
              >
                <Layers className="w-3.5 h-3.5 text-[#64748B]" />
                <span>Hubs</span>
                <ChevronDown
                  className={`w-3 h-3 text-[#64748B] transition-transform duration-200 ${
                    hubsDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {hubsDropdownOpen && (
                <div className="absolute left-0 mt-2 w-72 rounded-2xl bg-white border border-[#CFD8DC] shadow-2xl p-2 z-50 animate-fadeIn">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#64748B] border-b border-slate-100 flex items-center gap-1.5">
                    <Layers className="w-3 h-3 text-[#1A4B8C]" />
                    <span>Operational Hubs</span>
                  </div>
                  <div className="mt-1 space-y-1">
                    {operationalHubs.map((hub) => {
                      const HubIcon = hub.icon;
                      return (
                        <button
                          key={hub.path}
                          type="button"
                          onClick={() => {
                            setHubsDropdownOpen(false);
                            if (hub.path === '/queue-display') {
                              window.open('/queue-display', '_blank');
                            } else {
                              navigate(hub.path);
                            }
                          }}
                          className="w-full text-left p-2.5 rounded-xl hover:bg-slate-50 transition flex items-start gap-2.5 cursor-pointer group"
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${hub.color}`}>
                            <HubIcon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-bold text-[#1C2B3A] group-hover:text-[#1A4B8C] flex items-center gap-1">
                              <span>{hub.title}</span>
                              <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                            <p className="text-[10px] text-[#64748B] line-clamp-1 mt-0.5">{hub.desc}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* 3. Right: Utility Controls (Notifications when authenticated, 108 SOS, User/Login) */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {isAuthenticated && <NotificationBell variant="light" />}

            {/* 108 Emergency SOS Button */}
            <button
              type="button"
              onClick={() => navigate('/patient/emergency')}
              className="px-2.5 sm:px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-black transition-all duration-150 shadow-xs flex items-center gap-1.5 cursor-pointer active:scale-95"
              title="108 Emergency Ambulance SOS"
            >
              <PhoneCall className="w-3.5 h-3.5 animate-pulse" />
              <span className="tracking-tight">108 SOS</span>
            </button>

            {/* User Profile Badge (when authenticated) OR Sign In CTA */}
            {isAuthenticated && user ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-1.5 sm:gap-2 pl-1 sm:pl-1.5 pr-2 sm:pr-3 py-1 rounded-xl bg-blue-50 border border-blue-200 hover:border-[#1A4B8C] transition text-left cursor-pointer group shadow-xs"
                >
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-[#1A4B8C] text-white flex items-center justify-center font-bold text-xs shadow-xs shrink-0">
                    {user.avatar || user.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="text-left leading-tight hidden md:block">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-[#1C2B3A] line-clamp-1 max-w-[120px]">
                        {user.name}
                      </span>
                      <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 bg-[#1A4B8C] text-white rounded">
                        {user.role}
                      </span>
                    </div>
                    <span className="text-[10px] text-[#546E7A] line-clamp-1 max-w-[130px]">
                      {user.village || user.facility || user.designation || 'HealthWay Care Network'}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#1A4B8C] transition" />
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-[#CFD8DC] p-2 z-50 animate-fadeIn">
                    <div className="p-3 bg-slate-50 rounded-xl mb-2 border border-slate-200">
                      <p className="text-xs font-bold text-[#1C2B3A]">{user.name}</p>
                      <p className="text-[11px] text-slate-500 font-mono">@{user.username}</p>
                      <div className="mt-1 text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 inline-block font-semibold">
                        {user.subCentre || user.facility || user.village || 'HealthWay Care Network'}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setUserDropdownOpen(false);
                        const targetPath =
                          user.role === 'asha'
                            ? '/asha'
                            : user.role === 'doctor'
                            ? '/doctor'
                            : user.role === 'admin'
                            ? '/admin'
                            : '/patient';
                        navigate(targetPath);
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-[#1A4B8C] hover:bg-blue-50 rounded-lg transition flex items-center justify-between cursor-pointer"
                    >
                      <span>Open Dashboard</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setUserDropdownOpen(false);
                        navigate('/login');
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 rounded-lg transition flex items-center justify-between cursor-pointer"
                    >
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-slate-500" />
                        <span>Switch Account</span>
                      </div>
                      <ArrowRight className="w-3 h-3 text-slate-400" />
                    </button>

                    <button
                      type="button"
                      onClick={async () => {
                        setUserDropdownOpen(false);
                        await logout();
                        navigate('/login');
                      }}
                      className="w-full text-left px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg transition flex items-center justify-between cursor-pointer border-t border-slate-100 mt-1"
                    >
                      <div className="flex items-center gap-1.5">
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Log Out</span>
                      </div>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => navigate('/login')}
                className="hidden sm:flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-[#1A4B8C] hover:bg-[#0D3470] text-white text-xs font-bold transition-all duration-150 shadow-xs hover:shadow-md cursor-pointer active:scale-95 shrink-0"
              >
                <Hospital className="w-3.5 h-3.5 text-blue-200" />
                <span>Sign In / Register</span>
                <ArrowRight className="w-3.5 h-3.5 text-blue-200 group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}

            {/* Mobile Hamburger Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#546E7A] hover:text-[#1C2B3A] hover:bg-slate-100 transition lg:hidden cursor-pointer"
              aria-label="Toggle mobile navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-red-600" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* 4. Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#CFD8DC] bg-white px-4 pt-3 pb-6 space-y-4 animate-fadeIn shadow-xl max-h-[calc(100vh-80px)] overflow-y-auto">
          {/* Primary Navigation Links */}
          <div className="space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] px-2 py-1">
              Core Portals
            </div>
            {navLinks.map((item) => {
              const Icon = item.icon;
              const active =
                item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path);
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => {
                    navigate(item.path);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 min-h-[44px] rounded-xl text-xs font-bold transition flex items-center justify-between cursor-pointer ${
                    active ? 'text-[#1A4B8C] bg-[#E8F0FE]' : 'text-[#1C2B3A] hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${active ? 'text-[#1A4B8C]' : 'text-[#64748B]'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        active ? 'bg-[#1A4B8C] text-white' : 'bg-slate-200 text-slate-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Operational Hubs Links */}
          <div className="space-y-1 pt-2 border-t border-slate-100">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] px-2 py-1">
              Operational Hubs
            </div>
            {operationalHubs.map((hub) => {
              const HubIcon = hub.icon;
              return (
                <button
                  key={hub.path}
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    if (hub.path === '/queue-display') {
                      window.open('/queue-display', '_blank');
                    } else {
                      navigate(hub.path);
                    }
                  }}
                  className="w-full text-left px-3 py-2.5 min-h-[44px] rounded-xl hover:bg-slate-50 transition flex items-center justify-between text-xs font-semibold text-slate-800 cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${hub.color}`}>
                      <HubIcon className="w-3.5 h-3.5" />
                    </div>
                    <span>{hub.title}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              );
            })}
          </div>

          {/* Mobile Bottom Actions */}
          <div className="pt-3 border-t border-[#CFD8DC] space-y-2">
            {isAuthenticated && user ? (
              <div className="space-y-2 bg-slate-50 p-3 rounded-2xl border border-slate-200">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#1A4B8C] text-white flex items-center justify-center font-bold text-xs">
                    {user.avatar || user.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#1C2B3A]">{user.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono">
                      @{user.username} · {user.role.toUpperCase()}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      const targetPath =
                        user.role === 'asha'
                          ? '/asha'
                          : user.role === 'doctor'
                          ? '/doctor'
                          : user.role === 'admin'
                          ? '/admin'
                          : '/patient';
                      navigate(targetPath);
                    }}
                    className="flex-1 py-2.5 rounded-xl bg-[#1A4B8C] text-white text-xs font-bold text-center cursor-pointer"
                  >
                    Dashboard
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      setMobileMenuOpen(false);
                      await logout();
                      navigate('/login');
                    }}
                    className="py-2.5 px-3 rounded-xl bg-red-100 text-red-700 text-xs font-bold text-center flex items-center gap-1 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Log Out</span>
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/login');
                }}
                className="w-full py-3 rounded-xl bg-[#1A4B8C] hover:bg-[#0D3470] text-white text-xs font-bold text-center flex items-center justify-center gap-2 shadow-xs cursor-pointer"
              >
                <Hospital className="w-4 h-4" />
                <span>Sign In / Register</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
