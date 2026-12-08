import React,{useState,useEffect}from'react';import{createRoot}from'react-dom/client';import'./styles.css';import Marketplace,{MarketplaceCart,getVariantPricing}from'./Marketplace.jsx';import HomePage,{AppFooter}from'./HomePage.jsx';import ConsumerDashboard,{INITIAL_CONSUMER_ORDERS}from'./ConsumerDashboard.jsx';import PricesForecast from'./PricesForecast.jsx';import{MARKETPLACE_PRODUCTS}from'./marketplaceData.js';
function App(){let[page,setPage]=useState('home'),[cart,setCart]=useState([]),[user,setUser]=useState(null),[selectedProductId,setSelectedProductId]=useState(null),[wishlist,setWishlist]=useState([]),[pincode,setPincode]=useState('600001'),[toast,setToast]=useState(''),[marketPreset,setMarketPreset]=useState(null);let showToast=msg=>{setToast(msg);clearTimeout(window.__csToastTimer);window.__csToastTimer=setTimeout(()=>setToast(''),2800)};let go=x=>{if(x==='marketplace'){setSelectedProductId(null);setMarketPreset({nonce:Date.now()})}setPage(x);scrollTo(0,0)};let goMarketplace=(preset={})=>{setSelectedProductId(null);setMarketPreset({...preset,nonce:Date.now()});setPage('marketplace');scrollTo(0,0)};let addProduct=(product,variantIdx=0,qty=1)=>{let{variant,price,mrp}=getVariantPricing(product,variantIdx);let key=`${product.id}__${variant.label}`;setCart(prev=>{let ex=prev.find(i=>i.key===key);if(ex)return prev.map(i=>i.key===key?{...i,qty:i.qty+qty}:i);return [...prev,{key,id:product.id,name:product.name,variantLabel:variant.label,farm:product.farm,price,mrp,image:product.image,distanceLabel:product.distanceLabel,qty}]});showToast(`Added ${qty} × ${product.name} (${variant.label}) to basket`)};let updateQty=(key,nextQty)=>{if(nextQty<=0){setCart(prev=>prev.filter(i=>i.key!==key));return}setCart(prev=>prev.map(i=>i.key===key?{...i,qty:nextQty}:i))};let openProductById=id=>{setSelectedProductId(id);setPage('marketplace');scrollTo(0,0)};let toggleWishlist=id=>{setWishlist(prev=>{let exists=prev.includes(id);showToast(exists?'Removed from wishlist':'Saved to wishlist');return exists?prev.filter(x=>x!==id):[...prev,id]})};let cartCount=cart.reduce((s,i)=>s+(i.qty||1),0);return <><header className="header"><button className="brand" onClick={()=>go('home')}><span className="brand-mark">↗</span>Crop<span>Sync</span></button><nav>{['Home','Marketplace','Prices','Demand','About'].map(x=><button key={x} className={page===x.toLowerCase()?'active':''} onClick={()=>go(x.toLowerCase())}>{x}</button>)}</nav><div className="header-actions"><button className="cart-btn" onClick={()=>go('cart')}>🛒<b>{cartCount}</b></button>{user?<><button className="login" onClick={()=>go(user)}>My dashboard</button><button id="logout-button" className="logout-button" onClick={()=>{setUser(null);go('home');showToast('Signed out')}}>Logout</button></>:<><button className="text-btn" onClick={()=>go('signin')}>Sign in</button><button className="login" onClick={()=>go('signup')}>Create account</button></>}</div></header>{toast&&<div className="toast" role="status">{toast}<button onClick={()=>setToast('')} aria-label="Dismiss">×</button></div>}{page==='home'&&<HomePage go={go} goMarketplace={goMarketplace} openProductById={openProductById} cart={cart} onAddProduct={addProduct} onUpdateQty={updateQty} wishlist={wishlist} toggleWishlist={toggleWishlist}/>} {page==='marketplace'&&<Marketplace cart={cart} setCart={setCart} go={go} selectedProductId={selectedProductId} setSelectedProductId={setSelectedProductId} wishlist={wishlist} toggleWishlist={toggleWishlist} pincode={pincode} setPincode={setPincode} showToast={showToast} marketPreset={marketPreset}/>} {page==='prices'&&<PricesForecast showToast={showToast} go={go} goMarketplace={goMarketplace}/>}{page==='demand'&&<Demand/>}{page==='about'&&<About/>}{['signin','signup'].includes(page)&&<Auth signup={page==='signup'} done={r=>{setUser(r);go(r)}} go={go}/>} {page==='consumer'&&<Dash farmer={false} go={go}/>} {page==='farmer'&&<Dash farmer go={go}/>} {page==='cart'&&<MarketplaceCart cart={cart} setCart={setCart} go={go} pincode={pincode} showToast={showToast}/>}<AppFooter go={go}/></>}
function Prices(){
  return <PricePredictionResponsive/>;
  return (
    <div className="price-prediction-page flex flex-col justify-between items-start bg-linear-[0deg,#F8F9FF0%,#F8F9FF100%),#FF] min-w-screen min-h-screen">
      <div className="flex flex-col items-start bg-[#F8F9FF] w-full">
        <div className="flex py-10 px-8 flex-col items-start gap-10 w-full">
          <div className="flex flex-col items-start gap-6 w-full">
            <div className="flex max-w-[896px] flex-col items-start gap-2 w-[896px]">
              <div className="flex flex-col items-start w-full">
                <div className="flex py-1 px-4 items-center gap-1 rounded-full border border-[rgba(0,108,73,0.20)] bg-[#E5EEFF] w-fit">
                  <svg
                    width="15"
                    height="13"
                    viewBox="0 0 15 13"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="flex flex-col items-start w-fit "
                  >
                    <path
                      d="M5 4.66667L4.26667 3.06667L2.66667 2.33333L4.26667 1.6L5 0L5.73333 1.6L7.33333 2.33333L5.73333 3.06667L5 4.66667ZM9.33333 6.66667L8.7 5.3L7.33333 4.66667L8.7 4.03333L9.33333 2.66667L9.96667 4.03333L11.3333 4.66667L9.96667 5.3L9.33333 6.66667ZM2 8L1.36667 6.63333L0 6L1.36667 5.36667L2 4L2.63333 5.36667L4 6L2.63333 6.63333L2 8ZM2.33333 12.3333L1.33333 11.3333L6.33333 6.33333L9 9L13.7333 3.68333L14.6667 4.61667L9 11L6.33333 8.33333L2.33333 12.3333Z"
                      fill="#006C49"
                    />
                  </svg>
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.05em]">
                      AI-POWERED MARKET INTELLIGENCE
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-start w-full">
                <p className="text-[#003629] font-plusJakartaSans text-[40px] font-bold leading-[48px] w-full tracking-[-0.025em]">
                  Know where the price is heading before you sell.
                </p>
              </div>
              <div className="flex max-w-[768px] flex-col items-start w-[768px]">
                <p className="text-[#404945] font-plusJakartaSans text-base leading-6 w-fit">
                  CropSync synthesizes historical APMC mandi transaction
                  records, real-time vehicle arrivals, macro seasonal shifts,
                  and direct platform buyer demand to forecast mandi modal
                  prices across South India.
                </p>
              </div>
            </div>
            <div className="flex p-4 flex-col items-start rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full">
              <div className="inline-grid w-full relative">
                <div className="flex flex-col items-start gap-1 w-full absolute left-0 top-0">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-full tracking-[0.05em]">
                      COMMODITY &#x2F; VARIETY
                    </p>
                  </div>
                  <div className="flex justify-center items-center w-full relative">
                    <div className="flex pt-0 pr-8 pb-0 pl-10 flex-col justify-center items-start rounded-lg border border-[#C0C9C3] bg-[#EEF4FF] w-full h-11">
                      <div className="flex flex-col items-start w-full">
                        <p className="text-[#121C28] font-plusJakartaSans text-sm font-semibold leading-5 w-full tracking-[0.01em]">
                          Tomato &#40;Hybrid Desi&#41;
                        </p>
                      </div>
                    </div>
                    <svg
                      width="12"
                      height="16"
                      viewBox="0 0 12 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="absolute left-4 top-3.5 w-3 h-4 "
                    >
                      <path
                        d="M5.83333 15.8484C4.20833 15.8484 2.82986 15.2824 1.69792 14.1505C0.565972 13.0186 0 11.6401 0 10.0151C0 8.70953 0.385417 7.53939 1.15625 6.50467C1.92708 5.46995 2.9375 4.77203 4.1875 4.41092C3.90972 4.34148 3.63889 4.24078 3.375 4.10884C3.11111 3.97689 2.875 3.80675 2.66667 3.59842C2.20833 3.14009 1.91319 2.59495 1.78125 1.963C1.64931 1.33106 1.61806 0.688697 1.6875 0.0359195C2.34028 -0.0335249 2.98264 -0.0022749 3.61458 0.12967C4.24653 0.261614 4.79167 0.556753 5.25 1.01509C5.56944 1.33453 5.80208 1.69564 5.94792 2.09842C6.09375 2.5012 6.1875 2.92481 6.22917 3.36925C6.40972 2.9387 6.62847 2.53245 6.88542 2.1505C7.14236 1.76856 7.43056 1.41786 7.75 1.09842C7.90278 0.945642 8.09722 0.869253 8.33333 0.869253C8.56944 0.869253 8.76389 0.945642 8.91667 1.09842C9.06944 1.2512 9.14583 1.44564 9.14583 1.68175C9.14583 1.91786 9.06944 2.11231 8.91667 2.26509C8.61111 2.57064 8.34028 2.90745 8.10417 3.2755C7.86806 3.64356 7.69444 4.03592 7.58333 4.45259C8.80556 4.84148 9.79167 5.54634 10.5417 6.56717C11.2917 7.588 11.6667 8.73731 11.6667 10.0151C11.6667 11.6401 11.1007 13.0186 9.96875 14.1505C8.83681 15.2824 7.45833 15.8484 5.83333 15.8484ZM5.83333 14.1818C6.98611 14.1818 7.96875 13.7755 8.78125 12.963C9.59375 12.1505 10 11.1679 10 10.0151C10 8.86231 9.59375 7.87967 8.78125 7.06717C7.96875 6.25467 6.98611 5.84842 5.83333 5.84842C4.68056 5.84842 3.69792 6.25467 2.88542 7.06717C2.07292 7.87967 1.66667 8.86231 1.66667 10.0151C1.66667 11.1679 2.07292 12.1505 2.88542 12.963C3.69792 13.7755 4.68056 14.1818 5.83333 14.1818Z"
                        fill="#006C49"
                      />
                    </svg>
                    <svg
                      width="8"
                      height="4"
                      viewBox="0 0 8 4"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex flex-col items-start absolute right-3 top-[13px] w-fit "
                    >
                      <path d="M3.75 3.75L0 0H7.5L3.75 3.75Z" fill="#404945" />
                    </svg>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-1 w-full absolute left-[300px] top-0">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-full tracking-[0.05em]">
                      APMC MANDI &#x2F; GATE LOCATION
                    </p>
                  </div>
                  <div className="flex justify-center items-center w-full relative">
                    <div className="flex pt-0 pr-8 pb-0 pl-10 flex-col justify-center items-start rounded-lg border border-[#C0C9C3] bg-[#EEF4FF] w-full h-11">
                      <div className="flex flex-col items-start w-full">
                        <p className="text-[#121C28] font-plusJakartaSans text-sm font-semibold leading-5 w-full tracking-[0.01em]">
                          Koyambedu Wholesale, Chennai
                        </p>
                      </div>
                    </div>
                    <svg
                      width="17"
                      height="15"
                      viewBox="0 0 17 15"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="absolute left-3.5 top-[15px] w-[17px] h-[15px] "
                    >
                      <path
                        d="M15.8724 6.70833V13.3333C15.8724 13.7917 15.7093 14.184 15.3829 14.5104C15.0565 14.8368 14.6641 15 14.2058 15H2.53912C2.08078 15 1.68842 14.8368 1.36203 14.5104C1.03564 14.184 0.872449 13.7917 0.872449 13.3333V6.70833C0.553005 6.41667 0.306477 6.04167 0.132866 5.58333C-0.0407455 5.125 -0.0442177 4.625 0.122449 4.08333L0.997449 1.25C1.10856 0.888889 1.30648 0.590278 1.5912 0.354167C1.87592 0.118056 2.20578 0 2.58078 0H14.1641C14.5391 0 14.8655 0.114583 15.1433 0.34375C15.4211 0.572917 15.6224 0.875 15.7474 1.25L16.6224 4.08333C16.7891 4.625 16.7856 5.11806 16.612 5.5625C16.4384 6.00694 16.1919 6.38889 15.8724 6.70833ZM10.2058 5.83333C10.5808 5.83333 10.8655 5.70486 11.0599 5.44792C11.2544 5.19097 11.3308 4.90278 11.2891 4.58333L10.8308 1.66667H9.20578V4.75C9.20578 5.04167 9.303 5.29514 9.49745 5.51042C9.69189 5.72569 9.928 5.83333 10.2058 5.83333ZM6.45578 5.83333C6.77523 5.83333 7.03564 5.72569 7.23703 5.51042C7.43842 5.29514 7.53912 5.04167 7.53912 4.75V1.66667H5.91412L5.45578 4.58333C5.40023 4.91667 5.47314 5.20833 5.67453 5.45833C5.87592 5.70833 6.13634 5.83333 6.45578 5.83333ZM2.74745 5.83333C2.99745 5.83333 3.2162 5.74306 3.4037 5.5625C3.5912 5.38194 3.70578 5.15278 3.74745 4.875L4.20578 1.66667H2.58078L1.74745 4.45833C1.66412 4.73611 1.70925 5.03472 1.88287 5.35417C2.05648 5.67361 2.34467 5.83333 2.74745 5.83333ZM13.9974 5.83333C14.4002 5.83333 14.6919 5.67361 14.8724 5.35417C15.053 5.03472 15.0947 4.73611 14.9974 4.45833L14.1224 1.66667H12.5391L12.9974 4.875C13.0391 5.15278 13.1537 5.38194 13.3412 5.5625C13.5287 5.74306 13.7474 5.83333 13.9974 5.83333ZM2.53912 13.3333H14.2058V7.45833C14.1363 7.48611 14.0912 7.5 14.0704 7.5C14.0495 7.5 14.0252 7.5 13.9974 7.5C13.6224 7.5 13.2926 7.4375 13.0079 7.3125C12.7231 7.1875 12.4419 6.98611 12.1641 6.70833C11.9141 6.95833 11.6294 7.15278 11.3099 7.29167C10.9905 7.43056 10.6502 7.5 10.2891 7.5C9.91412 7.5 9.56342 7.43056 9.23703 7.29167C8.91064 7.15278 8.62245 6.95833 8.37245 6.70833C8.13634 6.95833 7.86203 7.15278 7.54953 7.29167C7.23703 7.43056 6.90023 7.5 6.53912 7.5C6.13634 7.5 5.77175 7.43056 5.44537 7.29167C5.11898 7.15278 4.83078 6.95833 4.58078 6.70833C4.28912 7 4.00092 7.20486 3.7162 7.32292C3.43148 7.44097 3.10856 7.5 2.74745 7.5C2.71967 7.5 2.68842 7.5 2.6537 7.5C2.61898 7.5 2.58078 7.48611 2.53912 7.45833V13.3333ZM14.2058 13.3333H2.53912C2.58078 13.3333 2.61898 13.3333 2.6537 13.3333C2.68842 13.3333 2.71967 13.3333 2.74745 13.3333C3.10856 13.3333 3.43148 13.3333 3.7162 13.3333C4.00092 13.3333 4.28912 13.3333 4.58078 13.3333C4.70578 13.3333 4.8412 13.3333 4.98703 13.3333C5.13287 13.3333 5.28912 13.3333 5.45578 13.3333C5.62245 13.3333 5.79606 13.3333 5.97662 13.3333C6.15717 13.3333 6.34467 13.3333 6.53912 13.3333C6.71967 13.3333 6.89328 13.3333 7.05995 13.3333C7.22662 13.3333 7.38981 13.3333 7.54953 13.3333C7.70925 13.3333 7.85856 13.3333 7.99745 13.3333C8.13634 13.3333 8.26134 13.3333 8.37245 13.3333C8.62245 13.3333 8.91064 13.3333 9.23703 13.3333C9.56342 13.3333 9.91412 13.3333 10.2891 13.3333C10.4697 13.3333 10.6433 13.3333 10.8099 13.3333C10.9766 13.3333 11.1398 13.3333 11.2995 13.3333C11.4593 13.3333 11.612 13.3333 11.7579 13.3333C11.9037 13.3333 12.0391 13.3333 12.1641 13.3333C12.4419 13.3333 12.7231 13.3333 13.0079 13.3333C13.2926 13.3333 13.6224 13.3333 13.9974 13.3333C14.0252 13.3333 14.0495 13.3333 14.0704 13.3333C14.0912 13.3333 14.1363 13.3333 14.2058 13.3333Z"
                        fill="#006C49"
                      />
                    </svg>
                    <svg
                      width="8"
                      height="4"
                      viewBox="0 0 8 4"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex flex-col items-start absolute right-3 top-[13px] w-fit "
                    >
                      <path d="M3.75 3.75L0 0H7.5L3.75 3.75Z" fill="#404945" />
                    </svg>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-1 w-full absolute left-[699px] top-0">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-full tracking-[0.05em]">
                      HORIZON
                    </p>
                  </div>
                  <div className="flex justify-center items-center w-full relative">
                    <div className="flex pt-0 pr-8 pb-0 pl-10 flex-col justify-center items-start rounded-lg border border-[#C0C9C3] bg-[#EEF4FF] w-full h-11">
                      <div className="flex flex-col items-start w-full">
                        <p className="text-[#121C28] font-plusJakartaSans text-sm font-semibold leading-5 w-full tracking-[0.01em]">
                          Next 7 Days
                        </p>
                      </div>
                    </div>
                    <svg
                      width="15"
                      height="17"
                      viewBox="0 0 15 17"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="absolute left-[15px] top-3.5 w-[15px] h-[17px] "
                    >
                      <path
                        d="M4.16667 10C3.93056 10 3.73264 9.92014 3.57292 9.76042C3.41319 9.60069 3.33333 9.40278 3.33333 9.16667C3.33333 8.93056 3.41319 8.73264 3.57292 8.57292C3.73264 8.41319 3.93056 8.33333 4.16667 8.33333C4.40278 8.33333 4.60069 8.41319 4.76042 8.57292C4.92014 8.73264 5 8.93056 5 9.16667C5 9.40278 4.92014 9.60069 4.76042 9.76042C4.60069 9.92014 4.40278 10 4.16667 10ZM7.5 10C7.26389 10 7.06597 9.92014 6.90625 9.76042C6.74653 9.60069 6.66667 9.40278 6.66667 9.16667C6.66667 8.93056 6.74653 8.73264 6.90625 8.57292C7.06597 8.41319 7.26389 8.33333 7.5 8.33333C7.73611 8.33333 7.93403 8.41319 8.09375 8.57292C8.25347 8.73264 8.33333 8.93056 8.33333 9.16667C8.33333 9.40278 8.25347 9.60069 8.09375 9.76042C7.93403 9.92014 7.73611 10 7.5 10ZM10.8333 10C10.5972 10 10.3993 9.92014 10.2396 9.76042C10.0799 9.60069 10 9.40278 10 9.16667C10 8.93056 10.0799 8.73264 10.2396 8.57292C10.3993 8.41319 10.5972 8.33333 10.8333 8.33333C11.0694 8.33333 11.2674 8.41319 11.4271 8.57292C11.5868 8.73264 11.6667 8.93056 11.6667 9.16667C11.6667 9.40278 11.5868 9.60069 11.4271 9.76042C11.2674 9.92014 11.0694 10 10.8333 10ZM1.66667 16.6667C1.20833 16.6667 0.815972 16.5035 0.489583 16.1771C0.163194 15.8507 0 15.4583 0 15V3.33333C0 2.875 0.163194 2.48264 0.489583 2.15625C0.815972 1.82986 1.20833 1.66667 1.66667 1.66667H2.5V0H4.16667V1.66667H10.8333V0H12.5V1.66667H13.3333C13.7917 1.66667 14.184 1.82986 14.5104 2.15625C14.8368 2.48264 15 2.875 15 3.33333V15C15 15.4583 14.8368 15.8507 14.5104 16.1771C14.184 16.5035 13.7917 16.6667 13.3333 16.6667H1.66667ZM1.66667 15H13.3333V6.66667H1.66667V15ZM1.66667 5H13.3333V3.33333H1.66667V5ZM1.66667 5V3.33333V5Z"
                        fill="#006C49"
                      />
                    </svg>
                    <svg
                      width="8"
                      height="4"
                      viewBox="0 0 8 4"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex flex-col items-start absolute right-3 top-[13px] w-fit "
                    >
                      <path d="M3.75 3.75L0 0H7.5L3.75 3.75Z" fill="#404945" />
                    </svg>
                  </div>
                </div>
                <div className="flex items-center gap-1 w-full h-11 absolute left-[899px] top-[18px]">
                  <div className="flex py-0 px-4 justify-center items-center gap-1 rounded-lg bg-[#003629] shadow-[01px2px0rgba(0,0,0,0.05)] w-full h-11">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex flex-col items-center w-fit "
                    >
                      <path
                        d="M6.66667 13.3333C4.80556 13.3333 3.22917 12.6875 1.9375 11.3958C0.645833 10.1042 0 8.52778 0 6.66667C0 4.80556 0.645833 3.22917 1.9375 1.9375C3.22917 0.645833 4.80556 0 6.66667 0C7.625 0 8.54167 0.197917 9.41667 0.59375C10.2917 0.989583 11.0417 1.55556 11.6667 2.29167V0H13.3333V5.83333H7.5V4.16667H11C10.5556 3.38889 9.94792 2.77778 9.17708 2.33333C8.40625 1.88889 7.56944 1.66667 6.66667 1.66667C5.27778 1.66667 4.09722 2.15278 3.125 3.125C2.15278 4.09722 1.66667 5.27778 1.66667 6.66667C1.66667 8.05556 2.15278 9.23611 3.125 10.2083C4.09722 11.1806 5.27778 11.6667 6.66667 11.6667C7.73611 11.6667 8.70139 11.3611 9.5625 10.75C10.4236 10.1389 11.0278 9.33333 11.375 8.33333H13.125C12.7361 9.80556 11.9444 11.0069 10.75 11.9375C9.55556 12.8681 8.19444 13.3333 6.66667 13.3333Z"
                        fill="white"
                      />
                    </svg>
                    <div className="flex pt-0 pr-3.5 pb-0 pl-3.5 flex-col items-center w-fit">
                      <p className="text-[#FFF] font-plusJakartaSans text-sm font-semibold leading-5 w-fit tracking-[0.01em]">
                        View Prediction
                      </p>
                    </div>
                  </div>
                  <div className="flex py-0 px-4 justify-center items-center gap-1 rounded-lg border border-[#C0C9C3] bg-[#EEF4FF] w-fit h-11">
                    <svg
                      width="17"
                      height="14"
                      viewBox="0 0 17 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex flex-col items-center w-fit "
                    >
                      <path
                        d="M4.16667 13.3333L0 9.16667L4.16667 5L5.33333 6.1875L3.1875 8.33333H9.16667V10H3.1875L5.33333 12.1458L4.16667 13.3333ZM12.5 8.33333L11.3333 7.14583L13.4792 5H7.5V3.33333H13.4792L11.3333 1.1875L12.5 0L16.6667 4.16667L12.5 8.33333Z"
                        fill="#121C28"
                      />
                    </svg>
                    <div className="flex flex-col items-center w-fit">
                      <p className="text-[#121C28] font-plusJakartaSans text-sm font-semibold leading-5 w-fit tracking-[0.01em]">
                        Compare
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center items-start gap-6 w-full">
            <div className="flex p-6 flex-col justify-between items-start rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full">
              <div className="flex pb-1 justify-between items-center w-full">
                <div className="flex flex-col items-start w-fit">
                  <p className="text-[#404945] font-plusJakartaSans text-xs font-semibold leading-4 w-fit tracking-[0.05em]">
                    CURRENT MARKET PRICE
                  </p>
                </div>
                <svg
                  width="19"
                  height="14"
                  viewBox="0 0 19 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex flex-col items-start w-fit "
                >
                  <path
                    d="M10.8333 7.5C10.1389 7.5 9.54861 7.25694 9.0625 6.77083C8.57639 6.28472 8.33333 5.69444 8.33333 5C8.33333 4.30556 8.57639 3.71528 9.0625 3.22917C9.54861 2.74306 10.1389 2.5 10.8333 2.5C11.5278 2.5 12.1181 2.74306 12.6042 3.22917C13.0903 3.71528 13.3333 4.30556 13.3333 5C13.3333 5.69444 13.0903 6.28472 12.6042 6.77083C12.1181 7.25694 11.5278 7.5 10.8333 7.5ZM5 10C4.54167 10 4.14931 9.83681 3.82292 9.51042C3.49653 9.18403 3.33333 8.79167 3.33333 8.33333V1.66667C3.33333 1.20833 3.49653 0.815972 3.82292 0.489583C4.14931 0.163194 4.54167 0 5 0H16.6667C17.125 0 17.5174 0.163194 17.8438 0.489583C18.1701 0.815972 18.3333 1.20833 18.3333 1.66667V8.33333C18.3333 8.79167 18.1701 9.18403 17.8438 9.51042C17.5174 9.83681 17.125 10 16.6667 10H5ZM6.66667 8.33333H15C15 7.875 15.1632 7.48264 15.4896 7.15625C15.816 6.82986 16.2083 6.66667 16.6667 6.66667V3.33333C16.2083 3.33333 15.816 3.17014 15.4896 2.84375C15.1632 2.51736 15 2.125 15 1.66667H6.66667C6.66667 2.125 6.50347 2.51736 6.17708 2.84375C5.85069 3.17014 5.45833 3.33333 5 3.33333V6.66667C5.45833 6.66667 5.85069 6.82986 6.17708 7.15625C6.50347 7.48264 6.66667 7.875 6.66667 8.33333ZM15.8333 13.3333H1.66667C1.20833 13.3333 0.815972 13.1701 0.489583 12.8438C0.163194 12.5174 0 12.125 0 11.6667V2.5H1.66667V11.6667H15.8333V13.3333ZM5 8.33333V1.66667V8.33333Z"
                    fill="#707974"
                  />
                </svg>
              </div>
              <div className="flex py-1 px-0 flex-col items-start w-full">
                <div className="flex items-baseline gap-1 w-full">
                  <p className="text-[#003629] font-plusJakartaSans text-[28px] font-bold leading-8 w-fit tracking-[-0.02em]">
                    ₹2,260
                  </p>
                  <p className="text-[#404945] font-plusJakartaSans text-xs font-semibold leading-4 w-fit tracking-[0.02em]">
                    &#x2F; quintal
                  </p>
                </div>
              </div>
              <div className="flex pt-1 justify-between items-center border-t border-t-[rgba(192,201,195,0.60)] w-full">
                <div className="flex flex-col items-start w-fit">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-fit">
                    Latest recorded auction
                  </p>
                </div>
                <div className="flex py-0.5 px-1 flex-col items-start rounded bg-[#E5EEFF] w-fit">
                  <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                    2 hrs ago
                  </p>
                </div>
              </div>
            </div>
            <div className="flex p-6 flex-col justify-between items-start rounded-xl border border-[rgba(0,108,73,0.30)] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full overflow-hidden relative">
              <div className="flex pb-1 justify-between items-center w-full">
                <div className="flex flex-col items-start w-fit">
                  <p className="text-[#006C49] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.05em]">
                    PREDICTED PRICE
                  </p>
                </div>
                <svg
                  width="17"
                  height="10"
                  viewBox="0 0 17 10"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex flex-col items-start w-fit "
                >
                  <path
                    d="M1.16667 10L0 8.83333L6.16667 2.625L9.5 5.95833L13.8333 1.66667H11.6667V0H16.6667V5H15V2.83333L9.5 8.33333L6.16667 5L1.16667 10Z"
                    fill="#006C49"
                  />
                </svg>
              </div>
              <div className="flex py-1 px-0 flex-col items-start w-full">
                <div className="flex items-baseline gap-1 w-full">
                  <p className="text-[#003629] font-plusJakartaSans text-[28px] font-bold leading-8 w-fit tracking-[-0.02em]">
                    ₹2,450
                  </p>
                  <p className="text-[#404945] font-plusJakartaSans text-xs font-semibold leading-4 w-fit tracking-[0.02em]">
                    &#x2F; quintal
                  </p>
                </div>
              </div>
              <div className="flex pt-1 justify-between items-center border-t border-t-[rgba(192,201,195,0.60)] w-full">
                <div className="flex flex-col items-start w-fit">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-fit">
                    Expected in 7 days
                  </p>
                </div>
                <div className="flex py-0.5 px-1 flex-col items-start rounded bg-[#006C49] w-fit">
                  <p className="text-[#FFF] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-fit tracking-[0.04em]">
                    High Conviction
                  </p>
                </div>
              </div>
              <div className="absolute -right-[15px] -top-[15px] rounded-full bg-[rgba(0,108,73,0.05)] w-16 h-16"></div>
            </div>
            <div className="flex p-6 flex-col justify-between items-start rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full">
              <div className="flex pb-1 justify-between items-center w-full">
                <div className="flex flex-col items-start w-fit">
                  <p className="text-[#404945] font-plusJakartaSans text-xs font-semibold leading-4 w-fit tracking-[0.05em]">
                    EXPECTED CHANGE
                  </p>
                </div>
                <svg
                  width="17"
                  height="14"
                  viewBox="0 0 17 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex flex-col items-start w-fit "
                >
                  <path
                    d="M0 13.3333V0H16.6667V13.3333H0ZM1.66667 11.6667H15V1.66667H1.66667V11.6667ZM1.66667 11.6667V1.66667V11.6667ZM5 10.8333H6.66667V10H7.5C7.73611 10 7.93403 9.92014 8.09375 9.76042C8.25347 9.60069 8.33333 9.40278 8.33333 9.16667V6.66667C8.33333 6.43056 8.25347 6.23264 8.09375 6.07292C7.93403 5.91319 7.73611 5.83333 7.5 5.83333H5V5H8.33333V3.33333H6.66667V2.5H5V3.33333H4.16667C3.93056 3.33333 3.73264 3.41319 3.57292 3.57292C3.41319 3.73264 3.33333 3.93056 3.33333 4.16667V6.66667C3.33333 6.90278 3.41319 7.10069 3.57292 7.26042C3.73264 7.42014 3.93056 7.5 4.16667 7.5H6.66667V8.33333H3.33333V10H5V10.8333ZM11.6667 10.2083L13.3333 8.54167H10L11.6667 10.2083ZM10 5H13.3333L11.6667 3.33333L10 5Z"
                    fill="#006C49"
                  />
                </svg>
              </div>
              <div className="flex py-1 px-0 flex-col items-start w-full">
                <div className="flex items-center gap-2 w-full">
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#006C49] font-plusJakartaSans text-[28px] font-bold leading-8 w-fit tracking-[-0.02em]">
                      +8.4%
                    </p>
                  </div>
                  <div className="flex p-1 items-center rounded bg-[rgba(108,248,187,0.30)] w-fit">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 10 10"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex flex-col items-start w-fit "
                    >
                      <path
                        d="M4.08333 9.33333V2.23125L0.816667 5.49792L0 4.66667L4.66667 0L9.33333 4.66667L8.51667 5.49792L5.25 2.23125V9.33333H4.08333Z"
                        fill="#00714D"
                      />
                    </svg>
                    <p className="text-[#00714D] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      +₹190
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex pt-1 justify-between items-center border-t border-t-[rgba(192,201,195,0.60)] w-full">
                <div className="flex flex-col items-start w-fit">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-fit">
                    Gain vs spot baseline
                  </p>
                </div>
                <div className="flex flex-col items-start w-fit">
                  <p className="text-[#404945] font-plusJakartaSans text-[11px] font-medium leading-[14px] w-fit tracking-[0.04em]">
                    Over 7-Day Window
                  </p>
                </div>
              </div>
            </div>
            <div className="flex p-6 flex-col justify-between items-start rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full">
              <div className="flex pb-1 justify-between items-center w-full">
                <div className="flex flex-col items-start w-fit">
                  <p className="text-[#404945] font-plusJakartaSans text-xs font-semibold leading-4 w-fit tracking-[0.05em]">
                    FORECAST RANGE
                  </p>
                </div>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex flex-col items-start w-fit "
                >
                  <path
                    d="M7.5 15L2.33333 10L0 11.6667V9.625L2.5 7.83333L7.60417 12.7917L11.0833 10H15V11.6667H11.6667L7.5 15ZM7.5 7.5L3.85417 3.85417L0 6.66667V4.60417L4.02083 1.66667L7.66667 5.3125L15 0V2.0625L7.5 7.5Z"
                    fill="#707974"
                  />
                </svg>
              </div>
              <div className="flex py-1 px-0 flex-col items-start w-full">
                <div className="flex items-baseline w-full">
                  <p className="text-[#121C28] font-plusJakartaSans text-[28px] font-bold leading-8 w-fit tracking-[-0.02em]">
                    ₹2,350 – ₹2,520
                  </p>
                </div>
              </div>
              <div className="flex pt-1 pr-0 pb-0 pl-0 justify-between items-center border-t border-t-[rgba(192,201,195,0.60)] w-full">
                <div className="flex flex-col items-start w-fit">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-fit">
                    Confidence corridor
                  </p>
                </div>
                <div className="flex py-0.5 px-1 flex-col items-start rounded bg-[#EEF4FF] w-fit">
                  <p className="text-[#003629] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                    85% Statistical CI
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="price-chart-layout inline-grid w-full relative">
            <div className="flex p-6 flex-col items-start gap-4 rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full absolute left-0 top-0">
              <div className="flex pb-4 justify-between items-center border-b border-b-[rgba(192,201,195,0.60)] w-full">
                <div className="flex flex-col items-start gap-0.5 w-fit">
                  <div className="flex items-center gap-1 w-full">
                    <div className="flex flex-col items-start w-fit">
                      <p className="text-[#003629] font-plusJakartaSans text-lg font-bold leading-6 w-fit">
                        Price Trend Trajectory
                      </p>
                    </div>
                    <div className="flex py-0.5 px-2 flex-col items-start rounded-full bg-[#E5EEFF] w-fit">
                      <p className="text-[#003629] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                        Koyambedu APMC
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-fit">
                      14-Day observed settlement prices and calibrated 7-day
                      algorithmic trajectory for Tomato &#40;Hybrid Desi&#41;
                    </p>
                  </div>
                </div>
                <div className="w-[249px] h-11 relative">
                  <div className="inline-flex items-center gap-1.5 absolute left-0 top-0">
                    <div className="rounded-full bg-[#006C49] w-3 h-1 absolute left-0 top-[5px]"></div>
                    <div className="flex flex-col items-start absolute left-[18px] top-0">
                      <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                        Historical Price
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 absolute left-[121px] top-0">
                    <div className="border-t-2 border-t-dashed border-t-[#006C49] w-4 h-0.5 absolute left-0 top-1.5"></div>
                    <div className="flex flex-col items-start absolute left-[22px] top-0">
                      <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                        Forecast
                      </p>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 absolute left-0 top-[30px]">
                    <div className="rounded bg-[rgba(0,108,73,0.15)] w-3 h-3 absolute left-0 top-px"></div>
                    <div className="flex flex-col items-start absolute left-[18px] top-0">
                      <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                        85% Range
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="chart-canvas flex p-2 flex-col justify-center items-start rounded-lg bg-[#F8F9FF] w-full h-[360px] overflow-hidden">
                <div className="w-full h-full relative">
                  <svg
                    width="673"
                    height="1"
                    viewBox="0 0 673 1"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[672px] absolute left-[46px] top-[43px] "
                  >
                    <path d="M0 0.498962H672.202H0Z" fill="black" />
                    <path
                      d="M0 0.498962H672.202H0"
                      stroke="#D9E3F4"
                      strokeWidth="0.997913"
                      strokeDasharray="2.99 2.99"
                    />
                  </svg>
                  <button className="cursor-pointer text-nowrap flex justify-center items-center w-[43px] h-[15px] absolute left-[39px] top-[35px]">
                    <p className="flex flex-col justify-center shrink-0 text-[#707974] font-plusJakartaSans text-xs w-[43px] h-[15px]">
                      ₹2,600
                    </p>
                  </button>
                  <svg
                    width="673"
                    height="1"
                    viewBox="0 0 673 1"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[672px] absolute left-[46px] top-[129px] "
                  >
                    <path d="M0 0.498962H672.202H0Z" fill="black" />
                    <path
                      d="M0 0.498962H672.202H0"
                      stroke="#D9E3F4"
                      strokeWidth="0.997913"
                      strokeDasharray="2.99 2.99"
                    />
                  </svg>
                  <button className="cursor-pointer text-nowrap flex justify-center items-center w-[43px] h-[15px] absolute left-[39px] top-[121px]">
                    <p className="flex flex-col justify-center shrink-0 text-[#707974] font-plusJakartaSans text-xs w-[43px] h-[15px]">
                      ₹2,400
                    </p>
                  </button>
                  <svg
                    width="673"
                    height="1"
                    viewBox="0 0 673 1"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[672px] absolute left-[46px] top-[215px] "
                  >
                    <path d="M0 0.498962H672.202H0Z" fill="black" />
                    <path
                      d="M0 0.498962H672.202H0"
                      stroke="#D9E3F4"
                      strokeWidth="0.997913"
                      strokeDasharray="2.99 2.99"
                    />
                  </svg>
                  <button className="cursor-pointer text-nowrap flex justify-center items-center w-[43px] h-[15px] absolute left-[39px] top-[207px]">
                    <p className="flex flex-col justify-center shrink-0 text-[#707974] font-plusJakartaSans text-xs w-[43px] h-[15px]">
                      ₹2,200
                    </p>
                  </button>
                  <svg
                    width="673"
                    height="1"
                    viewBox="0 0 673 1"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[672px] absolute left-[46px] top-[301px] "
                  >
                    <path d="M0 0.498962H672.202H0Z" fill="black" />
                    <path
                      d="M0 0.498962H672.202H0"
                      stroke="#D9E3F4"
                      strokeWidth="0.997913"
                      strokeDasharray="2.99 2.99"
                    />
                  </svg>
                  <button className="cursor-pointer text-nowrap flex justify-center items-center w-11 h-[15px] absolute left-[39px] top-[293px]">
                    <p className="flex flex-col justify-center shrink-0 text-[#707974] font-plusJakartaSans text-xs w-11 h-[15px]">
                      ₹2,000
                    </p>
                  </button>
                  <svg
                    width="212"
                    height="112"
                    viewBox="0 0 212 112"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[212px] h-28 absolute left-[488px] top-[77px] "
                  >
                    <path
                      d="M0 111.8L36.833 92.45L73.666 73.1L110.499 49.45L147.332 35.475L184.165 24.725L211.79 0V73.1L184.165 89.225L147.332 99.975L110.499 107.5L73.666 110.725L36.833 111.8H0Z"
                      fill="url(#paint0_linear_1_163)"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_1_163"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="111.8"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#006C49" stopOpacity="0.22" />
                        <stop
                          offset="1"
                          stopColor="#006C49"
                          stopOpacity="0.04"
                        />
                      </linearGradient>
                    </defs>
                  </svg>
                  <svg
                    width="433"
                    height="112"
                    viewBox="0 0 433 112"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[433px] h-28 absolute left-[55px] top-[189px] "
                  >
                    <path
                      d="M0 68.8L32.2289 60.2L64.4577 52.675L96.6866 77.4L133.52 41.925L170.353 36.55L207.186 20.425L244.019 12.9L280.852 17.2L317.685 2.15L354.518 8.6L391.351 4.3L432.788 0V111.8H0V68.8Z"
                      fill="url(#paint0_linear_1_164)"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_1_164"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="111.8"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#003629" stopOpacity="0.08" />
                        <stop offset="1" stopColor="#003629" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <svg
                    width="436"
                    height="81"
                    viewBox="0 0 436 81"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[433px] h-[77px] absolute left-[55px] top-[189px] "
                  >
                    <path
                      d="M1.49724 70.297L33.7261 61.697L65.955 54.172L98.1839 78.897L135.017 43.422L171.85 38.047L208.683 21.922L245.516 14.397L282.349 18.697L319.182 3.64701L356.015 10.097L392.848 5.79701L434.285 1.49701"
                      stroke="#003629"
                      strokeWidth="2.99374"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <svg
                    width="215"
                    height="85"
                    viewBox="0 0 215 85"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[212px] h-[82px] absolute left-[488px] top-[108px] "
                  >
                    <path
                      d="M1.49725 83.1973L38.3303 65.9973L75.1633 48.7973L111.996 31.5973L148.829 18.6973L185.662 10.0973L213.287 1.49725"
                      stroke="#006C49"
                      strokeWidth="2.99374"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeDasharray="5.99 3.99"
                    />
                  </svg>
                  <svg
                    width="2"
                    height="285"
                    viewBox="0 0 2 285"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-[285px] absolute left-[488px] top-[22px] "
                  >
                    <path d="M0.748413 0V284.875V0Z" fill="black" />
                    <path
                      d="M0.748413 0V284.875V0"
                      stroke="#006C49"
                      strokeWidth="1.49687"
                      strokeDasharray="3.99 3.99"
                    />
                  </svg>
                  <svg
                    width="102"
                    height="24"
                    viewBox="0 0 102 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[101px] h-6 absolute left-[437px] top-[17px] "
                  >
                    <path
                      d="M3.6833 0H97.6075C99.6403 0 101.291 1.92677 101.291 4.3V19.35C101.291 21.7248 99.6417 23.65 97.6075 23.65H3.6833C1.65043 23.65 0 21.7232 0 19.35V4.3C0 1.92518 1.64907 0 3.6833 0Z"
                      fill="#003629"
                    />
                  </svg>
                  <button className="cursor-pointer text-nowrap flex justify-center items-center w-[81px] h-3.5 absolute left-[488px] top-[22px]">
                    <p className="flex flex-col justify-center shrink-0 text-[#FFF] font-plusJakartaSans text-[11px] font-bold w-[81px] h-3.5">
                      TODAY: ₹2,260
                    </p>
                  </button>
                  <svg
                    width="13"
                    height="14"
                    viewBox="0 0 13 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[9px] h-[11px] absolute left-[695px] top-[102px] "
                  >
                    <path
                      d="M1.49689 6.87189C1.49689 9.83843 3.55993 12.2469 6.10101 12.2469C8.6421 12.2469 10.7051 9.83843 10.7051 6.87189C10.7051 3.90534 8.6421 1.49689 6.10101 1.49689C3.55993 1.49689 1.49689 3.90534 1.49689 6.87189Z"
                      fill="#6CF8BB"
                    />
                    <path
                      d="M1.49689 6.87189C1.49689 9.83843 3.55993 12.2469 6.10101 12.2469C8.6421 12.2469 10.7051 9.83843 10.7051 6.87189C10.7051 3.90534 8.6421 1.49689 6.10101 1.49689C3.55993 1.49689 1.49689 3.90534 1.49689 6.87189V6.87189"
                      stroke="#006C49"
                      strokeWidth="2.99374"
                    />
                  </svg>
                  <svg
                    width="79"
                    height="24"
                    viewBox="0 0 79 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[78px] h-6 absolute left-[649px] top-[70px] "
                  >
                    <path
                      d="M3.6833 0H74.5868C76.6197 0 78.2701 1.92677 78.2701 4.3V19.35C78.2701 21.7248 76.6211 23.65 74.5868 23.65H3.6833C1.65043 23.65 0 21.7232 0 19.35V4.3C0 1.92518 1.64907 0 3.6833 0Z"
                      fill="#006C49"
                    />
                  </svg>
                  <button className="cursor-pointer text-nowrap flex justify-center items-center w-[66px] h-3.5 absolute left-[688px] top-[75px]">
                    <p className="flex flex-col justify-center shrink-0 text-[#FFF] font-plusJakartaSans text-[11px] font-bold w-[66px] h-3.5">
                      D+7: ₹2,450
                    </p>
                  </button>
                  <svg
                    width="10"
                    height="11"
                    viewBox="0 0 10 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[7px] h-[9px] absolute left-[52px] top-[254px] "
                  >
                    <path
                      d="M0.99791 5.29792C0.99791 7.67116 2.64834 9.59793 4.68121 9.59793C6.71408 9.59793 8.36451 7.67116 8.36451 5.29792C8.36451 2.92469 6.71408 0.997925 4.68121 0.997925C2.64834 0.997925 0.99791 2.92469 0.99791 5.29792Z"
                      fill="white"
                    />
                    <path
                      d="M0.99791 5.29792C0.99791 7.67116 2.64834 9.59793 4.68121 9.59793C6.71408 9.59793 8.36451 7.67116 8.36451 5.29792C8.36451 2.92469 6.71408 0.997925 4.68121 0.997925C2.64834 0.997925 0.99791 2.92469 0.99791 5.29792V5.29792"
                      stroke="#003629"
                      strokeWidth="1.99583"
                    />
                  </svg>
                  <svg
                    width="10"
                    height="11"
                    viewBox="0 0 10 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[7px] h-[9px] absolute left-[116px] top-[238px] "
                  >
                    <path
                      d="M0.99791 5.29792C0.99791 7.67116 2.64834 9.59793 4.68121 9.59793C6.71408 9.59793 8.36451 7.67116 8.36451 5.29792C8.36451 2.92469 6.71408 0.997925 4.68121 0.997925C2.64834 0.997925 0.99791 2.92469 0.99791 5.29792Z"
                      fill="white"
                    />
                    <path
                      d="M0.99791 5.29792C0.99791 7.67116 2.64834 9.59793 4.68121 9.59793C6.71408 9.59793 8.36451 7.67116 8.36451 5.29792C8.36451 2.92469 6.71408 0.997925 4.68121 0.997925C2.64834 0.997925 0.99791 2.92469 0.99791 5.29792V5.29792"
                      stroke="#003629"
                      strokeWidth="1.99583"
                    />
                  </svg>
                  <svg
                    width="10"
                    height="11"
                    viewBox="0 0 10 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[7px] h-[9px] absolute left-[185px] top-[227px] "
                  >
                    <path
                      d="M0.99791 5.29792C0.99791 7.67116 2.64834 9.59793 4.68121 9.59793C6.71408 9.59793 8.36451 7.67116 8.36451 5.29792C8.36451 2.92469 6.71408 0.997925 4.68121 0.997925C2.64834 0.997925 0.99791 2.92469 0.99791 5.29792Z"
                      fill="white"
                    />
                    <path
                      d="M0.99791 5.29792C0.99791 7.67116 2.64834 9.59793 4.68121 9.59793C6.71408 9.59793 8.36451 7.67116 8.36451 5.29792C8.36451 2.92469 6.71408 0.997925 4.68121 0.997925C2.64834 0.997925 0.99791 2.92469 0.99791 5.29792V5.29792"
                      stroke="#003629"
                      strokeWidth="1.99583"
                    />
                  </svg>
                  <svg
                    width="10"
                    height="11"
                    viewBox="0 0 10 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[7px] h-[9px] absolute left-[259px] top-[205px] "
                  >
                    <path
                      d="M0.997925 5.29792C0.997925 7.67116 2.64836 9.59793 4.68122 9.59793C6.71409 9.59793 8.36452 7.67116 8.36452 5.29792C8.36452 2.92469 6.71409 0.997925 4.68122 0.997925C2.64836 0.997925 0.997925 2.92469 0.997925 5.29792Z"
                      fill="white"
                    />
                    <path
                      d="M0.997925 5.29792C0.997925 7.67116 2.64836 9.59793 4.68122 9.59793C6.71409 9.59793 8.36452 7.67116 8.36452 5.29792C8.36452 2.92469 6.71409 0.997925 4.68122 0.997925C2.64836 0.997925 0.997925 2.92469 0.997925 5.29792V5.29792"
                      stroke="#003629"
                      strokeWidth="1.99583"
                    />
                  </svg>
                  <svg
                    width="10"
                    height="11"
                    viewBox="0 0 10 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[7px] h-[9px] absolute left-[332px] top-[202px] "
                  >
                    <path
                      d="M0.997925 5.29792C0.997925 7.67116 2.64836 9.59793 4.68122 9.59793C6.71409 9.59793 8.36452 7.67116 8.36452 5.29792C8.36452 2.92469 6.71409 0.997925 4.68122 0.997925C2.64836 0.997925 0.997925 2.92469 0.997925 5.29792Z"
                      fill="white"
                    />
                    <path
                      d="M0.997925 5.29792C0.997925 7.67116 2.64836 9.59793 4.68122 9.59793C6.71409 9.59793 8.36452 7.67116 8.36452 5.29792C8.36452 2.92469 6.71409 0.997925 4.68122 0.997925C2.64836 0.997925 0.997925 2.92469 0.997925 5.29792V5.29792"
                      stroke="#003629"
                      strokeWidth="1.99583"
                    />
                  </svg>
                  <svg
                    width="10"
                    height="11"
                    viewBox="0 0 10 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[7px] h-[9px] absolute left-[406px] top-[194px] "
                  >
                    <path
                      d="M0.997925 5.29792C0.997925 7.67116 2.64836 9.59793 4.68122 9.59793C6.71409 9.59793 8.36452 7.67116 8.36452 5.29792C8.36452 2.92469 6.71409 0.997925 4.68122 0.997925C2.64836 0.997925 0.997925 2.92469 0.997925 5.29792Z"
                      fill="white"
                    />
                    <path
                      d="M0.997925 5.29792C0.997925 7.67116 2.64836 9.59793 4.68122 9.59793C6.71409 9.59793 8.36452 7.67116 8.36452 5.29792C8.36452 2.92469 6.71409 0.997925 4.68122 0.997925C2.64836 0.997925 0.997925 2.92469 0.997925 5.29792V5.29792"
                      stroke="#003629"
                      strokeWidth="1.99583"
                    />
                  </svg>
                  <svg
                    width="14"
                    height="15"
                    viewBox="0 0 14 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[11px] h-[13px] absolute left-[483px] top-[183px] "
                  >
                    <path
                      d="M0.997925 7.44793C0.997925 11.0078 3.47357 13.8979 6.52287 13.8979C9.57218 13.8979 12.0478 11.0078 12.0478 7.44793C12.0478 3.88807 9.57218 0.997925 6.52287 0.997925C3.47357 0.997925 0.997925 3.88807 0.997925 7.44793Z"
                      fill="#003629"
                    />
                    <path
                      d="M0.997925 7.44793C0.997925 11.0078 3.47357 13.8979 6.52287 13.8979C9.57218 13.8979 12.0478 11.0078 12.0478 7.44793C12.0478 3.88807 9.57218 0.997925 6.52287 0.997925C3.47357 0.997925 0.997925 3.88807 0.997925 7.44793V7.44793"
                      stroke="white"
                      strokeWidth="1.99583"
                    />
                  </svg>
                  <svg
                    width="10"
                    height="11"
                    viewBox="0 0 10 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[7px] h-[9px] absolute left-[558px] top-[151px] "
                  >
                    <path
                      d="M0.997925 5.29792C0.997925 7.67116 2.64836 9.59793 4.68122 9.59793C6.71409 9.59793 8.36452 7.67116 8.36452 5.29792C8.36452 2.92469 6.71409 0.997925 4.68122 0.997925C2.64836 0.997925 0.997925 2.92469 0.997925 5.29792Z"
                      fill="#6CF8BB"
                    />
                    <path
                      d="M0.997925 5.29792C0.997925 7.67116 2.64836 9.59793 4.68122 9.59793C6.71409 9.59793 8.36452 7.67116 8.36452 5.29792C8.36452 2.92469 6.71409 0.997925 4.68122 0.997925C2.64836 0.997925 0.997925 2.92469 0.997925 5.29792V5.29792"
                      stroke="#006C49"
                      strokeWidth="1.99583"
                    />
                  </svg>
                  <svg
                    width="10"
                    height="11"
                    viewBox="0 0 10 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-[7px] h-[9px] absolute left-[632px] top-[120px] "
                  >
                    <path
                      d="M0.997925 5.29792C0.997925 7.67116 2.64836 9.59793 4.68122 9.59793C6.71409 9.59793 8.36452 7.67116 8.36452 5.29792C8.36452 2.92469 6.71409 0.997925 4.68122 0.997925C2.64836 0.997925 0.997925 2.92469 0.997925 5.29792Z"
                      fill="#6CF8BB"
                    />
                    <path
                      d="M0.997925 5.29792C0.997925 7.67116 2.64836 9.59793 4.68122 9.59793C6.71409 9.59793 8.36452 7.67116 8.36452 5.29792C8.36452 2.92469 6.71409 0.997925 4.68122 0.997925C2.64836 0.997925 0.997925 2.92469 0.997925 5.29792V5.29792"
                      stroke="#006C49"
                      strokeWidth="1.99583"
                    />
                  </svg>
                  <button className="cursor-pointer text-nowrap flex justify-center items-center w-[37px] h-3.5 absolute left-[55px] top-[317px]">
                    <p className="flex flex-col justify-center shrink-0 text-[#707974] font-plusJakartaSans text-[11px] w-[37px] h-3.5">
                      04 Oct
                    </p>
                  </button>
                  <button className="cursor-pointer text-nowrap flex justify-center items-center w-[37px] h-3.5 absolute left-[189px] top-[317px]">
                    <p className="flex flex-col justify-center shrink-0 text-[#707974] font-plusJakartaSans text-[11px] w-[37px] h-3.5">
                      08 Oct
                    </p>
                  </button>
                  <button className="cursor-pointer text-nowrap flex justify-center items-center w-8 h-3.5 absolute left-[336px] top-[317px]">
                    <p className="flex flex-col justify-center shrink-0 text-[#707974] font-plusJakartaSans text-[11px] w-8 h-3.5">
                      12 Oct
                    </p>
                  </button>
                  <button className="cursor-pointer text-nowrap flex justify-center items-center w-[83px] h-[15px] absolute left-[488px] top-[316px]">
                    <p className="flex flex-col justify-center shrink-0 text-[#003629] font-plusJakartaSans text-xs font-bold w-[83px] h-[15px]">
                      18 Oct &#40;Today&#41;
                    </p>
                  </button>
                  <button className="cursor-pointer text-nowrap flex justify-center items-center w-[33px] h-3.5 absolute left-[599px] top-[317px]">
                    <p className="flex flex-col justify-center shrink-0 text-[#006C49] font-plusJakartaSans text-[11px] font-semibold w-[33px] h-3.5">
                      21 Oct
                    </p>
                  </button>
                  <button className="cursor-pointer text-nowrap flex justify-center items-center w-[35px] h-3.5 absolute left-[700px] top-[317px]">
                    <p className="flex flex-col justify-center shrink-0 text-[#006C49] font-plusJakartaSans text-[11px] font-bold w-[35px] h-3.5">
                      25 Oct
                    </p>
                  </button>
                </div>
              </div>
              <div className="flex pt-0 pr-1 pb-0 pl-1 justify-between items-center w-full">
                <div className="flex flex-col items-start w-fit">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-fit">
                    *Shaded band illustrates model dispersion based on 10,000
                    historical arrival simulations.
                  </p>
                </div>
                <div className="flex items-center gap-1 w-fit">
                  <svg
                    width="11"
                    height="11"
                    viewBox="0 0 11 11"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="flex flex-col items-start w-fit "
                  >
                    <path
                      d="M5.33333 8L2 4.66667L2.93333 3.7L4.66667 5.43333V0H6V5.43333L7.73333 3.7L8.66667 4.66667L5.33333 8ZM1.33333 10.6667C0.966667 10.6667 0.652778 10.5361 0.391667 10.275C0.130556 10.0139 0 9.7 0 9.33333V7.33333H1.33333V9.33333H9.33333V7.33333H10.6667V9.33333C10.6667 9.7 10.5361 10.0139 10.275 10.275C10.0139 10.5361 9.7 10.6667 9.33333 10.6667H1.33333Z"
                      fill="#006C49"
                    />
                  </svg>
                  <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-fit tracking-[0.04em]">
                    Export Telemetry CSV
                  </p>
                </div>
              </div>
            </div>
            <div className="flex p-6 flex-col justify-between items-start rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full absolute left-[827px] top-0">
              <div className="flex flex-col items-start gap-4 w-full">
                <div className="flex justify-between items-center w-full">
                  <div className="flex items-center gap-1 w-fit">
                    <svg
                      width="18"
                      height="19"
                      viewBox="0 0 18 19"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex flex-col items-start w-fit "
                    >
                      <path
                        d="M2.75 18.3333V14.3917C1.87917 13.5972 1.20312 12.6691 0.721875 11.6073C0.240625 10.5455 0 9.42639 0 8.25C0 5.95833 0.802083 4.01042 2.40625 2.40625C4.01042 0.802083 5.95833 0 8.25 0C10.1597 0 11.8517 0.561458 13.326 1.68438C14.8003 2.80729 15.759 4.27014 16.2021 6.07292L17.3937 10.7708C17.4701 11.0611 17.4167 11.3247 17.2333 11.5615C17.05 11.7983 16.8056 11.9167 16.5 11.9167H14.6667V14.6667C14.6667 15.1708 14.4872 15.6024 14.1281 15.9615C13.7691 16.3205 13.3375 16.5 12.8333 16.5H11V18.3333H9.16667V14.6667H12.8333V10.0833H15.3083L14.4375 6.53125C14.0861 5.14097 13.3375 4.01042 12.1917 3.13958C11.0458 2.26875 9.73194 1.83333 8.25 1.83333C6.47778 1.83333 4.96528 2.45208 3.7125 3.68958C2.45972 4.92708 1.83333 6.43194 1.83333 8.20417C1.83333 9.12083 2.02049 9.99167 2.39479 10.8167C2.7691 11.6417 3.3 12.375 3.9875 13.0167L4.58333 13.5667V18.3333H2.75ZM8.25 12.8333C8.50972 12.8333 8.72743 12.7455 8.90312 12.5698C9.07882 12.3941 9.16667 12.1764 9.16667 11.9167C9.16667 11.6569 9.07882 11.4392 8.90312 11.2635C8.72743 11.0878 8.50972 11 8.25 11C7.99028 11 7.77257 11.0878 7.59688 11.2635C7.42118 11.4392 7.33333 11.6569 7.33333 11.9167C7.33333 12.1764 7.42118 12.3941 7.59688 12.5698C7.77257 12.7455 7.99028 12.8333 8.25 12.8333ZM7.5625 9.9H8.96042C8.96042 9.51805 9.01007 9.20868 9.10938 8.97188C9.20868 8.73507 9.41111 8.44861 9.71667 8.1125C9.99167 7.80694 10.259 7.49757 10.5188 7.18437C10.7785 6.87118 10.9083 6.4625 10.9083 5.95833C10.9083 5.31667 10.6601 4.77431 10.1635 4.33125C9.66701 3.88819 9.05208 3.66667 8.31875 3.66667C7.70764 3.66667 7.15382 3.84236 6.65729 4.19375C6.16076 4.54514 5.81319 5.00347 5.61458 5.56875L6.875 6.09583C6.98194 5.75972 7.1691 5.48854 7.43646 5.28229C7.70382 5.07604 7.99792 4.97292 8.31875 4.97292C8.65486 4.97292 8.93368 5.06458 9.15521 5.24792C9.37674 5.43125 9.4875 5.66806 9.4875 5.95833C9.4875 6.27917 9.39201 6.56563 9.20104 6.81771C9.01007 7.06979 8.78472 7.32569 8.525 7.58542C8.21944 7.90625 7.98264 8.22708 7.81458 8.54792C7.64653 8.86875 7.5625 9.31944 7.5625 9.9Z"
                        fill="#006C49"
                      />
                    </svg>
                    <div className="flex flex-col items-start w-fit">
                      <p className="text-[#003629] font-plusJakartaSans text-lg font-bold leading-6 w-fit">
                        CropSync Insight
                      </p>
                    </div>
                  </div>
                  <div className="flex py-0.5 px-1 flex-col items-start rounded-full bg-[rgba(108,248,187,0.40)] w-fit">
                    <p className="text-[#00714D] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      Live Model
                    </p>
                  </div>
                </div>
                <div className="flex pt-[15px] pr-4 pb-4 pl-4 flex-col items-start rounded-lg border border-[rgba(192,201,195,0.60)] bg-[#EEF4FF] w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#121C28] font-plusJakartaSans text-sm font-bold leading-[22.75px] w-full">
                      Short-term upward pressure detected. Regional mandi
                      arrivals in Krishnagiri and Salem are 12% lower
                      week-on-week due to unseasonal rain interruptions. With
                      wedding season wholesale demand in Chennai surging, gate
                      bids are projected to strengthen consistently through
                      mid-next week.
                    </p>
                  </div>
                </div>
                <div className="inline-grid w-full relative">
                  <div className="flex pt-[15px] pr-2 pb-2 pl-2 flex-col items-start gap-1.5 rounded-lg border border-[rgba(192,201,195,0.50)] bg-[#F8F9FF] w-full absolute left-0 top-0">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      TRAJECTORY
                    </p>
                    <div className="flex items-center gap-1 w-full">
                      <div className="flex flex-col items-start w-fit">
                        <p className="text-[#006C49] font-plusJakartaSans text-sm font-bold leading-5 w-fit tracking-[0.01em]">
                          Rising
                        </p>
                      </div>
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex flex-col items-start w-fit "
                      >
                        <path
                          d="M0.933333 10L0 9.06667L7.73333 1.33333H3.33333V0H10V6.66667H8.66667V2.26667L0.933333 10Z"
                          fill="#006C49"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="flex pt-[15px] pr-2 pb-2 pl-2 flex-col items-start gap-1.5 rounded-lg border border-[rgba(192,201,195,0.50)] bg-[#F8F9FF] w-full absolute left-[174px] top-0">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      FORECAST HORIZON
                    </p>
                    <div className="flex flex-col items-start w-full">
                      <p className="text-[#121C28] font-plusJakartaSans text-sm font-bold leading-5 w-full tracking-[0.01em]">
                        7 Days
                      </p>
                    </div>
                  </div>
                  <div className="flex pt-[15px] pr-2 pb-2 pl-2 flex-col items-start gap-1.5 rounded-lg border border-[rgba(192,201,195,0.50)] bg-[#F8F9FF] w-full absolute left-0 top-[72px]">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      MANDI INFLOW
                    </p>
                    <div className="flex items-center gap-1 w-full">
                      <div className="flex flex-col items-start w-fit">
                        <p className="text-[#6B3700] font-plusJakartaSans text-sm font-bold leading-5 w-fit tracking-[0.01em]">
                          -12% Vol.
                        </p>
                      </div>
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 10 10"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex flex-col items-start w-fit "
                      >
                        <path
                          d="M3.33333 10V8.66667H7.73333L0 0.933333L0.933333 0L8.66667 7.73333V3.33333H10V10H3.33333Z"
                          fill="#6B3700"
                        />
                      </svg>
                    </div>
                  </div>
                  <div className="flex pt-[15px] pr-2 pb-2 pl-2 flex-col items-start gap-1.5 rounded-lg border border-[rgba(192,201,195,0.50)] bg-[#F8F9FF] w-full absolute left-[174px] top-[72px]">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      BUYER INQUIRIES
                    </p>
                    <div className="flex flex-col items-start w-full">
                      <p className="text-[#006C49] font-plusJakartaSans text-sm font-bold leading-5 w-full tracking-[0.01em]">
                        +19% High
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex pt-4 flex-col items-start gap-1 border-t border-t-[rgba(192,201,195,0.60)] w-full">
                <div className="flex items-center gap-1 w-full">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 14 14"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="flex flex-col items-start w-fit "
                  >
                    <path
                      d="M6 10H7.33333V6H6V10ZM6.66667 4.66667C6.85556 4.66667 7.01389 4.60278 7.14167 4.475C7.26944 4.34722 7.33333 4.18889 7.33333 4C7.33333 3.81111 7.26944 3.65278 7.14167 3.525C7.01389 3.39722 6.85556 3.33333 6.66667 3.33333C6.47778 3.33333 6.31944 3.39722 6.19167 3.525C6.06389 3.65278 6 3.81111 6 4C6 4.18889 6.06389 4.34722 6.19167 4.475C6.31944 4.60278 6.47778 4.66667 6.66667 4.66667ZM6.66667 13.3333C5.74444 13.3333 4.87778 13.1583 4.06667 12.8083C3.25556 12.4583 2.55 11.9833 1.95 11.3833C1.35 10.7833 0.875 10.0778 0.525 9.26667C0.175 8.45555 0 7.58889 0 6.66667C0 5.74444 0.175 4.87778 0.525 4.06667C0.875 3.25556 1.35 2.55 1.95 1.95C2.55 1.35 3.25556 0.875 4.06667 0.525C4.87778 0.175 5.74444 0 6.66667 0C7.58889 0 8.45555 0.175 9.26667 0.525C10.0778 0.875 10.7833 1.35 11.3833 1.95C11.9833 2.55 12.4583 3.25556 12.8083 4.06667C13.1583 4.87778 13.3333 5.74444 13.3333 6.66667C13.3333 7.58889 13.1583 8.45555 12.8083 9.26667C12.4583 10.0778 11.9833 10.7833 11.3833 11.3833C10.7833 11.9833 10.0778 12.4583 9.26667 12.8083C8.45555 13.1583 7.58889 13.3333 6.66667 13.3333ZM6.66667 12C8.15556 12 9.41667 11.4833 10.45 10.45C11.4833 9.41667 12 8.15556 12 6.66667C12 5.17778 11.4833 3.91667 10.45 2.88333C9.41667 1.85 8.15556 1.33333 6.66667 1.33333C5.17778 1.33333 3.91667 1.85 2.88333 2.88333C1.85 3.91667 1.33333 5.17778 1.33333 6.66667C1.33333 8.15556 1.85 9.41667 2.88333 10.45C3.91667 11.4833 5.17778 12 6.66667 12Z"
                      fill="#707974"
                    />
                  </svg>
                  <div className="flex pr-[29px] flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-fit">
                      Forecast based on available mandi data. Not a price
                      guarantee.
                    </p>
                  </div>
                </div>
                <div className="flex pt-1 flex-col items-start w-full">
                  <button className="cursor-pointer text-nowrap flex py-2 px-0 flex-col justify-center items-center rounded-lg bg-[#DFE9FA] w-full">
                    <p className="text-[#003629] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.02em]">
                      Subscribe to Mandi Inflow Alerts
                    </p>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-start gap-4 w-full">
            <div className="flex justify-between items-end w-full">
              <div className="flex flex-col items-start w-fit">
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#003629] font-plusJakartaSans text-lg font-bold leading-6 w-fit">
                    7-Day Daily Forecast
                  </p>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#404945] font-plusJakartaSans text-sm leading-5 w-fit">
                    Projected day-by-day modal price progression for Koyambedu
                    Terminal
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-start w-fit">
                <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                  Swipe or scroll right to inspect subsequent days →
                </p>
              </div>
            </div>
            <div className="forecast-days flex pt-2 pr-0 pb-4 pl-0 justify-end items-start gap-4 w-full h-[130px] overflow-hidden">
              <div className="flex min-w-[150px] p-4 flex-col justify-between items-start rounded-xl bg-[#003629] shadow-[01px2px0rgba(0,0,0,0.05)] w-[150px]">
                <div className="flex justify-between items-center w-full">
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#BAEED9] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      TODAY
                    </p>
                  </div>
                  <div className="rounded-full bg-[#6FFBBE] w-2 h-2"></div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#FFF] font-plusJakartaSans text-lg font-bold leading-6 w-full tracking-[-0.025em]">
                      ₹2,260
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#9ED1BD] font-plusJakartaSans text-xs leading-4 w-full">
                      Current Baseline
                    </p>
                  </div>
                </div>
                <div className="flex py-0.5 px-2 flex-col items-center rounded bg-[#1B4D3E] w-full">
                  <p className="text-[#FFF] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                    Active Spot
                  </p>
                </div>
              </div>
              <div className="flex min-w-[150px] p-4 flex-col justify-between items-start rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-[150px]">
                <div className="flex pr-[0] justify-between items-center w-full">
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-fit tracking-[0.04em]">
                      TOMORROW
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      19 Oct
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#121C28] font-plusJakartaSans text-lg font-bold leading-6 w-full tracking-[-0.025em]">
                      ₹2,300
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                      Modal Estimate
                    </p>
                  </div>
                </div>
                <div className="flex py-0.5 px-2 flex-col items-center rounded bg-[#E5EEFF] w-full">
                  <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                    +1.8% ↗
                  </p>
                </div>
              </div>
              <div className="flex min-w-[150px] p-4 flex-col justify-between items-start rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-[150px]">
                <div className="flex justify-between items-center w-full">
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-fit tracking-[0.04em]">
                      DAY 2
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      20 Oct
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#121C28] font-plusJakartaSans text-lg font-bold leading-6 w-full tracking-[-0.025em]">
                      ₹2,340
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                      Modal Estimate
                    </p>
                  </div>
                </div>
                <div className="flex py-0.5 px-2 flex-col items-center rounded bg-[#E5EEFF] w-full">
                  <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                    +3.5% ↗
                  </p>
                </div>
              </div>
              <div className="flex min-w-[150px] p-4 flex-col justify-between items-start rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-[150px]">
                <div className="flex justify-between items-center w-full">
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-fit tracking-[0.04em]">
                      DAY 3
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      21 Oct
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#121C28] font-plusJakartaSans text-lg font-bold leading-6 w-full tracking-[-0.025em]">
                      ₹2,380
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                      Modal Estimate
                    </p>
                  </div>
                </div>
                <div className="flex py-0.5 px-2 flex-col items-center rounded bg-[#E5EEFF] w-full">
                  <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                    +5.3% ↗
                  </p>
                </div>
              </div>
              <div className="flex min-w-[150px] p-4 flex-col justify-between items-start rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-[150px]">
                <div className="flex justify-between items-center w-full">
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-fit tracking-[0.04em]">
                      DAY 4
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      22 Oct
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#121C28] font-plusJakartaSans text-lg font-bold leading-6 w-full tracking-[-0.025em]">
                      ₹2,410
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                      Modal Estimate
                    </p>
                  </div>
                </div>
                <div className="flex py-0.5 px-2 flex-col items-center rounded bg-[#E5EEFF] w-full">
                  <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                    +6.6% ↗
                  </p>
                </div>
              </div>
              <div className="flex min-w-[150px] p-4 flex-col justify-between items-start rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-[150px]">
                <div className="flex justify-between items-center w-full">
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-fit tracking-[0.04em]">
                      DAY 5
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      23 Oct
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#121C28] font-plusJakartaSans text-lg font-bold leading-6 w-full tracking-[-0.025em]">
                      ₹2,430
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                      Modal Estimate
                    </p>
                  </div>
                </div>
                <div className="flex py-0.5 px-2 flex-col items-center rounded bg-[#E5EEFF] w-full">
                  <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                    +7.5% ↗
                  </p>
                </div>
              </div>
              <div className="flex min-w-[150px] p-4 flex-col justify-between items-start rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-[150px]">
                <div className="flex pr-[0] justify-between items-center w-full">
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-fit tracking-[0.04em]">
                      DAY 6
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      24 Oct
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#121C28] font-plusJakartaSans text-lg font-bold leading-6 w-full tracking-[-0.025em]">
                      ₹2,450
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                      Modal Estimate
                    </p>
                  </div>
                </div>
                <div className="flex py-0.5 px-2 flex-col items-center rounded bg-[#E5EEFF] w-full">
                  <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                    +8.4% ↗
                  </p>
                </div>
              </div>
              <div className="flex min-w-[150px] p-4 flex-col justify-between items-start rounded-xl border border-[rgba(0,108,73,0.40)] bg-[#EEF4FF] shadow-[01px2px0rgba(0,0,0,0.05)] w-[150px]">
                <div className="flex justify-between items-center w-full">
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      DAY 7 PEAK
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      25 Oct
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#003629] font-plusJakartaSans text-lg font-bold leading-6 w-full tracking-[-0.025em]">
                      ₹2,450
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                      Plateau Range
                    </p>
                  </div>
                </div>
                <div className="flex py-0.5 px-2 flex-col items-center rounded bg-[#006C49] w-full">
                  <p className="text-[#FFF] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                    +8.4% ↗
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex pt-4 flex-col items-start gap-4 w-full">
            <div className="flex flex-col items-start gap-1 w-full">
              <div className="flex flex-col items-start w-full">
                <p className="text-[#003629] font-plusJakartaSans text-lg font-bold leading-6 w-full">
                  What is influencing this prediction?
                </p>
              </div>
              <div className="flex max-w-[768px] flex-col items-start w-[768px]">
                <p className="text-[#404945] font-plusJakartaSans text-sm leading-5 w-fit">
                  CropSync combines multiple authentic ground signals instead of
                  relying on an isolated price point or guesswork.
                </p>
              </div>
            </div>
            <div className="flex justify-center items-start gap-4 w-full">
              <div className="flex p-4 flex-col items-start gap-2 rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-[230px]">
                <div className="flex justify-center items-center rounded-lg bg-[#E5EEFF] w-10 h-10">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="flex flex-col items-start w-fit "
                  >
                    <path
                      d="M9 18C6.7 18 4.69583 17.2375 2.9875 15.7125C1.27917 14.1875 0.3 12.2833 0.05 10H2.1C2.33333 11.7333 3.10417 13.1667 4.4125 14.3C5.72083 15.4333 7.25 16 9 16C10.95 16 12.6042 15.3208 13.9625 13.9625C15.3208 12.6042 16 10.95 16 9C16 7.05 15.3208 5.39583 13.9625 4.0375C12.6042 2.67917 10.95 2 9 2C7.85 2 6.775 2.26667 5.775 2.8C4.775 3.33333 3.93333 4.06667 3.25 5H6V7H0V1H2V3.35C2.85 2.28333 3.8875 1.45833 5.1125 0.875C6.3375 0.291667 7.63333 0 9 0C10.25 0 11.4208 0.2375 12.5125 0.7125C13.6042 1.1875 14.5542 1.82917 15.3625 2.6375C16.1708 3.44583 16.8125 4.39583 17.2875 5.4875C17.7625 6.57917 18 7.75 18 9C18 10.25 17.7625 11.4208 17.2875 12.5125C16.8125 13.6042 16.1708 14.5542 15.3625 15.3625C14.5542 16.1708 13.6042 16.8125 12.5125 17.2875C11.4208 17.7625 10.25 18 9 18ZM11.8 13.2L8 9.4V4H10V8.6L13.2 11.8L11.8 13.2Z"
                      fill="#003629"
                    />
                  </svg>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#003629] font-plusJakartaSans text-sm font-bold leading-5 w-full tracking-[0.01em]">
                    Historical Prices
                  </p>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-[19.5px] w-full">
                    Previous 30-day recorded APMC auction settlements help
                    identify short-term momentum and recurring weekly volatility
                    cycles.
                  </p>
                </div>
                <div className="flex min-h-[18px] pt-5 flex-col justify-end items-start w-full h-[38px]">
                  <div className="flex pt-1 flex-col items-start w-full">
                    <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-full tracking-[0.04em]">
                      ✓ 14,200 data points checked
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex p-4 flex-col items-start gap-2 rounded-xl border border-[rgba(0,108,73,0.40)] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-[230px]">
                <div className="flex justify-center items-center rounded-lg bg-[#DFE9FA] w-10 h-10">
                  <svg
                    width="22"
                    height="16"
                    viewBox="0 0 22 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="flex flex-col items-start w-fit "
                  >
                    <path
                      d="M5 16C4.16667 16 3.45833 15.7083 2.875 15.125C2.29167 14.5417 2 13.8333 2 13H0V2C0 1.45 0.195833 0.979167 0.5875 0.5875C0.979167 0.195833 1.45 0 2 0H16V4H19L22 8V13H20C20 13.8333 19.7083 14.5417 19.125 15.125C18.5417 15.7083 17.8333 16 17 16C16.1667 16 15.4583 15.7083 14.875 15.125C14.2917 14.5417 14 13.8333 14 13H8C8 13.8333 7.70833 14.5417 7.125 15.125C6.54167 15.7083 5.83333 16 5 16ZM5 14C5.28333 14 5.52083 13.9042 5.7125 13.7125C5.90417 13.5208 6 13.2833 6 13C6 12.7167 5.90417 12.4792 5.7125 12.2875C5.52083 12.0958 5.28333 12 5 12C4.71667 12 4.47917 12.0958 4.2875 12.2875C4.09583 12.4792 4 12.7167 4 13C4 13.2833 4.09583 13.5208 4.2875 13.7125C4.47917 13.9042 4.71667 14 5 14ZM2 11H2.8C3.08333 10.7 3.40833 10.4583 3.775 10.275C4.14167 10.0917 4.55 10 5 10C5.45 10 5.85833 10.0917 6.225 10.275C6.59167 10.4583 6.91667 10.7 7.2 11H14V2H2V11ZM17 14C17.2833 14 17.5208 13.9042 17.7125 13.7125C17.9042 13.5208 18 13.2833 18 13C18 12.7167 17.9042 12.4792 17.7125 12.2875C17.5208 12.0958 17.2833 12 17 12C16.7167 12 16.4792 12.0958 16.2875 12.2875C16.0958 12.4792 16 12.7167 16 13C16 13.2833 16.0958 13.5208 16.2875 13.7125C16.4792 13.9042 16.7167 14 17 14ZM16 9H20.25L18 6H16V9Z"
                      fill="#006C49"
                    />
                  </svg>
                </div>
                <div className="flex justify-between items-center w-full">
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#003629] font-plusJakartaSans text-sm font-bold leading-5 w-fit tracking-[0.01em]">
                      Market Arrivals
                    </p>
                  </div>
                  <div className="flex py-0.5 px-1.5 flex-col items-start rounded bg-[#EEF4FF] w-fit">
                    <p className="text-[#6B3700] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      -12% Supply
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-[19.5px] w-full">
                    Physical truck and crate counts entering the market gate
                    indicate available physical spot supply before auctions
                    commence.
                  </p>
                </div>
                <div className="flex min-h-[18px] pt-5 flex-col justify-end items-start w-full h-[38px]">
                  <div className="flex pt-1 flex-col items-start w-full">
                    <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-full tracking-[0.04em]">
                      ✓ Gate weighbridge verified
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex p-4 flex-col items-start gap-2 rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-[230px]">
                <div className="flex justify-center items-center rounded-lg bg-[#E5EEFF] w-10 h-10">
                  <svg
                    width="18"
                    height="20"
                    viewBox="0 0 18 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="flex flex-col items-start w-fit "
                  >
                    <path
                      d="M2 20C1.45 20 0.979167 19.8042 0.5875 19.4125C0.195833 19.0208 0 18.55 0 18V4C0 3.45 0.195833 2.97917 0.5875 2.5875C0.979167 2.19583 1.45 2 2 2H3V0H5V2H13V0H15V2H16C16.55 2 17.0208 2.19583 17.4125 2.5875C17.8042 2.97917 18 3.45 18 4V18C18 18.55 17.8042 19.0208 17.4125 19.4125C17.0208 19.8042 16.55 20 16 20H2ZM2 18H16V8H2V18ZM2 6H16V4H2V6ZM2 6V4V6ZM9 12C8.71667 12 8.47917 11.9042 8.2875 11.7125C8.09583 11.5208 8 11.2833 8 11C8 10.7167 8.09583 10.4792 8.2875 10.2875C8.47917 10.0958 8.71667 10 9 10C9.28333 10 9.52083 10.0958 9.7125 10.2875C9.90417 10.4792 10 10.7167 10 11C10 11.2833 9.90417 11.5208 9.7125 11.7125C9.52083 11.9042 9.28333 12 9 12ZM5 12C4.71667 12 4.47917 11.9042 4.2875 11.7125C4.09583 11.5208 4 11.2833 4 11C4 10.7167 4.09583 10.4792 4.2875 10.2875C4.47917 10.0958 4.71667 10 5 10C5.28333 10 5.52083 10.0958 5.7125 10.2875C5.90417 10.4792 6 10.7167 6 11C6 11.2833 5.90417 11.5208 5.7125 11.7125C5.52083 11.9042 5.28333 12 5 12ZM13 12C12.7167 12 12.4792 11.9042 12.2875 11.7125C12.0958 11.5208 12 11.2833 12 11C12 10.7167 12.0958 10.4792 12.2875 10.2875C12.4792 10.0958 12.7167 10 13 10C13.2833 10 13.5208 10.0958 13.7125 10.2875C13.9042 10.4792 14 10.7167 14 11C14 11.2833 13.9042 11.5208 13.7125 11.7125C13.5208 11.9042 13.2833 12 13 12ZM9 16C8.71667 16 8.47917 15.9042 8.2875 15.7125C8.09583 15.5208 8 15.2833 8 15C8 14.7167 8.09583 14.4792 8.2875 14.2875C8.47917 14.0958 8.71667 14 9 14C9.28333 14 9.52083 14.0958 9.7125 14.2875C9.90417 14.4792 10 14.7167 10 15C10 15.2833 9.90417 15.5208 9.7125 15.7125C9.52083 15.9042 9.28333 16 9 16ZM5 16C4.71667 16 4.47917 15.9042 4.2875 15.7125C4.09583 15.5208 4 15.2833 4 15C4 14.7167 4.09583 14.4792 4.2875 14.2875C4.47917 14.0958 4.71667 14 5 14C5.28333 14 5.52083 14.0958 5.7125 14.2875C5.90417 14.4792 6 14.7167 6 15C6 15.2833 5.90417 15.5208 5.7125 15.7125C5.52083 15.9042 5.28333 16 5 16ZM13 16C12.7167 16 12.4792 15.9042 12.2875 15.7125C12.0958 15.5208 12 15.2833 12 15C12 14.7167 12.0958 14.4792 12.2875 14.2875C12.4792 14.0958 12.7167 14 13 14C13.2833 14 13.5208 14.0958 13.7125 14.2875C13.9042 14.4792 14 14.7167 14 15C14 15.2833 13.9042 15.5208 13.7125 15.7125C13.5208 15.9042 13.2833 16 13 16Z"
                      fill="#003629"
                    />
                  </svg>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#003629] font-plusJakartaSans text-sm font-bold leading-5 w-full tracking-[0.01em]">
                    Seasonal Patterns
                  </p>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-[19.5px] w-full">
                    Historical monsoon harvest windows, festive buying spikes
                    &#40;Diwali season&#41;, and lean production cycles across
                    the Deccan belt.
                  </p>
                </div>
                <div className="flex pt-1 flex-col items-start w-full">
                  <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-full tracking-[0.04em]">
                    ✓ 5-Year climatic baseline
                  </p>
                </div>
              </div>
              <div className="flex p-4 flex-col items-start gap-2 rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-[230px]">
                <div className="flex justify-center items-center rounded-lg bg-[#E5EEFF] w-10 h-10">
                  <svg
                    width="21"
                    height="20"
                    viewBox="0 0 21 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="flex flex-col items-start w-fit "
                  >
                    <path
                      d="M11 8L9.6 6.6L11.175 5H7V3H11.175L9.575 1.4L11 0L15 4L11 8ZM6 20C5.45 20 4.97917 19.8042 4.5875 19.4125C4.19583 19.0208 4 18.55 4 18C4 17.45 4.19583 16.9792 4.5875 16.5875C4.97917 16.1958 5.45 16 6 16C6.55 16 7.02083 16.1958 7.4125 16.5875C7.80417 16.9792 8 17.45 8 18C8 18.55 7.80417 19.0208 7.4125 19.4125C7.02083 19.8042 6.55 20 6 20ZM16 20C15.45 20 14.9792 19.8042 14.5875 19.4125C14.1958 19.0208 14 18.55 14 18C14 17.45 14.1958 16.9792 14.5875 16.5875C14.9792 16.1958 15.45 16 16 16C16.55 16 17.0208 16.1958 17.4125 16.5875C17.8042 16.9792 18 17.45 18 18C18 18.55 17.8042 19.0208 17.4125 19.4125C17.0208 19.8042 16.55 20 16 20ZM0 2V0H3.275L7.525 9H14.525L18.425 2H20.7L16.3 9.95C16.1167 10.2833 15.8708 10.5417 15.5625 10.725C15.2542 10.9083 14.9167 11 14.55 11H7.1L6 13H18V15H6C5.25 15 4.67917 14.675 4.2875 14.025C3.89583 13.375 3.88333 12.7167 4.25 12.05L5.6 9.6L2 2H0Z"
                      fill="#003629"
                    />
                  </svg>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#003629] font-plusJakartaSans text-sm font-bold leading-5 w-full tracking-[0.01em]">
                    Demand Signals
                  </p>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-[19.5px] w-full">
                    Aggregate procurement intent, buyer search frequencies, and
                    institutional forward purchase requests logged directly
                    inside CropSync.
                  </p>
                </div>
                <div className="flex pt-1 flex-col items-start w-full">
                  <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-full tracking-[0.04em]">
                    ✓ 142 Active institutional buyers
                  </p>
                </div>
              </div>
              <div className="flex p-4 flex-col items-start gap-2 rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-[230px]">
                <div className="flex justify-center items-center rounded-lg bg-[#E5EEFF] w-10 h-10">
                  <svg
                    width="14"
                    height="20"
                    viewBox="0 0 14 20"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="flex flex-col items-start w-fit "
                  >
                    <path
                      d="M7 20C5.23333 20 3.79167 19.7208 2.675 19.1625C1.55833 18.6042 1 17.8833 1 17C1 16.6 1.12083 16.2292 1.3625 15.8875C1.60417 15.5458 1.94167 15.25 2.375 15L3.95 16.475C3.8 16.5417 3.6375 16.6167 3.4625 16.7C3.2875 16.7833 3.15 16.8833 3.05 17C3.26667 17.2667 3.76667 17.5 4.55 17.7C5.33333 17.9 6.15 18 7 18C7.85 18 8.67083 17.9 9.4625 17.7C10.2542 17.5 10.7583 17.2667 10.975 17C10.8583 16.8667 10.7083 16.7583 10.525 16.675C10.3417 16.5917 10.1667 16.5167 10 16.45L11.55 14.95C12.0167 15.2167 12.375 15.5208 12.625 15.8625C12.875 16.2042 13 16.5833 13 17C13 17.8833 12.4417 18.6042 11.325 19.1625C10.2083 19.7208 8.76667 20 7 20ZM7.025 14.5C8.675 13.2833 9.91667 12.0625 10.75 10.8375C11.5833 9.6125 12 8.38333 12 7.15C12 5.45 11.4583 4.16667 10.375 3.3C9.29167 2.43333 8.16667 2 7 2C5.83333 2 4.70833 2.43333 3.625 3.3C2.54167 4.16667 2 5.45 2 7.15C2 8.26667 2.40833 9.42917 3.225 10.6375C4.04167 11.8458 5.30833 13.1333 7.025 14.5ZM7 17C4.65 15.2667 2.89583 13.5833 1.7375 11.95C0.579167 10.3167 0 8.71667 0 7.15C0 5.96667 0.2125 4.92917 0.6375 4.0375C1.0625 3.14583 1.60833 2.4 2.275 1.8C2.94167 1.2 3.69167 0.75 4.525 0.45C5.35833 0.15 6.18333 0 7 0C7.81667 0 8.64167 0.15 9.475 0.45C10.3083 0.75 11.0583 1.2 11.725 1.8C12.3917 2.4 12.9375 3.14583 13.3625 4.0375C13.7875 4.92917 14 5.96667 14 7.15C14 8.71667 13.4208 10.3167 12.2625 11.95C11.1042 13.5833 9.35 15.2667 7 17ZM7 9C7.55 9 8.02083 8.80417 8.4125 8.4125C8.80417 8.02083 9 7.55 9 7C9 6.45 8.80417 5.97917 8.4125 5.5875C8.02083 5.19583 7.55 5 7 5C6.45 5 5.97917 5.19583 5.5875 5.5875C5.19583 5.97917 5 6.45 5 7C5 7.55 5.19583 8.02083 5.5875 8.4125C5.97917 8.80417 6.45 9 7 9Z"
                      fill="#003629"
                    />
                  </svg>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#003629] font-plusJakartaSans text-sm font-bold leading-5 w-full tracking-[0.01em]">
                    Location &amp; Freight
                  </p>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-[19.5px] w-full">
                    Arbitrage spreads across neighboring state borders factored
                    against current commercial diesel freight rates per crate.
                  </p>
                </div>
                <div className="flex pt-1 flex-col items-start w-full">
                  <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-full tracking-[0.04em]">
                    ✓ Calibrated to Koyambedu
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex p-10 flex-col items-start rounded-xl border border-[#C0C9C3] bg-[#EEF4FF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full">
            <div className="schedule-layout inline-grid w-full relative">
              <div className="flex flex-col items-start gap-4 w-full absolute left-0 top-[57px]">
                <div className="flex flex-col items-start gap-1 w-full">
                  <div className="flex items-center gap-1 w-full">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex flex-col items-start w-fit "
                    >
                      <path
                        d="M3.75 11.25H4.875V9.75H6.375V8.625H4.875V7.125H3.75V8.625H2.25V9.75H3.75V11.25ZM7.5 10.6875H11.25V9.5625H7.5V10.6875ZM7.5 8.8125H11.25V7.6875H7.5V8.8125ZM8.325 5.9625L9.375 4.9125L10.425 5.9625L11.2125 5.175L10.1625 4.0875L11.2125 3.0375L10.425 2.25L9.375 3.3L8.325 2.25L7.5375 3.0375L8.5875 4.0875L7.5375 5.175L8.325 5.9625ZM2.4375 4.65H6.1875V3.525H2.4375V4.65ZM1.5 13.5C1.0875 13.5 0.734375 13.3531 0.440625 13.0594C0.146875 12.7656 0 12.4125 0 12V1.5C0 1.0875 0.146875 0.734375 0.440625 0.440625C0.734375 0.146875 1.0875 0 1.5 0H12C12.4125 0 12.7656 0.146875 13.0594 0.440625C13.3531 0.734375 13.5 1.0875 13.5 1.5V12C13.5 12.4125 13.3531 12.7656 13.0594 13.0594C12.7656 13.3531 12.4125 13.5 12 13.5H1.5ZM1.5 12H12V1.5H1.5V12ZM1.5 1.5V12V1.5Z"
                        fill="#006C49"
                      />
                    </svg>
                    <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      FARMER DECISION TOOL
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#003629] font-plusJakartaSans text-[22px] font-bold leading-7 w-full">
                      What could this mean for your harvest?
                    </p>
                  </div>
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#404945] font-plusJakartaSans text-sm leading-5 w-full">
                      Simulate total revenue realizations if you schedule your
                      harvest and mandi dispatch in 7 days versus harvesting
                      today.
                    </p>
                  </div>
                </div>
                <div className="flex pt-1 justify-center items-start gap-4 w-full">
                  <div className="flex flex-col items-start gap-1 w-full">
                    <div className="flex flex-col items-start w-full">
                      <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-full tracking-[0.04em]">
                        Selected Commodity
                      </p>
                    </div>
                    <div className="flex py-0 px-4 items-center rounded-lg border border-[#C0C9C3] bg-[#FFF] w-full h-11">
                      <p className="text-[#121C28] font-plusJakartaSans text-sm font-semibold leading-5 w-fit tracking-[0.01em]">
                        Tomato &#40;Hybrid Desi&#41;
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start gap-1 w-full">
                    <div className="flex flex-col items-start w-full">
                      <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-full tracking-[0.04em]">
                        Harvest Lot Volume
                      </p>
                    </div>
                    <div className="flex justify-center items-center w-full relative">
                      <div className="flex py-3 px-4 flex-col items-start rounded-lg border border-[#C0C9C3] bg-[#FFF] w-full h-11 overflow-hidden">
                        <div className="flex items-center w-full">
                          <div className="flex flex-col items-start w-full">
                            <div className="flex flex-col items-start w-full overflow-hidden">
                              <p className="text-[#121C28] font-plusJakartaSans text-sm font-semibold w-full tracking-[0.01em]">
                                5
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col items-start absolute right-3 top-[15px] w-fit">
                        <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                          Quintals &#40;500 kg&#41;
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex p-2 items-center gap-4 rounded-lg border border-[rgba(192,201,195,0.60)] bg-[#FFF] w-full">
                  <div className="flex items-center gap-1 w-fit">
                    <div className="rounded-full bg-[#707974] w-2.5 h-2.5"></div>
                    <div className="flex flex-col items-start w-fit">
                      <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-fit">
                        Today: ₹2,260&#x2F;q
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 w-fit">
                    <div className="rounded-full bg-[#006C49] w-2.5 h-2.5"></div>
                    <div className="flex flex-col items-start w-fit">
                      <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-fit">
                        Day 7 Target: ₹2,450&#x2F;q
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex p-6 flex-col items-start gap-4 rounded-xl border border-[rgba(0,108,73,0.30)] bg-[#FFF] w-full absolute left-[587px] top-1 relative">
                <div className="absolute rounded-xl bg-[rgba(255,255,255,0.00)] shadow-[04px6px-1pxrgba(0,0,0,0.10),02px4px-2pxrgba(0,0,0,0.10)] w-[547px] h-[328px]"></div>
                <div className="flex justify-center items-start gap-4 w-full">
                  <div className="flex p-4 flex-col justify-between items-start rounded-lg bg-[#F8F9FF] w-full">
                    <div className="flex flex-col items-start w-full">
                      <p className="text-[#404945] font-plusJakartaSans text-[11px] font-semibold leading-[14px] w-full tracking-[0.04em]">
                        VALUE IF SOLD TODAY
                      </p>
                    </div>
                    <div className="flex flex-col items-start w-full">
                      <p className="text-[#121C28] font-plusJakartaSans text-[28px] font-bold leading-8 w-full tracking-[-0.02em]">
                        ₹11,300
                      </p>
                    </div>
                    <div className="flex flex-col items-start w-full">
                      <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                        At ₹2,260 per quintal
                      </p>
                    </div>
                  </div>
                  <div className="flex p-4 flex-col justify-between items-start rounded-lg border border-[rgba(0,108,73,0.40)] bg-[#EEF4FF] w-full">
                    <div className="flex flex-col items-start w-full">
                      <p className="text-[#006C49] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-full tracking-[0.04em]">
                        ESTIMATED 7-DAY VALUE
                      </p>
                    </div>
                    <div className="flex flex-col items-start w-full">
                      <p className="text-[#003629] font-plusJakartaSans text-[28px] font-bold leading-8 w-full tracking-[-0.02em]">
                        ₹12,250
                      </p>
                    </div>
                    <div className="flex flex-col items-start w-full">
                      <p className="text-[#006C49] font-plusJakartaSans text-xs font-medium leading-4 w-full">
                        At ₹2,450 per quintal
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex p-4 justify-between items-center rounded-lg border border-[rgba(0,108,73,0.30)] bg-[rgba(108,248,187,0.20)] w-full">
                  <div className="flex items-center gap-2 w-fit">
                    <svg
                      width="24"
                      height="14"
                      viewBox="0 0 24 14"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex flex-col items-start w-fit "
                    >
                      <path
                        d="M1.63333 14L0 12.3667L8.63333 3.675L13.3 8.34167L19.3667 2.33333H16.3333V0H23.3333V7H21V3.96667L13.3 11.6667L8.63333 7L1.63333 14Z"
                        fill="#006C49"
                      />
                    </svg>
                    <div className="flex flex-col items-start w-fit">
                      <div className="flex flex-col items-start w-full">
                        <p className="text-[#00714D] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                          POTENTIAL GROSS GAIN
                        </p>
                      </div>
                      <div className="flex flex-col items-start w-full">
                        <p className="text-[#121C28] font-plusJakartaSans text-xs leading-4 w-fit">
                          By timing dispatch with the predicted supply
                          contraction
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#006C49] font-plusJakartaSans text-[28px] font-bold leading-8 w-fit tracking-[-0.02em]">
                      +₹950
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start gap-1 w-full">
                  <div className="flex items-start gap-1.5 w-full">
                    <svg
                      width="11"
                      height="16"
                      viewBox="0 0 11 16"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="flex pt-0.5 flex-col items-start w-fit "
                    >
                      <path
                        d="M4.63333 11.0333L8.4 7.26667L7.45 6.31667L4.63333 9.13333L3.23333 7.73333L2.28333 8.68333L4.63333 11.0333ZM5.33333 15.3333C3.78889 14.9444 2.51389 14.0583 1.50833 12.675C0.502778 11.2917 0 9.75556 0 8.06667V4L5.33333 2L10.6667 4V8.06667C10.6667 9.75556 10.1639 11.2917 9.15833 12.675C8.15278 14.0583 6.87778 14.9444 5.33333 15.3333ZM5.33333 13.9333C6.48889 13.5667 7.44444 12.8333 8.2 11.7333C8.95555 10.6333 9.33333 9.41111 9.33333 8.06667V4.91667L5.33333 3.41667L1.33333 4.91667V8.06667C1.33333 9.41111 1.71111 10.6333 2.46667 11.7333C3.22222 12.8333 4.17778 13.5667 5.33333 13.9333Z"
                        fill="#707974"
                      />
                    </svg>
                    <div className="flex pr-[29px] flex-col items-start w-fit">
                      <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-fit">
                        This is an estimate based on recent mandi signals and
                        modal averages. It is not a guaranteed sale price.
                        Factor in fruit shelf life before delaying harvest.
                      </p>
                    </div>
                  </div>
                  <div className="flex pt-1 items-center gap-2 w-full">
                    <button className="cursor-pointer text-nowrap flex pt-3.5 pr-0 pb-[15px] pl-0 flex-col justify-center items-center rounded-lg bg-[#003629] w-full h-11">
                      <p className="text-[#FFF] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.02em]">
                        Schedule Harvest Window
                      </p>
                    </button>
                    <button className="cursor-pointer text-nowrap flex pt-[13px] pr-4 pb-3.5 pl-4 flex-col justify-center items-center rounded-lg border border-[#C0C9C3] bg-[#EEF4FF] w-fit h-11">
                      <p className="text-[#121C28] font-plusJakartaSans text-xs font-semibold leading-4 w-fit tracking-[0.02em]">
                        Try 10 Quintals
                      </p>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex pt-4 flex-col items-start gap-4 w-full">
            <div className="flex justify-between items-end w-full">
              <div className="flex flex-col items-start w-fit">
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#003629] font-plusJakartaSans text-lg font-bold leading-6 w-fit">
                    Compare Nearby Mandis
                  </p>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#404945] font-plusJakartaSans text-sm leading-5 w-fit">
                    Prices differ across trading hubs. Evaluate regional margins
                    before booking transport.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1 w-fit">
                <div className="flex flex-col items-start w-fit">
                  <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                    Origin reference:
                  </p>
                </div>
                <div className="flex p-1 flex-col items-start rounded bg-[#DFE9FA] w-fit">
                  <p className="text-[#003629] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                    Salem Farm Gate
                  </p>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full overflow-hidden">
              <div className="flex flex-col items-start -space-y-px w-full overflow-hidden">
                <div className="flex justify-center items-start border-b border-b-[#C0C9C3] bg-[#EEF4FF] w-full">
                  <div className="flex py-4 px-6 flex-col items-start w-[321px]">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.05em]">
                      MANDI NAME
                    </p>
                  </div>
                  <div className="flex p-4 flex-col items-end w-[104px]">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.05em]">
                      DISTANCE
                    </p>
                  </div>
                  <div className="flex p-4 flex-col items-end w-[142px]">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.05em]">
                      CURRENT PRICE
                    </p>
                  </div>
                  <div className="flex p-4 flex-col items-end w-[154px]">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.05em]">
                      7-DAY FORECAST
                    </p>
                  </div>
                  <div className="flex p-4 flex-col items-end w-[167px]">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.05em]">
                      EXPECTED CHANGE
                    </p>
                  </div>
                  <div className="flex p-4 flex-col items-center w-[158px]">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.05em]">
                      TREND INDICATOR
                    </p>
                  </div>
                  <div className="flex py-4 px-6 flex-col items-end w-[168px]">
                    <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.05em]">
                      ACTION
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start -space-y-px w-full">
                  <div className="flex pl-6 justify-center items-center bg-[rgba(108,248,187,0.05)] w-full">
                    <div className="flex items-center gap-1 w-[273px]">
                      <svg
                        width="17"
                        height="16"
                        viewBox="0 0 17 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="flex flex-col items-start w-fit "
                      >
                        <path
                          d="M5.70833 12.3542L8.33333 10.7708L10.9583 12.375L10.2708 9.375L12.5833 7.375L9.54167 7.10417L8.33333 4.27083L7.125 7.08333L4.08333 7.35417L6.39583 9.375L5.70833 12.3542ZM3.1875 15.8333L4.54167 9.97917L0 6.04167L6 5.52083L8.33333 0L10.6667 5.52083L16.6667 6.04167L12.125 9.97917L13.4792 15.8333L8.33333 12.7292L3.1875 15.8333Z"
                          fill="#006C49"
                        />
                      </svg>
                      <div className="flex flex-col items-start w-fit">
                        <div className="flex flex-col items-start w-full">
                          <p className="text-[#003629] font-plusJakartaSans text-sm font-bold leading-5 w-fit tracking-[0.01em]">
                            Koyambedu Wholesale Market
                          </p>
                        </div>
                        <div className="flex flex-col items-start w-full">
                          <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-fit">
                            Chennai, Tamil Nadu &#40;Selected&#41;
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex pt-[26px] pr-4 pb-[27px] pl-10 flex-col items-end w-32">
                      <p className="text-[#121C28] font-plusJakartaSans text-xs font-semibold leading-4 w-fit tracking-[0.02em]">
                        18 km
                      </p>
                    </div>
                    <div className="flex pt-6 pr-4 pb-[25px] pl-4 flex-col items-end w-[142px]">
                      <p className="text-[#121C28] font-plusJakartaSans text-base font-bold leading-5 w-fit">
                        ₹2,260 &#x2F; q
                      </p>
                    </div>
                    <div className="flex pt-6 pr-4 pb-[25px] pl-4 flex-col items-end w-[154px]">
                      <p className="text-[#006C49] font-plusJakartaSans text-base font-bold leading-5 w-fit">
                        ₹2,450 &#x2F; q
                      </p>
                    </div>
                    <div className="flex pt-[26px] pr-4 pb-[27px] pl-4 flex-col items-end w-[167px]">
                      <p className="text-[#006C49] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.02em]">
                        +8.4%
                      </p>
                    </div>
                    <div className="flex pt-[27px] pr-4 pb-6 pl-4 flex-col items-center w-[158px]">
                      <button className="cursor-pointer text-nowrap flex py-0.5 px-1 justify-center items-center rounded-full bg-[rgba(108,248,187,0.40)] w-fit">
                        <p className="text-[#00714D] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                          Rising ↗
                        </p>
                      </button>
                    </div>
                    <div className="flex py-[22px] px-6 flex-col items-end w-[168px]">
                      <button className="cursor-pointer text-nowrap flex py-1.5 px-4 justify-center items-center rounded-lg bg-[#003629] w-fit">
                        <p className="text-[#FFF] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                          Active View
                        </p>
                      </button>
                    </div>
                  </div>
                  <div className="flex pl-6 justify-center items-center border-t border-t-[rgba(192,201,195,0.60)] w-full">
                    <div className="flex flex-col items-start w-[273px]">
                      <div className="flex flex-col items-start w-full">
                        <p className="text-[#121C28] font-plusJakartaSans text-sm font-semibold leading-5 w-full tracking-[0.01em]">
                          Madurai Central Mandi
                        </p>
                      </div>
                      <div className="flex flex-col items-start w-full">
                        <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                          Mattuthavani, Madurai
                        </p>
                      </div>
                    </div>
                    <div className="flex pt-[26px] pr-4 pb-[27px] pl-10 flex-col items-end w-32">
                      <p className="text-[#121C28] font-plusJakartaSans text-xs font-semibold leading-4 w-fit tracking-[0.02em]">
                        42 km
                      </p>
                    </div>
                    <div className="flex pt-6 pr-4 pb-[25px] pl-4 flex-col items-end w-[142px]">
                      <p className="text-[#121C28] font-plusJakartaSans text-base font-bold leading-5 w-fit">
                        ₹2,380 &#x2F; q
                      </p>
                    </div>
                    <div className="flex pt-6 pr-4 pb-[25px] pl-4 flex-col items-end w-[154px]">
                      <p className="text-[#006C49] font-plusJakartaSans text-base font-bold leading-5 w-fit">
                        ₹2,500 &#x2F; q
                      </p>
                    </div>
                    <div className="flex pt-[26px] pr-4 pb-[27px] pl-4 flex-col items-end w-[167px]">
                      <p className="text-[#006C49] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.02em]">
                        +5.0%
                      </p>
                    </div>
                    <div className="flex pt-[27px] pr-4 pb-6 pl-4 flex-col items-center w-[158px]">
                      <button className="cursor-pointer text-nowrap flex py-0.5 px-1 justify-center items-center rounded-full bg-[rgba(108,248,187,0.40)] w-fit">
                        <p className="text-[#00714D] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                          Rising ↗
                        </p>
                      </button>
                    </div>
                    <div className="flex py-[21px] px-6 flex-col items-end w-[168px]">
                      <button className="cursor-pointer text-nowrap flex py-1.5 px-4 justify-center items-center rounded-lg border border-[#C0C9C3] bg-[#E5EEFF] w-fit">
                        <p className="text-[#003629] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                          Compare
                        </p>
                      </button>
                    </div>
                  </div>
                  <div className="flex pl-6 justify-center items-center border-t border-t-[rgba(192,201,195,0.60)] w-full">
                    <div className="flex flex-col items-start w-[273px]">
                      <div className="flex flex-col items-start w-full">
                        <p className="text-[#121C28] font-plusJakartaSans text-sm font-semibold leading-5 w-full tracking-[0.01em]">
                          Dindigul Vegetable Terminal
                        </p>
                      </div>
                      <div className="flex flex-col items-start w-full">
                        <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                          Oddanchatram &#x2F; Dindigul
                        </p>
                      </div>
                    </div>
                    <div className="flex pt-[26px] pr-4 pb-[27px] pl-10 flex-col items-end w-32">
                      <p className="text-[#121C28] font-plusJakartaSans text-xs font-semibold leading-4 w-fit tracking-[0.02em]">
                        65 km
                      </p>
                    </div>
                    <div className="flex pt-6 pr-4 pb-[25px] pl-4 flex-col items-end w-[142px]">
                      <p className="text-[#121C28] font-plusJakartaSans text-base font-bold leading-5 w-fit">
                        ₹2,180 &#x2F; q
                      </p>
                    </div>
                    <div className="flex pt-6 pr-4 pb-[25px] pl-4 flex-col items-end w-[154px]">
                      <p className="text-[#121C28] font-plusJakartaSans text-base font-bold leading-5 w-fit">
                        ₹2,320 &#x2F; q
                      </p>
                    </div>
                    <div className="flex pt-[26px] pr-4 pb-[27px] pl-4 flex-col items-end w-[167px]">
                      <p className="text-[#006C49] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.02em]">
                        +6.4%
                      </p>
                    </div>
                    <div className="flex pt-[27px] pr-4 pb-6 pl-4 flex-col items-center w-[158px]">
                      <button className="cursor-pointer text-nowrap flex py-0.5 px-1 justify-center items-center rounded-full bg-[#DFE9FA] w-fit">
                        <p className="text-[#404945] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                          Stable ➔
                        </p>
                      </button>
                    </div>
                    <div className="flex py-[21px] px-6 flex-col items-end w-[168px]">
                      <button className="cursor-pointer text-nowrap flex py-1.5 px-4 justify-center items-center rounded-lg border border-[#C0C9C3] bg-[#E5EEFF] w-fit">
                        <p className="text-[#003629] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                          Compare
                        </p>
                      </button>
                    </div>
                  </div>
                  <div className="flex pl-6 justify-center items-center border-t border-t-[rgba(192,201,195,0.60)] w-full">
                    <div className="flex flex-col items-start w-[273px]">
                      <div className="flex flex-col items-start w-full">
                        <p className="text-[#121C28] font-plusJakartaSans text-sm font-semibold leading-5 w-full tracking-[0.01em]">
                          Salem APMC Yard
                        </p>
                      </div>
                      <div className="flex flex-col items-start w-full">
                        <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                          Shevapet, Salem
                        </p>
                      </div>
                    </div>
                    <div className="flex pt-[26px] pr-4 pb-[27px] pl-10 flex-col items-end w-32">
                      <p className="text-[#121C28] font-plusJakartaSans text-xs font-semibold leading-4 w-fit tracking-[0.02em]">
                        88 km
                      </p>
                    </div>
                    <div className="flex pt-6 pr-4 pb-[25px] pl-4 flex-col items-end w-[142px]">
                      <p className="text-[#121C28] font-plusJakartaSans text-base font-bold leading-5 w-fit">
                        ₹2,410 &#x2F; q
                      </p>
                    </div>
                    <div className="flex pt-6 pr-4 pb-[25px] pl-4 flex-col items-end w-[154px]">
                      <p className="text-[#6B3700] font-plusJakartaSans text-base font-bold leading-5 w-fit">
                        ₹2,390 &#x2F; q
                      </p>
                    </div>
                    <div className="flex pt-[26px] pr-4 pb-[27px] pl-4 flex-col items-end w-[167px]">
                      <p className="text-[#6B3700] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.02em]">
                        -0.8%
                      </p>
                    </div>
                    <div className="flex pt-[27px] pr-4 pb-6 pl-4 flex-col items-center w-[158px]">
                      <button className="cursor-pointer text-nowrap flex py-0.5 px-1 justify-center items-center rounded-full bg-[#E5EEFF] w-fit">
                        <p className="text-[#6B3700] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                          Slight Dip ↘
                        </p>
                      </button>
                    </div>
                    <div className="flex pt-[21px] pr-6 pb-5 pl-6 flex-col items-end w-[168px]">
                      <button className="cursor-pointer text-nowrap flex py-1.5 px-4 justify-center items-center rounded-lg border border-[#C0C9C3] bg-[#E5EEFF] w-fit">
                        <p className="text-[#003629] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                          Compare
                        </p>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex pt-4 flex-col items-start gap-4 w-full">
            <div className="flex flex-col items-start gap-1 w-full">
              <div className="flex flex-col items-start w-full">
                <p className="text-[#003629] font-plusJakartaSans text-lg font-bold leading-6 w-full">
                  How does CropSync predict prices?
                </p>
              </div>
              <div className="flex max-w-[768px] flex-col items-start w-[768px]">
                <p className="text-[#404945] font-plusJakartaSans text-sm leading-5 w-fit">
                  We combine real-world physical mandi telemetry with an
                  adaptive neural regression framework calibrated specifically
                  for perishable Indian crops.
                </p>
              </div>
            </div>
            <div className="flex justify-center items-start gap-2 w-full">
              <div className="flex p-4 flex-col items-start gap-1 rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full">
                <button className="cursor-pointer text-nowrap flex pt-2 pr-0 pb-[9px] pl-0 justify-center items-center rounded-full bg-[#003629] w-8 h-8">
                  <p className="text-[#FFF] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.02em]">
                    1
                  </p>
                </button>
                <div className="flex pt-1 flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#003629] font-plusJakartaSans text-xs font-bold leading-4 w-full tracking-[0.02em]">
                      Market Data
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                    Daily APMC bulletin ingestion &amp; spot gate transactions.
                  </p>
                </div>
              </div>
              <div className="flex p-4 flex-col items-start gap-1 rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full">
                <button className="cursor-pointer text-nowrap flex pt-2 pr-0 pb-[9px] pl-0 justify-center items-center rounded-full bg-[#003629] w-8 h-8">
                  <p className="text-[#FFF] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.02em]">
                    2
                  </p>
                </button>
                <div className="flex pt-1 flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#003629] font-plusJakartaSans text-xs font-bold leading-4 w-full tracking-[0.02em]">
                      Inflow Volumes
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                    Tonnage and vehicle counts tracking fresh supply velocity.
                  </p>
                </div>
              </div>
              <div className="flex p-4 flex-col items-start gap-1 rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full">
                <button className="cursor-pointer text-nowrap flex pt-2 pr-0 pb-[9px] pl-0 justify-center items-center rounded-full bg-[#003629] w-8 h-8">
                  <p className="text-[#FFF] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.02em]">
                    3
                  </p>
                </button>
                <div className="flex pt-1 flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#003629] font-plusJakartaSans text-xs font-bold leading-4 w-full tracking-[0.02em]">
                      Seasonal Patterns
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                    Cyclical multi-year weather, sowing acreage, and regional
                    events.
                  </p>
                </div>
              </div>
              <div className="flex p-4 flex-col items-start gap-1 rounded-xl border border-[rgba(0,108,73,0.40)] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full">
                <button className="cursor-pointer text-nowrap flex pt-2 pr-0 pb-[9px] pl-0 justify-center items-center rounded-full bg-[#006C49] w-8 h-8">
                  <p className="text-[#FFF] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.02em]">
                    4
                  </p>
                </button>
                <div className="flex pt-1 flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#006C49] font-plusJakartaSans text-xs font-bold leading-4 w-full tracking-[0.02em]">
                      AI Forecast Model
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                    Non-linear regression weighted by actual platform demand.
                  </p>
                </div>
              </div>
              <div className="flex p-4 flex-col items-start gap-1 rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full">
                <button className="cursor-pointer text-nowrap flex pt-2 pr-0 pb-[9px] pl-0 justify-center items-center rounded-full bg-[#003629] w-8 h-8">
                  <p className="text-[#FFF] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.02em]">
                    5
                  </p>
                </button>
                <div className="flex pt-1 flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#003629] font-plusJakartaSans text-xs font-bold leading-4 w-full tracking-[0.02em]">
                      Price Corridor
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                    Generates 85% confidence interval bounds, not flat guesses.
                  </p>
                </div>
              </div>
              <div className="flex p-4 flex-col items-start gap-1 rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full">
                <button className="cursor-pointer text-nowrap flex pt-2 pr-0 pb-[9px] pl-0 justify-center items-center rounded-full bg-[#003629] w-8 h-8">
                  <p className="text-[#FFF] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.02em]">
                    6
                  </p>
                </button>
                <div className="flex pt-1 flex-col items-start w-full">
                  <div className="flex flex-col items-start w-full">
                    <p className="text-[#003629] font-plusJakartaSans text-xs font-bold leading-4 w-full tracking-[0.02em]">
                      Farmer Decision
                    </p>
                  </div>
                </div>
                <div className="flex flex-col items-start w-full">
                  <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                    Empowers timing, freight routing, and price negotiation.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex p-4 items-start gap-4 rounded-xl border border-[#C0C9C3] bg-[#FFF] shadow-[01px2px0rgba(0,0,0,0.05)] w-full">
            <div className="flex p-1 justify-center items-center rounded-lg bg-[#E5EEFF] w-fit">
              <svg
                width="18"
                height="19"
                viewBox="0 0 18 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex flex-col items-start w-fit "
              >
                <path
                  d="M0 19V17H12V19H0ZM5.65 14.15L0 8.5L2.1 6.35L7.8 12L5.65 14.15ZM12 7.8L6.35 2.1L8.5 0L14.15 5.65L12 7.8ZM16.6 18L3.55 4.95L4.95 3.55L18 16.6L16.6 18Z"
                  fill="#707974"
                />
              </svg>
            </div>
            <div className="flex flex-col items-start gap-0.5 w-fit">
              <div className="flex flex-col items-start w-full">
                <p className="text-[#121C28] font-plusJakartaSans text-xs font-bold leading-4 w-fit tracking-[0.02em]">
                  CropSync Platform Operational Transparency Note
                </p>
              </div>
              <div className="flex flex-col items-start w-full">
                <p className="text-[#404945] font-plusJakartaSans text-xs leading-[19.5px] w-fit">
                  Price predictions are probabilistic econometric estimates, not
                  guaranteed terminal market prices. Actual realised prices at
                  mandis may vary due to spot weather events, unseasonal truck
                  delays, dynamic quality assays upon arrival, local APMC
                  auctioneer dynamics, and sudden regional regulatory policy
                  shifts.
                </p>
              </div>
            </div>
          </div>
          <div className="flex p-10 justify-between items-center rounded-xl bg-[#003629] shadow-[04px6px-1pxrgba(0,0,0,0.10),02px4px-2pxrgba(0,0,0,0.10)] w-full overflow-hidden relative">
            <div className="absolute -right-12 -bottom-12 rounded-full bg-[rgba(108,248,187,0.10)] w-64 h-64"></div>
            <div className="flex max-w-[672px] flex-col justify-center items-start gap-2 w-[672px] h-48">
              <div className="flex flex-col items-start w-[672px]">
                <p className="text-[#6FFBBE] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.05em]">
                  EMPOWERING 45,000+ TAMIL NADU &amp; KARNATAKA FARMERS
                </p>
              </div>
              <div className="flex flex-col items-start w-[672px]">
                <p className="text-[#FFF] font-plusJakartaSans text-[32px] font-bold leading-10 w-fit tracking-[-0.025em]">
                  Don’t just see today’s price. Understand tomorrow’s market.
                </p>
              </div>
              <div className="flex flex-col items-start w-[672px]">
                <p className="text-[#9ED1BD] font-plusJakartaSans text-sm leading-[22.75px] w-fit">
                  Take full control of your harvest schedule. Combine real-time
                  APMC arrivals, seasonal indicators, and predictive price bands
                  to secure the highest return for your produce.
                </p>
              </div>
              <div className="flex pt-1 justify-center items-start gap-4 w-[672px]">
                <div className="flex items-center gap-2 w-full">
                  <button className="cursor-pointer text-nowrap flex pt-[5px] pr-0 pb-1.5 pl-0 justify-center items-center rounded-full bg-[#6CF8BB] w-6 h-6">
                    <p className="text-[#00714D] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      1
                    </p>
                  </button>
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#FFF] font-plusJakartaSans text-xs font-semibold leading-4 w-fit tracking-[0.02em]">
                      Predict Future Trend
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 w-full">
                  <button className="cursor-pointer text-nowrap flex pt-[5px] pr-0 pb-1.5 pl-0 justify-center items-center rounded-full bg-[#6CF8BB] w-6 h-6">
                    <p className="text-[#00714D] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      2
                    </p>
                  </button>
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#FFF] font-plusJakartaSans text-xs font-semibold leading-4 w-fit tracking-[0.02em]">
                      Compare Across Hubs
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 w-full">
                  <button className="cursor-pointer text-nowrap flex pt-[5px] pr-0 pb-1.5 pl-0 justify-center items-center rounded-full bg-[#6CF8BB] w-6 h-6">
                    <p className="text-[#00714D] font-plusJakartaSans text-[11px] font-bold leading-[14px] w-fit tracking-[0.04em]">
                      3
                    </p>
                  </button>
                  <div className="flex flex-col items-start w-fit">
                    <p className="text-[#FFF] font-plusJakartaSans text-xs font-semibold leading-4 w-fit tracking-[0.02em]">
                      Decide Confidently
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 w-fit">
              <div className="flex py-0 px-6 justify-center items-center gap-1 rounded-lg bg-[#006C49] w-fit h-12 relative">
                <div className="absolute rounded-lg bg-[rgba(255,255,255,0.00)] shadow-[01px3px0rgba(0,0,0,0.10),01px2px-1pxrgba(0,0,0,0.10)] w-[215px] h-12"></div>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 15 15"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex flex-col items-center w-fit "
                >
                  <path
                    d="M13.8333 15L8.58333 9.75C8.16667 10.0833 7.6875 10.3472 7.14583 10.5417C6.60417 10.7361 6.02778 10.8333 5.41667 10.8333C3.90278 10.8333 2.62153 10.309 1.57292 9.26042C0.524305 8.21181 0 6.93056 0 5.41667C0 3.90278 0.524305 2.62153 1.57292 1.57292C2.62153 0.524305 3.90278 0 5.41667 0C6.93056 0 8.21181 0.524305 9.26042 1.57292C10.309 2.62153 10.8333 3.90278 10.8333 5.41667C10.8333 6.02778 10.7361 6.60417 10.5417 7.14583C10.3472 7.6875 10.0833 8.16667 9.75 8.58333L15 13.8333L13.8333 15ZM5.41667 9.16667C6.45833 9.16667 7.34375 8.80208 8.07292 8.07292C8.80208 7.34375 9.16667 6.45833 9.16667 5.41667C9.16667 4.375 8.80208 3.48958 8.07292 2.76042C7.34375 2.03125 6.45833 1.66667 5.41667 1.66667C4.375 1.66667 3.48958 2.03125 2.76042 2.76042C2.03125 3.48958 1.66667 4.375 1.66667 5.41667C1.66667 6.45833 2.03125 7.34375 2.76042 8.07292C3.48958 8.80208 4.375 9.16667 5.41667 9.16667Z"
                    fill="white"
                  />
                </svg>
                <div className="flex flex-col items-center w-fit">
                  <p className="text-[#FFF] font-plusJakartaSans text-sm font-bold leading-5 w-fit tracking-[0.01em]">
                    Predict Another Crop
                  </p>
                </div>
              </div>
              <button className="cursor-pointer text-nowrap flex py-0 px-6 justify-center items-center rounded-lg border border-[rgba(186,238,217,0.20)] bg-[#1B4D3E] w-fit h-12">
                <p className="text-[#FFF] font-plusJakartaSans text-sm font-semibold leading-5 w-fit tracking-[0.01em]">
                  Back to Marketplace
                </p>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex py-10 px-0 flex-col items-start border-t border-t-[#C0C9C3] bg-[#FFF] w-full">
        <div className="flex py-0 px-8 flex-col items-start w-full">
          <div className="flex pb-6 justify-center items-start gap-6 border-b border-b-[#C0C9C3] w-full">
            <div className="flex pb-5 flex-col items-start gap-2 w-full">
              <div className="flex items-center gap-2 w-full">
                <img
                  src="/CropsyncLogo.png"
                  className="max-w-[286px] w-6 h-6 overflow-hidden max-w-none"
                  alt="CropSync Logo"
                />
                <div className="flex flex-col items-start w-fit">
                  <p className="text-[#003629] font-plusJakartaSans text-lg font-bold leading-6 w-fit">
                    CropSync
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-start w-full">
                <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                  Precision agronomic intelligence and real-time mandi price
                  analytics engineered for Indian farm operators and commodity
                  aggregators.
                </p>
              </div>
            </div>
            <div className="flex flex-col items-start gap-1 w-full">
              <div className="flex flex-col items-start w-full">
                <p className="text-[#121C28] font-plusJakartaSans text-sm font-bold leading-5 w-full tracking-[0.01em]">
                  AgroIntelligence
                </p>
              </div>
              <div className="flex flex-col items-start w-full">
                <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                  Predictive Price Modelling
                </p>
              </div>
              <div className="flex flex-col items-start w-full">
                <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                  Real-Time Inflow Monitor
                </p>
              </div>
              <div className="flex flex-col items-start w-full">
                <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                  Assay &amp; Grade Verification
                </p>
              </div>
              <div className="flex flex-col items-start w-full">
                <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                  Cold Chain Dispatch
                </p>
              </div>
            </div>
            <div className="flex pb-1 flex-col items-start gap-1 w-full">
              <div className="flex flex-col items-start w-full">
                <p className="text-[#121C28] font-plusJakartaSans text-sm font-bold leading-5 w-full tracking-[0.01em]">
                  Support &amp; Helpline
                </p>
              </div>
              <div className="flex items-center gap-1 w-full">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="flex flex-col items-start w-fit "
                >
                  <path
                    d="M12.7125 13.5C11.15 13.5 9.60625 13.1594 8.08125 12.4781C6.55625 11.7969 5.16875 10.8313 3.91875 9.58125C2.66875 8.33125 1.70312 6.94375 1.02188 5.41875C0.340625 3.89375 0 2.35 0 0.7875C0 0.5625 0.075 0.375 0.225 0.225C0.375 0.075 0.5625 0 0.7875 0H3.825C4 0 4.15625 0.059375 4.29375 0.178125C4.43125 0.296875 4.5125 0.4375 4.5375 0.6L5.025 3.225C5.05 3.425 5.04375 3.59375 5.00625 3.73125C4.96875 3.86875 4.9 3.9875 4.8 4.0875L2.98125 5.925C3.23125 6.3875 3.52813 6.83437 3.87188 7.26562C4.21562 7.69688 4.59375 8.1125 5.00625 8.5125C5.39375 8.9 5.8 9.25937 6.225 9.59062C6.65 9.92188 7.1 10.225 7.575 10.5L9.3375 8.7375C9.45 8.625 9.59688 8.54062 9.77812 8.48438C9.95937 8.42813 10.1375 8.4125 10.3125 8.4375L12.9 8.9625C13.075 9.0125 13.2188 9.10312 13.3313 9.23438C13.4438 9.36563 13.5 9.5125 13.5 9.675V12.7125C13.5 12.9375 13.425 13.125 13.275 13.275C13.125 13.425 12.9375 13.5 12.7125 13.5ZM2.26875 4.5L3.50625 3.2625L3.1875 1.5H1.51875C1.58125 2.0125 1.66875 2.51875 1.78125 3.01875C1.89375 3.51875 2.05625 4.0125 2.26875 4.5ZM8.98125 11.2125C9.46875 11.425 9.96562 11.5938 10.4719 11.7188C10.9781 11.8438 11.4875 11.925 12 11.9625V10.3125L10.2375 9.95625L8.98125 11.2125Z"
                    fill="#006C49"
                  />
                </svg>
                <div className="flex flex-col items-start w-fit">
                  <p className="text-[#006C49] font-plusJakartaSans text-sm font-bold leading-5 w-fit tracking-[0.01em]">
                    Toll-Free: 1800-XXX-XXXX
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-start w-full">
                <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                  Dedicated agronomist consultation available Monday through
                  Saturday, 06:00 AM – 08:00 PM IST.
                </p>
              </div>
            </div>
            <div className="flex pb-7 flex-col items-start gap-1 w-full">
              <div className="flex flex-col items-start w-full">
                <p className="text-[#121C28] font-plusJakartaSans text-sm font-bold leading-5 w-full tracking-[0.01em]">
                  Mandi Coverage
                </p>
              </div>
              <div className="flex flex-col items-start w-full">
                <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-full">
                  Tracking 1,420+ APMC mandis across Tamil Nadu, Karnataka,
                  Andhra Pradesh, and Maharashtra with calibrated hourly trade
                  updates.
                </p>
              </div>
            </div>
          </div>
          <div className="flex pt-4 justify-between items-center w-full">
            <div className="flex pr-[39px] flex-col items-start w-fit">
              <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-fit">
                CropSync Platform Transparency Statement: Market prices are
                aggregated from authenticated state APMC feeds and spot gate
                transactions. All forecasts are computed via empirical yield
                algorithms.
              </p>
            </div>
            <div className="flex pr-[34px] flex-col items-start w-fit">
              <p className="text-[#404945] font-plusJakartaSans text-xs leading-4 w-fit">
                © 2025 CropSync AgroIntelligence Ltd. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
function PricePredictionResponsive(){const [crop,setCrop]=useState('Tomato (Hybrid Desi)'),[market,setMarket]=useState('Koyambedu, Chennai'),[grade,setGrade]=useState('Premium'),[day,setDay]=useState(0),[updated,setUpdated]=useState(false);const forecast=[['Today','₹2,260','Baseline'],['Tomorrow','₹2,300','+1.8%'],['Day 2','₹2,340','+3.5%'],['Day 3','₹2,385','+5.5%'],['Day 4','₹2,415','+6.9%'],['Day 5','₹2,440','+8.0%'],['Day 6','₹2,450','+8.4%']];return <main className="price-v3"><section className="price-v3-head"><p>AI-POWERED MARKET INTELLIGENCE</p><h1>Know where the price is heading before you sell.</h1><span>Plan your harvest using market signals and a simple 7-day estimate.</span></section><section className="price-v3-controls"><label>Commodity<select value={crop} onChange={e=>setCrop(e.target.value)}><option>Tomato (Hybrid Desi)</option><option>Onion (Red)</option><option>Carrot (Local)</option><option>Green Chilli</option></select></label><label>Market<select value={market} onChange={e=>setMarket(e.target.value)}><option>Koyambedu, Chennai</option><option>Uzhavar Sandhai, Coimbatore</option><option>Madurai Central Market</option><option>KR Market, Bengaluru</option></select></label><label>Grade<select value={grade} onChange={e=>setGrade(e.target.value)}><option>Premium</option><option>Standard</option><option>Mixed grade</option></select></label><button onClick={()=>setUpdated(true)}>{updated?'✓ Forecast updated':'Update forecast'}</button></section><section className="price-v3-stats">{[['Current price','₹2,260/q','Today'],['7-day estimate','₹2,450/q','↑ 8.4%'],['Confidence','84%','High'],['Expected range','₹2,350–₹2,520','85% interval']].map(x=><article><small>{x[0]}</small><b>{x[1]}</b><span>{x[2]}</span></article>)}</section><section className="price-v3-main"><article className="price-v3-chart"><header><div><h2>{crop} price trend</h2><p>{market} · {grade} grade</p></div><span>● Live demo model</span></header><div className="price-v3-graph"><svg viewBox="0 0 680 240"><path d="M18 202L104 187 180 196 256 158 332 138 408 116 480 126 536 90 596 52 662 20" fill="none" stroke="#185d42" strokeWidth="5" strokeLinecap="round"/><path d="M480 126L536 90 596 52 662 20" fill="none" stroke="#5caa68" strokeWidth="5" strokeDasharray="10 8"/><path d="M480 126L536 50 596 24 662 5 662 75 596 100 536 135 480 169Z" fill="#9ad58a55"/><line x1="480" x2="480" y1="10" y2="210" stroke="#1e704d" strokeDasharray="6 6"/></svg><div><i>₹2,000</i><i>₹2,200</i><i>₹2,400</i><i>₹2,600</i></div></div><footer>● Recorded price &nbsp; ╌ 7-day estimate &nbsp; ▰ expected range</footer></article><aside className="price-v3-insight"><small>MARKET SIGNAL</small><h2>Upward pressure</h2><b>+8.4%</b><p>Buyer demand is growing while arrivals are lower. Keep produce ready for the next market window.</p><div><span>Arrivals<strong>-12%</strong></span><span>Buyer interest<strong>+19%</strong></span><span>Best window<strong>Day 6</strong></span></div></aside></section><section className="price-v3-days"><h2>Daily forecast</h2><div>{forecast.map((x,i)=><button className={day===i?'selected':''} onClick={()=>setDay(i)}><small>{x[0]}</small><b>{x[1]}</b><span>{x[2]}</span></button>)}</div></section><section className="price-v3-action"><div><p>FARMER DECISION TOOL</p><h2>Plan the best harvest window.</h2><span>At the selected estimate, 5 quintals may be worth approximately ₹12,250.</span></div><button onClick={()=>setUpdated(true)}>Schedule harvest window</button></section></main>}
function PricePrediction(){const [activeDay,setActiveDay]=useState(0);const days=[['Today','₹2,260','Current baseline'],['Tomorrow','₹2,300','+1.8% expected'],['Day 2','₹2,340','+3.5% expected'],['Day 3','₹2,385','+5.5% expected'],['Day 4','₹2,415','+6.9% expected'],['Day 5','₹2,440','+8.0% expected'],['Day 6','₹2,450','+8.4% expected']];return <main className="price-v2"><section className="price-v2-head"><p>AI-POWERED MARKET INTELLIGENCE</p><h1>Know where the price is heading before you sell.</h1><span>Latest mandi signals, arrivals and buyer demand for better harvest decisions.</span></section><section className="price-v2-filters"><label>Commodity <button>Tomato (Hybrid Desi)⌄</button></label><label>Market <button>Koyambedu, Chennai⌄</button></label><label>Grade <button>Premium⌄</button></label><button className="price-v2-primary">Run forecast</button></section><section className="price-v2-stats">{[['CURRENT PRICE','₹2,260/q','Today'],['7-DAY FORECAST','₹2,450/q','↑ 8.4% likely'],['CONFIDENCE','84%','High confidence'],['FORECAST RANGE','₹2,350 – ₹2,520','85% range']].map(x=><article><small>{x[0]}</small><b>{x[1]}</b><em>{x[2]}</em></article>)}</section><section className="price-v2-grid"><article className="price-v2-chart"><div className="price-v2-title"><div><h2>Price Trend Trajectory</h2><p>Observed prices and projected 7-day market trend</p></div><span>● Live market model</span></div><div className="price-v2-graph"><div className="price-v2-y"><i>₹2,600</i><i>₹2,400</i><i>₹2,200</i><i>₹2,000</i></div><svg viewBox="0 0 680 250" aria-label="Price forecast chart"><path d="M32 202 L82 184 L132 194 L182 160 L232 150 L282 131 L332 140 L382 111 L432 118 L482 92 L532 65 L582 42 L632 24 L672 12" fill="none" stroke="#17704d" strokeWidth="5" strokeLinecap="round"/><path d="M432 118 L482 92 L532 65 L582 42 L632 24 L672 12" fill="none" stroke="#46a86d" strokeWidth="5" strokeDasharray="10 8" strokeLinecap="round"/><path d="M432 118 L482 72 L532 42 L582 22 L632 8 L672 4 L672 72 L632 85 L582 104 L532 126 L482 150 L432 168 Z" fill="#8dd6a930"/><line x1="432" y1="10" x2="432" y2="216" stroke="#1a774f" strokeDasharray="6 6"/><circle cx="432" cy="118" r="8" fill="#183f30"/><circle cx="672" cy="12" r="8" fill="#46a86d"/></svg><div className="price-v2-x"><i>04 Oct</i><i>08 Oct</i><i>12 Oct</i><i>Today</i><i>21 Oct</i><i>25 Oct</i></div></div><footer>● Historical price&nbsp;&nbsp;&nbsp; ╌ Projected forecast <button>Export data</button></footer></article><aside className="price-v2-insight"><span>LIVE MODEL</span><h2>CropSync insight</h2><p>Short-term upward pressure detected. Lower arrivals and rising wholesale demand are expected to support tomato prices this week.</p><div className="price-v2-mini"><b>Trajectory<strong>Rising ↗</strong></b><b>Forecast window<strong>7 days</strong></b><b>Mandi inflow<strong>-12% volume</strong></b><b>Buyer demand<strong>+19% high</strong></b></div><button>Subscribe to market alerts</button></aside></section><section className="price-v2-days"><div><h2>7-Day Daily Forecast</h2><p>Choose a day to review the expected modal price.</p></div><section>{days.map((d,i)=><button onClick={()=>setActiveDay(i)} className={activeDay===i?'selected':''}><small>{d[0]}</small><b>{d[1]}</b><span>{d[2]}</span></button>)}</section></section><section className="price-v2-tools"><h2>What influences the forecast?</h2><div>{[['1','Mandi arrivals','Daily APMC supply trends'],['2','Inflow volumes','Fresh supply velocity'],['3','Seasonal pattern','Weather and harvest window'],['4','Buyer demand','Consumer and wholesale orders']].map(x=><article><b>{x[0]}</b><strong>{x[1]}</strong><p>{x[2]}</p></article>)}</div></section><section className="price-v2-schedule"><div><p>FARMER DECISION TOOL</p><h2>What could this mean for your harvest?</h2><span>Compare the estimated value of selling today with selling after the forecasted price movement.</span><div className="price-v2-inputs"><label>Commodity<button>Tomato (Hybrid Desi)</button></label><label>Harvest volume<button>5 Quintals (500 kg)</button></label></div><div className="price-v2-note">Today: ₹2,260/q &nbsp; • &nbsp; Day 7 target: ₹2,450/q</div></div><aside><div><small>VALUE IF SOLD TODAY</small><b>₹11,300</b><span>At ₹2,260 per quintal</span></div><div><small>ESTIMATED 7-DAY VALUE</small><b>₹12,250</b><span>At ₹2,450 per quintal</span></div><section><strong>Potential gross gain</strong><b>+₹950</b></section><button className="price-v2-primary">Schedule harvest window</button></aside></section></main>}
function Demand(){return <DemandPrediction/>}
function DemandPrediction(){const [commodity,setCommodity]=useState('Tomato');const [period,setPeriod]=useState('7 days');const [region,setRegion]=useState('Chennai');const [alert,setAlert]=useState(false);const periodPoints=period==='30 days'?[26,30,34,32,38,43,40,47,54,52,60,64]:period==='14 days'?[30,36,34,42,45,50,47,55,62,66]:[36,42,39,50,58,63,72];const labels=period==='7 days'?['Mon','Tue','Wed','Thu','Fri','Sat','Sun']:period==='14 days'?['Day 1','Day 3','Day 5','Day 7','Day 9','Day 11','Day 14']:['Week 1','Week 1','Week 2','Week 2','Week 3','Week 3','Week 4','Week 4','Week 5','Week 5','Week 6','Week 6'];const forecast=[['Today','1,280','Baseline'],['Tomorrow','1,410','+10%'],['Day 2','1,520','+19%'],['Day 3','1,610','+26%'],['Day 4','1,730','+35%'],['Day 5','1,820','+42%'],['Day 6','1,870','+46%']];return <main className="demand-v2"><section className="demand-v2-head"><div><p>DEMAND INTELLIGENCE</p><h1>Plan your harvest around real buyer demand.</h1><span>See where interest is growing before you list, harvest or book delivery.</span></div><button onClick={()=>setAlert(!alert)} className={alert?'active':''}>{alert?'✓ Demand alert active':'Set demand alert'}</button></section><section className="demand-v2-controls"><label>Crop<select value={commodity} onChange={e=>setCommodity(e.target.value)}><option>Tomato</option><option>Onion</option><option>Carrot</option><option>Green Chilli</option></select></label><label>City / market<select value={region} onChange={e=>setRegion(e.target.value)}><option>Chennai</option><option>Coimbatore</option><option>Madurai</option><option>Tiruchirappalli</option></select></label><div className="demand-v2-tabs">{['7 days','14 days','30 days'].map(x=><button onClick={()=>setPeriod(x)} className={period===x?'selected':''}>{x}</button>)}</div><button className="demand-v2-primary">Update view</button></section><section className="demand-v2-metrics">{[['DEMAND SCORE','82/100','High buyer interest'],['EXPECTED ORDERS','1,870 kg','Next 7 days'],['WEEKLY CHANGE','+18.6%','Compared with last week'],['FORECAST CONFIDENCE','86%','Strong signal']].map(x=><article><small>{x[0]}</small><b>{x[1]}</b><span>{x[2]}</span></article>)}</section><section className="demand-v2-main"><article className="demand-v2-chart"><header><div><h2>{commodity} demand trend · {region}</h2><p>Buyer orders: recorded history and expected demand.</p></div><span>● Updated today</span></header><div className="demand-v2-graph"><div className="demand-v2-axis"><i>2k kg</i><i>1.5k</i><i>1k</i><i>500</i></div><svg viewBox="0 0 700 245" aria-label="Demand trend chart"><path d="M15 213 L105 188 L195 198 L285 160 L375 128 L465 108 L555 68" fill="none" stroke="#195c42" strokeWidth="5" strokeLinecap="round"/><path d="M555 68 L605 53 L650 36 L690 18" fill="none" stroke="#63a859" strokeWidth="5" strokeDasharray="9 8" strokeLinecap="round"/><path d="M555 68 L605 26 L650 10 L690 4 L690 73 L650 91 L605 108 L555 126 Z" fill="#9ed27e55"/><line x1="555" x2="555" y1="12" y2="215" stroke="#276d4d" strokeDasharray="6 6"/><circle cx="555" cy="68" r="8" fill="#195c42"/><circle cx="690" cy="18" r="8" fill="#63a859"/></svg><div className="demand-v2-labels">{labels.map(x=><i>{x}</i>)}</div></div><footer><span>● Recorded buyer orders &nbsp; ╌ Demand forecast &nbsp; ▰ Confidence range</span><button>Export report</button></footer></article><aside className="demand-v2-signal"><small>MARKET SIGNAL</small><h2>Demand is rising</h2><b>+18.6% <span>vs. last week</span></b><p>Weekend household orders and restaurant buying are increasing in {region}. Keep stock ready for Friday through Sunday.</p><div><span>Buyer searches<strong>+24%</strong></span><span>Saved baskets<strong>+17%</strong></span><span>Local supply<strong>-8%</strong></span></div><button onClick={()=>setAlert(!alert)}>{alert?'Alerts enabled':'Notify me if demand changes'}</button></aside></section><section className="demand-v2-forecast"><div><h2>Expected daily demand</h2><p>Tap a day to see its forecast.</p></div><section>{forecast.map((x,i)=><button className={i===4?'recommended':''}><small>{x[0]}</small><b>{x[1]} kg</b><span>{x[2]}</span>{i===4&&<em>Best day</em>}</button>)}</section></section><section className="demand-v2-layout"><article className="demand-v2-regions"><header><div><h2>Demand by nearby city</h2><p>Compare local buyer interest before you decide where to list.</p></div><button>View all cities →</button></header>{[['Chennai','High','1,870 kg','+18%'],['Coimbatore','Rising','1,610 kg','+13%'],['Madurai','Stable','1,230 kg','+4%'],['Tiruchirappalli','Moderate','980 kg','-2%']].map(x=><div className={x[0]===region?'focus':''}><strong>{x[0]}</strong><span className={'tag '+x[1].toLowerCase()}>{x[1]}</span><b>{x[2]}</b><em>{x[3]}</em><button>Details</button></div>)}</article><article className="demand-v2-drivers"><h2>What is moving demand?</h2>{[['🛒','Buyer activity','More saved baskets and repeat orders'],['☀️','Weather pattern','Warm conditions favour fresh vegetables'],['📦','Available supply','Local listed supply is lower this week'],['📅','Seasonal timing','Weekend and festival buying is ahead']].map(x=><div><i>{x[0]}</i><span><b>{x[1]}</b><small>{x[2]}</small></span></div>)}</article></section><section className="demand-v2-plan"><div><p>FARMER ACTION PLAN</p><h2>Turn demand signals into a simple plan.</h2><span>These recommendations are demo planning guidance, not a guaranteed sale outcome.</span></div><ol><li><b>List 20–30 kg</b><span>Demand is strong for {commodity} in {region}.</span></li><li><b>Prepare for Friday</b><span>Forecast shows the highest expected buyer activity.</span></li><li><b>Keep 10% backup stock</b><span>Confidence range suggests demand can change.</span></li></ol><button className="demand-v2-primary">Create selling plan →</button></section><section className="demand-v2-footnote">Demo forecast for a prototype. A production version can combine CropSync order activity with Agmarknet-style mandi arrivals and prices, weather and seasonal indicators.</section></main>}
function About(){return <main className="about-v2"><section className="about-v2-hero"><p>ABOUT CROPSYNC</p><h1>A simple link between farmers, markets and families.</h1><span>CropSync is a prototype platform that helps farmers make better selling decisions and helps consumers buy fresh produce with clear information.</span></section><section className="about-v2-grid"><article><h2>Why CropSync</h2><p>Farmers often need timely information about mandi prices, buyer interest and nearby selling options. Consumers need fresh produce, fair pricing and confidence about where their food comes from.</p><p>CropSync brings these needs together in one place.</p></article><article><h2>Who it supports</h2><ul><li><b>Farmers:</b> view price and demand signals before planning harvest and listing produce.</li><li><b>Consumers:</b> find nearby produce, compare details and place direct orders.</li><li><b>Farmer groups:</b> coordinate collection, quality checks and delivery planning.</li></ul></article></section><section className="about-v2-flow"><h2>How the platform works</h2><div><article><b>1</b><h3>Farmer lists produce</h3><p>Add crop, quantity, harvest date and pickup location.</p></article><article><b>2</b><h3>Market signals are shown</h3><p>Price, arrival and buyer-demand indicators support better timing.</p></article><article><b>3</b><h3>Consumer places an order</h3><p>Product details, farm distance and pricing are visible before checkout.</p></article><article><b>4</b><h3>Produce is delivered</h3><p>Orders are grouped for collection, packing and local delivery.</p></article></div></section><section className="about-v2-data"><div><h2>Information used in the prototype</h2><p>CropSync is designed to use daily mandi price and arrival records, platform buyer activity, crop availability and seasonal signals. Forecasts are planning aids, not guaranteed sale prices.</p></div><ul><li>Commodity and market price trends</li><li>Arrival and supply indicators</li><li>Buyer searches, saved baskets and orders</li><li>Farm distance, harvest and batch details</li></ul></section><section className="about-v2-scope"><h2>Prototype scope</h2><p>This frontend demonstrates the farmer and consumer experience. The figures, forecasts and order information shown in the screens are sample data for demonstration.</p></section></main>}
function Auth({signup,done,go}){let[r,setR]=useState('consumer');return <main className="auth-page"><section className="auth"><p className="eyebrow">CROPSYNC ACCOUNT</p><h1>{signup?'Create account':'Welcome back'}</h1><p>{signup?'Join as a farmer or consumer.':'Sign in to your workspace.'}</p><div className="role-tabs"><button className={r==='consumer'?'selected':''} onClick={()=>setR('consumer')}>🛒 Consumer</button><button className={r==='farmer'?'selected':''} onClick={()=>setR('farmer')}>🌱 Farmer</button></div>{signup&&<label>Full name<input placeholder="Your full name"/></label>}<label>{r==='farmer'?'Mobile number':'Email address'}<input placeholder={r==='farmer'?'10-digit mobile number':'you@example.com'}/></label>{signup&&r==='farmer'&&<><label>Farm / FPO name<input placeholder="Your farm name"/></label><label>Village and district<input placeholder="Pollachi, Coimbatore, Tamil Nadu"/></label></>}<label>Password<input type="password" placeholder="Enter your password"/></label><button className="primary full" onClick={()=>done(r)}>{signup?'Create account':'Sign in'} →</button><p className="switch">{signup?'Already have an account?':'New to CropSync?'} <button onClick={()=>go(signup?'signin':'signup')}>{signup?'Sign in':'Create account'}</button></p></section></main>}
function Dash({farmer,go}){let action=farmer?'List new produce':'Shop fresh produce';return <main className="page"><p className="eyebrow">{farmer?'FARMER':'CONSUMER'} DASHBOARD</p><h1>{farmer?'Good morning, Selvi':'Welcome back, Karthik'}</h1><div className="dash-cards">{farmer?<><Metric a="Today's sales" b="₹8,420" c="↑ 18% from yesterday"/><Metric a="Active orders" b="17" c="6 need packing"/><Metric a="Fair price index" b="92/100" c="Excellent market position"/></>:<><Metric a="Saved this month" b="₹684" c="Compared with market prices"/><Metric a="Orders delivered" b="12" c="All on time"/><Metric a="Farmers supported" b="8" c="Across Tamil Nadu"/></>}</div><div className="dash-grid"><section className="panel"><p className="eyebrow">TODAY'S PRIORITY</p><h2>{farmer?'Your market action':'Your next delivery'}</h2><p>{farmer?'Tomato demand is trending upward. Consider listing 20–30 kg for Friday delivery.':'Fresh vegetables from Green Valley Farm are scheduled to arrive today, 4–6 PM.'}</p><button className="primary" onClick={()=>go(farmer?'prices':'marketplace')}>{farmer?'Explore price forecast':'Track or shop'} →</button></section><section className="panel"><p className="eyebrow">QUICK ACTIONS</p><button className="action" onClick={()=>go('marketplace')}>{action}<span>→</span></button><button className="action" onClick={()=>go(farmer?'demand':'prices')}>{farmer?'View demand forecast':'Compare market prices'}<span>→</span></button><button className="action" onClick={()=>go('about')}>How CropSync works<span>→</span></button></section></div></main>};let Metric=({a,b,c})=><article className="metric"><p>{a}</p><b>{b}</b><small>{c}</small></article>;
function MobileHeader({page,go,cartCount,user,onLogout}){const [open,setOpen]=useState(false);const navigate=x=>{setOpen(false);go(x)};return <header className="header responsive-header"><div className="header-inner"><button className="brand" onClick={()=>navigate('home')}><span className="brand-mark">↗</span>Crop<span>Sync</span></button><button className="mobile-menu-toggle" aria-label="Open menu" aria-expanded={open} onClick={()=>setOpen(!open)}><i></i><i></i><i></i></button><div className={open?'mobile-menu open':'mobile-menu'}><nav>{['Home','Marketplace','Prices','Demand','About'].map(x=><button key={x} className={page===x.toLowerCase()?'active':''} onClick={()=>navigate(x.toLowerCase())}>{x}</button>)}</nav><div className="mobile-menu-actions"><button onClick={()=>navigate('cart')}>🛒 Basket <b>{cartCount}</b></button>{user?<><button onClick={()=>navigate(user)}>My dashboard</button><button onClick={onLogout}>Logout</button></>:<><button onClick={()=>navigate('consumer')}>My Account</button><button onClick={()=>navigate('signin')}>Sign in</button><button className="login" onClick={()=>navigate('signup')}>Create account</button></>}</div></div><div className="desktop-header"><nav>{['Home','Marketplace','Prices','Demand','About'].map(x=><button key={x} className={page===x.toLowerCase()?'active':''} onClick={()=>go(x.toLowerCase())}>{x}</button>)}</nav><div className="header-actions"><button className="cart-btn" onClick={()=>go('cart')}>🛒<b>{cartCount}</b></button>{user?<><button className="login" onClick={()=>go(user)}>My dashboard</button><button className="logout-button" onClick={onLogout}>Logout</button></>:<><button className={page==='consumer'?'text-btn active':'text-btn'} onClick={()=>go('consumer')}>My Account</button><button className="text-btn" onClick={()=>go('signin')}>Sign in</button><button className="login" onClick={()=>go('signup')}>Create account</button></>}</div></div></div></header>}
function ResponsiveApp(){const [page,setPage]=useState('home'),[cart,setCart]=useState([]),[user,setUser]=useState(null),[selectedProductId,setSelectedProductId]=useState(null),[wishlist,setWishlist]=useState(['organic-tomatoes','fresh-carrots','daily-sabzi-box']),[orders,setOrders]=useState(INITIAL_CONSUMER_ORDERS),[pincode,setPincode]=useState('600001'),[toast,setToast]=useState(''),[marketPreset,setMarketPreset]=useState(null);const showToast=msg=>{setToast(msg);clearTimeout(window.__csToastTimer);window.__csToastTimer=setTimeout(()=>setToast(''),2800)};const go=x=>{if(x==='marketplace'){setSelectedProductId(null);setMarketPreset({nonce:Date.now()})}setPage(x);scrollTo(0,0)};const goMarketplace=(preset={})=>{setSelectedProductId(null);setMarketPreset({...preset,nonce:Date.now()});setPage('marketplace');scrollTo(0,0)};const addProduct=(product,variantIdx=0,qty=1)=>{const {variant,price,mrp}=getVariantPricing(product,variantIdx),key=`${product.id}__${variant.label}`;setCart(prev=>{const ex=prev.find(i=>i.key===key);return ex?prev.map(i=>i.key===key?{...i,qty:i.qty+qty}:i):[...prev,{key,id:product.id,name:product.name,variantLabel:variant.label,farm:product.farm,price,mrp,image:product.image,distanceLabel:product.distanceLabel,qty}]});showToast(`Added ${qty} × ${product.name}`)};const updateQty=(key,nextQty)=>setCart(prev=>nextQty<=0?prev.filter(i=>i.key!==key):prev.map(i=>i.key===key?{...i,qty:nextQty}:i));const openProductById=id=>{setSelectedProductId(id);setPage('marketplace');scrollTo(0,0)};const toggleWishlist=id=>setWishlist(prev=>{const exists=prev.includes(id);showToast(exists?'Removed from wishlist':'Saved to wishlist');return exists?prev.filter(x=>x!==id):[...prev,id]});const cartCount=cart.reduce((sum,item)=>sum+(item.qty||1),0);const logout=()=>{setUser(null);go('home');showToast('Signed out')};return <><MobileHeader page={page} go={go} cartCount={cartCount} user={user} onLogout={logout}/>{toast&&<div className="toast" role="status">{toast}<button onClick={()=>setToast('')} aria-label="Dismiss">×</button></div>}{page==='home'&&<HomePage go={go} goMarketplace={goMarketplace} openProductById={openProductById} cart={cart} onAddProduct={addProduct} onUpdateQty={updateQty} wishlist={wishlist} toggleWishlist={toggleWishlist}/>} {page==='marketplace'&&<Marketplace cart={cart} setCart={setCart} go={go} selectedProductId={selectedProductId} setSelectedProductId={setSelectedProductId} wishlist={wishlist} toggleWishlist={toggleWishlist} pincode={pincode} setPincode={setPincode} showToast={showToast} marketPreset={marketPreset}/>} {page==='prices'&&<PricesForecast showToast={showToast} go={go} goMarketplace={goMarketplace}/>}{page==='demand'&&<Demand/>}{page==='about'&&<About/>}{['signin','signup'].includes(page)&&<Auth signup={page==='signup'} done={role=>{setUser(role);go(role)}} go={go}/>} {page==='consumer'&&<ConsumerDashboard go={go} goMarketplace={goMarketplace} cart={cart} wishlist={wishlist} toggleWishlist={toggleWishlist} pincode={pincode} setPincode={setPincode} addProduct={addProduct} openProductById={openProductById} showToast={showToast} orders={orders} setOrders={setOrders}/>} {page==='farmer'&&<Dash farmer go={go}/>} {page==='cart'&&<MarketplaceCart cart={cart} setCart={setCart} go={go} pincode={pincode} showToast={showToast} onOrderCreated={newOrder=>setOrders(prev=>[newOrder,...prev])}/>}<AppFooter go={go}/></>}
createRoot(document.getElementById('root')).render(<ResponsiveApp/>);
