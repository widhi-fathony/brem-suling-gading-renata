import { useEffect,useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight,MapPin,CalendarDays,MessageCircle } from 'lucide-react';
import { api } from '../../api';

const WHATSAPP_NUMBER='6281217533941';
const SHOPEE_URL='https://shopee.co.id/bremsulinggading_renata#product_list';

export default function About(){
  const [p,setP]=useState(null);
  const [products,setProducts]=useState([]);
  const [activeSlide,setActiveSlide]=useState(0);
  const [slideImageFailed,setSlideImageFailed]=useState(false);

  useEffect(()=>{
    api('/company-profile').then(setP).catch(()=>{});
    api('/products').then(items=>setProducts(items)).catch(()=>{});
  },[]);

  useEffect(()=>{
    if(products.length<2)return;
    const timer=setInterval(()=>setActiveSlide(current=>(current+1)%products.length),3500);
    return()=>clearInterval(timer);
  },[products]);

  useEffect(()=>setSlideImageFailed(false),[activeSlide]);
  const activeProduct=products[activeSlide];

  return <main>
    <section className="about-hero">
      <div className="container about-hero-inner">
        <div><div className="section-kicker">TENTANG KAMI</div><h1>Berawal dari Madiun,<br/><em>menghadirkan rasa.</em></h1><p>Warisan rasa brem padat yang dijaga dari generasi ke generasi.</p></div>
        <div className="about-slideshow" aria-label="Galeri produk Brem Suling Gading Renata">
          {activeProduct&&!slideImageFailed?<img key={activeProduct.id} src={activeProduct.image_url||`/img/${activeProduct.slug}.png`} alt={activeProduct.product_name} onError={()=>setSlideImageFailed(true)}/>:<img src="/img/logo%20brem.png" alt="Logo Brem Suling Gading Renata"/>}
          <div className="about-slideshow-dots">{products.map((item,index)=><button key={item.id} className={index===activeSlide?'active':''} aria-label={`Tampilkan ${item.product_name}`} onClick={()=>setActiveSlide(index)}/>)}</div>
          <div className="about-slideshow-label"><span>{activeProduct?.product_name||'Brem Suling Gading'}</span><span>{products.length?`${activeSlide+1} / ${products.length}`:'Produk'}</span></div>
        </div>
      </div>
    </section>

    <section className="container section about-content">
      <div><div className="section-kicker">SEJARAH & PROFIL</div><h2>Mengutamakan<br/>rasa yang autentik.</h2></div>
      <div><p>{p?.about_text||'Brem Suling Gading Renata merupakan UMKM produsen brem padat khas Madiun yang berdiri sejak 2006 di Mejayan, Kabupaten Madiun.'}</p><p>Berfokus pada satu varian rasa, yaitu original, kami berkomitmen menjaga konsistensi produk dan membangun kemitraan distribusi yang saling mendukung.</p>
        <div className="about-facts"><span><CalendarDays/> Berdiri sejak 2006</span><span><MapPin/> Mejayan, Kabupaten Madiun</span></div>
        <div className="product-details-list">
          <div><span>Produk</span><strong>Brem Suling Gading</strong></div>
          <div><span>Asal</span><strong>Madiun, Jawa Timur</strong></div>
          <div><span>Produsen</span><strong>Produksi sendiri, Desa Kaliabu</strong></div>
          <div><span>Sertifikasi Halal</span><strong>ID 35410021499000425</strong></div>
          <div><span>Izin PIRT</span><strong>8113519011045-29</strong></div>
        </div>
      </div>
    </section>

    <section className="about-product"><div className="container about-product-inner"><div className="about-product-art"><div className="product-placeholder large"><img src="/img/logo%20brem.png" alt="Logo Brem Suling Gading Renata"/><small>Brem Original</small></div></div><div><div className="section-kicker">PRODUK KAMI</div><h2>Satu rasa,<br/><em>penuh cerita.</em></h2><p>Brem padat original khas Madiun menjadi produk utama kami. Tersedia dalam beberapa pilihan kemasan untuk memudahkan kebutuhan pelanggan dan mitra.</p><Link to="/katalog" className="btn btn-primary">Jelajahi Katalog <ArrowUpRight size={16}/></Link></div></div></section>

    <section className="container section contact-about"><div><div className="section-kicker">MARI TERHUBUNG</div><h2>Diskusikan kebutuhan<br/>kemitraan Anda.</h2></div><div><p>Hubungi tim kami untuk informasi produk, pemesanan grosir, dan peluang distribusi.</p><a className="btn btn-primary" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><MessageCircle size={16}/> Chat WhatsApp</a><a className="shopee-link" href={SHOPEE_URL} target="_blank" rel="noreferrer">Beli Eceran di Shopee ↗</a></div></section>
  </main>;
}
