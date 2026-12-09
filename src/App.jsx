import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
export default function App(){ const {pathname}=useLocation(); useEffect(()=>{document.title=({ '/':'Home','/about':'About Us','/contact':'Contact Us'}[pathname] || 'Home')+' | DigitalGrow'; window.scrollTo(0,0);},[pathname]); return <><Header/><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes><Footer/></> }
