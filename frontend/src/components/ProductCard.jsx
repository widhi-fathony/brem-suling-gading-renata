import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { money } from '../api';

export function StockLabel({stock}) {
  const status=stock===0?'habis':stock<=10?'menipis':'tersedia';
  const label=stock===0?'Stok Habis':stock<=10?'Stok Menipis':'Tersedia';
  return <span className={`stock-label ${status}`}><i/>{label}</span>;
}

export default function ProductCard({product}) {
  const [imageFailed,setImageFailed]=useState(false);
  const imageSrc=product.image_url || `/img/${product.slug}.png`;
  return <article className="product-card">
    <Link to={`/produk/${product.id}`} className="product-image">
      {!imageFailed ? <img src={imageSrc} alt={product.product_name} onError={()=>setImageFailed(true)}/> : <div className="product-placeholder"><img src="/img/logo%20brem.png" alt="Logo Brem Suling Gading Renata"/><small>{product.product_name}</small></div>}
      <span className="image-arrow"><ArrowUpRight size={17}/></span>
    </Link>
    <div className="product-info">
      <div className="product-category">{product.category_name||'Brem Original'}</div>
      <Link to={`/produk/${product.id}`}><h3>{product.product_name}</h3></Link>
      <div className="product-meta"><StockLabel stock={product.stock_qty}/><span>Min. {product.min_order_qty} pcs</span></div>
      <div className="product-price"><div><small>Harga grosir</small><strong>{money(product.distributor_price)}</strong></div><Link className="text-link" to={`/produk/${product.id}`}>Detail <ArrowUpRight size={15}/></Link></div>
    </div>
  </article>;
}
