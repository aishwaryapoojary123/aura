const allProducts = [
    { id:1,  name:"Regal Embroidered Anarkali",  category:"Dresses",        price:345, size:["S","M","L"],      image:"https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80" },
    { id:2,  name:"Silk Fusion Evening Maxi",    category:"Dresses",        price:285, size:["S","M"],          image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80" },
    { id:3,  name:"Royal Velvet Gala Lehenga",   category:"Dresses",        price:890, size:["M","L"],          image:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&q=80" },
    { id:4,  name:"Banarasi Silk Cocktail Gown", category:"Dresses",        price:420, size:["S","M","L"],      image:"https://images.unsplash.com/photo-1475180098004-ca77a66827be?w=600&q=80" },
    { id:5,  name:"Heritage Zardosi Gown",       category:"Dresses",        price:560, size:["M","L"],          image:"https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=600&q=80" },
    { id:6,  name:"Floral Motif Resort Dress",   category:"Dresses",        price:195, size:["XS","S","M"],     image:"https://images.unsplash.com/photo-1609132718484-cc90df3417f8?w=600&q=80" },
    { id:7,  name:"Modern Ethnic Slip Dress",    category:"Dresses",        price:175, size:["S","M"],          image:"https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&q=80" },
    { id:8,  name:"Ivory Chiffon Party Gown",    category:"Dresses",        price:310, size:["S","M","L"],      image:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80" },

    { id:9,  name:"Royal Silk Embroidered Kurta",category:"Tops",           price:145, size:["S","M","L","XL"], image:"https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&q=80" },
    { id:10, name:"Ivory Chikankari Blouse",     category:"Tops",           price:130, size:["S","M","L"],      image:"https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80" },
    { id:11, name:"Modern Indo-Western Wrap Top",category:"Tops",           price:110, size:["XS","S","M"],     image:"https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80" },
    { id:12, name:"Saffron Hand-Woven Tunic",    category:"Tops",           price:95,  size:["M","L","XL"],     image:"https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80" },
    { id:13, name:"Hand-Painted Silk Shirt",     category:"Tops",           price:165, size:["S","M","L"],      image:"https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80" },
    { id:14, name:"Ethnic Motif Party Blouse",   category:"Tops",           price:120, size:["S","M"],          image:"https://images.unsplash.com/photo-1487222444059-6b7bf22e8059?w=600&q=80" },
    { id:15, name:"Designer Peplum Ethnic Top",  category:"Tops",           price:155, size:["S","M","L"],      image:"https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=600&q=80" },
    { id:16, name:"Minimalist Khadi Kurta",      category:"Tops",           price:85,  size:["M","L","XL"],     image:"https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&q=80" },

    { id:17, name:"Gold Finish Zari Trousers",   category:"Bottoms",        price:175, size:["S","M","L"],      image:"https://images.unsplash.com/photo-1583496661160-fb5218eba4f2?w=600&q=80" },
    { id:18, name:"Embroidered Festive Skirt",   category:"Bottoms",        price:210, size:["M","L"],          image:"https://images.unsplash.com/photo-1559827291-72ee739d0d9a?w=600&q=80" },
    { id:19, name:"Heritage Draped Dhoti Pants", category:"Bottoms",        price:145, size:["S","M","L"],      image:"https://images.unsplash.com/photo-1485462537746-965f33f7f6a7?w=600&q=80" },
    { id:20, name:"Artisan Denim Fusion",        category:"Bottoms",        price:165, size:["S","M","L"],      image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&q=80" },
    { id:21, name:"Silk Palazzo Lounge Set",     category:"Bottoms",        price:195, size:["XS","S","M"],     image:"https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=600&q=80" },
    { id:22, name:"Brocade Print Wrap Skirt",    category:"Bottoms",        price:185, size:["M","L","XL"],     image:"https://images.unsplash.com/photo-1594938384824-022767a58e17?w=600&q=80" },
    { id:23, name:"Chanderi Silk Trousers",      category:"Bottoms",        price:135, size:["S","M"],          image:"https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=600&q=80" },

    { id:24, name:"Regal Pashmina Wool Coat",    category:"Other Clothing", price:345, size:["S","M","L"],      image:"https://images.unsplash.com/photo-1539533018408-ea9a9f24c3e8?w=600&q=80" },
    { id:25, name:"Kashmir Silk Knit Wrap",      category:"Other Clothing", price:220, size:["One Size"],       image:"https://images.unsplash.com/photo-1521341957697-b93449760f30?w=600&q=80" },
    { id:26, name:"Artisan Leather Tote Bag",    category:"Other Clothing", price:280, size:["One Size"],       image:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80" },
    { id:27, name:"Tailored Ethnic Silk Blazer", category:"Other Clothing", price:285, size:["M","L","XL"],     image:"https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&q=80" },
    { id:28, name:"Premium Pashmina Shawl",      category:"Other Clothing", price:720, size:["One Size"],       image:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80" },
    { id:29, name:"Corporate Ethnic Power Suit", category:"Other Clothing", price:950, size:["S","M","L"],      image:"https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80" },
    { id:30, name:"Handcrafted Zari Footwear",   category:"Other Clothing", price:210, size:["38","39","40"],   image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80" }
];

let filteredProducts=[...allProducts],currentPage=1;
const itemsPerPage=6;

document.addEventListener('DOMContentLoaded',()=>{
    const G=document.getElementById('product-grid');
    const R=document.getElementById('results-count');
    const C=document.querySelectorAll('.category-filter');
    const SZ=document.querySelectorAll('.size-filter');
    const pMin=document.getElementById('price-min');
    const pMax=document.getElementById('price-max');
    const pApply=document.getElementById('price-apply');
    const sort=document.getElementById('sort-select');
    const PAG=document.getElementById('pagination-container');
    let cat='All',sz=null;

    const fb=document.getElementById('mobile-filter-btn');
    const fs=document.getElementById('filter-sidebar');
    const cb=document.getElementById('close-filter-btn');
    if(fb&&fs){fb.addEventListener('click',()=>fs.classList.remove('-translate-x-full'));if(cb)cb.addEventListener('click',()=>fs.classList.add('-translate-x-full'));}

    function render(){
        if(!G)return;
        const total=filteredProducts.length;
        const pages=Math.ceil(total/itemsPerPage)||1;
        if(currentPage>pages)currentPage=pages;
        const s=(currentPage-1)*itemsPerPage;
        const e=Math.min(s+itemsPerPage,total);
        if(R)R.textContent=total===0?'No results':`Showing ${s+1}–${e} of ${total} results`;
        G.innerHTML='';
        filteredProducts.slice(s,e).forEach(p=>{
            let b='';
            if(p.isNew)b+='<span class="bg-white text-dark text-xs font-bold px-3 py-1 tracking-widest uppercase mb-1 inline-block">New</span><br>';
            if(p.isBestSeller)b+='<span class="bg-gray-100 text-xs font-bold px-3 py-1 tracking-widest uppercase inline-block">Best Seller</span>';
            G.insertAdjacentHTML('beforeend',`
            <div class="group">
                <div class="relative bg-gray-100 overflow-hidden rounded-lg mb-4 aspect-[3/4]">
                    <img src="${p.image}" alt="${p.name}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onerror="this.style.display='none'">
                    <div class="absolute top-4 left-4 z-10">${b}</div>
                    <div class="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
                        <button class="w-full bg-white/90 text-dark py-3 text-sm hover:bg-dark hover:text-white transition-colors">Quick Add</button>
                    </div>
                </div>
                <div class="flex justify-between px-1">
                    <div><h3 class="text-sm font-medium"><a href="product.html">${p.name}</a></h3>
                    <p class="text-gray-500 text-xs mt-1 uppercase">${p.category}</p></div>
                    <span class="text-sm font-medium">$${p.price}</span>
                </div>
            </div>`);
        });
        renderPag(pages);
    }

    function renderPag(pages){
        if(!PAG)return;
        PAG.innerHTML='';
        if(pages<=1)return;
        let h='<nav class="flex gap-2 justify-center">';
        h+=`<button class="page-nav w-10 h-10 border border-gray-200 hover:border-dark flex items-center justify-center" data-action="prev" ${currentPage===1?'disabled style="opacity:.4"':''}><i class="fa-solid fa-chevron-left text-xs"></i></button>`;
        for(let i=1;i<=pages;i++)h+=i===currentPage?`<button class="page-btn w-10 h-10 border border-dark bg-dark text-white" data-page="${i}">${i}</button>`:`<button class="page-btn w-10 h-10 border border-gray-200 hover:border-dark" data-page="${i}">${i}</button>`;
        h+=`<button class="page-nav w-10 h-10 border border-gray-200 hover:border-dark flex items-center justify-center" data-action="next" ${currentPage===pages?'disabled style="opacity:.4"':''}><i class="fa-solid fa-chevron-right text-xs"></i></button></nav>`;
        PAG.innerHTML=h;
        PAG.querySelectorAll('.page-btn').forEach(b=>b.addEventListener('click',e=>{currentPage=+e.currentTarget.dataset.page;window.scrollTo({top:0,behavior:'smooth'});render();}));
        PAG.querySelectorAll('.page-nav').forEach(b=>b.addEventListener('click',e=>{const a=e.currentTarget.dataset.action;if(a==='prev'&&currentPage>1)currentPage--;if(a==='next'&&currentPage<pages)currentPage++;window.scrollTo({top:0,behavior:'smooth'});render();}));
    }

    function apply(){
        filteredProducts=allProducts.filter(p=>{
            if(cat!=='All'&&p.category!==cat)return false;
            if(sz&&!p.size.includes(sz))return false;
            if(pMin&&pMin.value&&p.price<+pMin.value)return false;
            if(pMax&&pMax.value&&p.price>+pMax.value)return false;
            return true;
        });
        if(sort){const v=sort.value;if(v==='Price: Low to High')filteredProducts.sort((a,b)=>a.price-b.price);else if(v==='Price: High to Low')filteredProducts.sort((a,b)=>b.price-a.price);else filteredProducts.sort((a,b)=>a.id-b.id);}
        currentPage=1;render();
    }

    C.forEach(l=>l.addEventListener('click',e=>{e.preventDefault();C.forEach(x=>{x.classList.remove('text-dark','font-medium');x.classList.add('hover:text-dark');});e.currentTarget.classList.add('text-dark','font-medium');e.currentTarget.classList.remove('hover:text-dark');cat=e.currentTarget.dataset.category;apply();}));
    SZ.forEach(b=>b.addEventListener('click',e=>{const s=e.currentTarget.dataset.size;if(sz===s){sz=null;e.currentTarget.classList.remove('border-dark','bg-dark','text-white');e.currentTarget.classList.add('border-gray-200');}else{SZ.forEach(x=>{x.classList.remove('border-dark','bg-dark','text-white');x.classList.add('border-gray-200');});sz=s;e.currentTarget.classList.add('border-dark','bg-dark','text-white');e.currentTarget.classList.remove('border-gray-200');}apply();}));
    if(pApply)pApply.addEventListener('click',apply);
    if(sort){sort.addEventListener('change',apply);const m=document.getElementById('mobile-sort-select');if(m)m.addEventListener('change',e=>{sort.value=e.target.value;apply();});}
    apply();
});
