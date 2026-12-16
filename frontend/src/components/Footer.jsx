import { Link } from 'react-router-dom';
import { MessageCircle, MapPin, ShoppingBag } from 'lucide-react';
const WHATSAPP_NUMBER = '6281217533941';
const MAPS_URL = 'https://maps.app.goo.gl/QQnda6uFiUJ2uAi27';
const SHOPEE_URL = 'https://shopee.co.id/bremsulinggading_renata#product_list';
export default function Footer() {
  return <footer className="footer"><div className="container footer-grid"><div><div className="brand footer-brand"><img className="brand-logo" src="/img/logo%20brem.png" alt="Logo Brem Suling Gading Renata"/><span>Brem Suling<small>Gading Renata · Madiun</small></span></div><p>Brem padat khas Madiun dengan cita rasa original sejak 2006.</p></div><div><h4>Jelajahi</h4><Link to="/katalog">Katalog Produk</Link><Link to="/tentang">Tentang Kami</Link><Link to="/lacak">Lacak Pesanan</Link></div><div><h4>Hubungi Kami</h4><a href={MAPS_URL} target="_blank" rel="noreferrer"><MapPin size={15}/> Mejayan, Kabupaten Madiun · Google Maps</a><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><MessageCircle size={15}/> 081217533941</a><a href={SHOPEE_URL} target="_blank" rel="noreferrer"><ShoppingBag size={15}/> Shopee</a></div></div><div className="container footer-bottom">© {new Date().getFullYear()} Brem Suling Gading Renata. Dibuat dengan sepenuh hati.</div></footer>;
}
