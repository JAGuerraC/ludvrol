var CART_KEY = "ludvrol_cart", cart = {}, page = 0;

try{cart = JSON.parse(localStorage.getItem(CART_KEY) || "{}") || {};}catch(e){cart = {};}

Object.keys(cart).forEach(function(k){
    if(!PRODUCTS.some(function(p){return p.id==k.split("|")[0]}) || !(cart[k] > 0)) delete cart[k];
});

function $(i){return document.getElementById(i)}
function money(n){return CURRENCY+n.toFixed(2)}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function prodOf(id){return PRODUCTS.filter(function(x){return x.id==id})[0]}
function codeOf(p){return p.code || "P-"+("000"+p.id).slice(-3)}
function sizesOf(p){return p.sizes || SIZES[p.cat+"-"+p.sub] || SIZES[p.cat] || []}
function colorsOf(p){return p.colors || COLORS[p.cat+"-"+p.sub] || COLORS[p.cat] || DEFAULT_COLORS || []}
function imgUrl(p,f){
    if(/^(img\/|\/|https?:|data:)/.test(f)) return f;
    var c = CATEGORIES.filter(function(x){return x.id === p.cat})[0];
    return "img/" + (c ? (c.folder || c.id) + "/" + p.sub + "/" : "") + f;
}
function coverOf(p){
    var im = p.images, f;
    if(!im) return "";
    if(Array.isArray(im)) f = im[0];
    else {var k = im["*"] ? "*" : Object.keys(im)[0]; f = k && im[k][0];}
    return f ? imgUrl(p,f) : "";
}
function picOf(p){var u = coverOf(p); return u ? '<img src="'+esc(u)+'" alt="'+esc(p.name)+'" loading="lazy">' : p.emoji}
function hasOpts(p){return sizesOf(p).length > 0 || colorsOf(p).length > 0}
function keyOf(id,size,color){return id+"|"+(size||"")+"|"+(color||"")}
function parseKey(k){var a = k.split("|"); return {p:prodOf(a[0]), size:a[1]||"", color:a[2]||""}}
function variantText(v){var t = []; if(v.size) t.push("talla "+v.size); if(v.color) t.push(v.color); return t.join(", ")}
var view = {cat:null, sub:null};

function filtered(){
    return PRODUCTS.filter(function(p){
        return (!view.cat || p.cat === view.cat) && (!view.sub || p.sub === view.sub);
    });
}

function renderMenu(){
    var h = '<a class="m all'+(!view.cat?' on':'')+'" href="#" data-go="">Todos los productos</a>';
    CATEGORIES.forEach(function(c){
        var open = view.cat === c.id;
        h += '<a class="m" href="#c-'+c.id+'" data-go="c-'+c.id+'">'+esc(c.name)+'<span aria-hidden="true">'+(open?'▾':'▸')+'</span></a>';
        if(open){
            h += '<div class="subs"><a class="m s'+(!view.sub?' on':'')+'" href="#c-'+c.id+'" data-go="c-'+c.id+'">Todos</a>';
            c.subs.forEach(function(s){
                h += '<a class="m s'+(view.sub===s.id?' on':'')+'" href="#c-'+c.id+'-'+s.id+'" data-go="c-'+c.id+'-'+s.id+'">'+esc(s.name)+'</a>';
            });
            h += '</div>';
        }
    });
    $("menu").innerHTML = h;
}

function renderHead(){
    var c = CATEGORIES.filter(function(x){return x.id === view.cat})[0];
    var s = c && c.subs.filter(function(x){return x.id === view.sub})[0];
    $("ptitle").textContent = c ? (s ? c.name+" / "+s.name : c.name) : "Todos los productos";
    var n = filtered().length;
    $("pcount").textContent = n+(n===1?" producto":" productos")+". Arma tu carrito y envía el pedido por WhatsApp.";
}

function toggleSide(on){$("side").classList.toggle("on",on);$("scrim").classList.toggle("on",on)}

function renderGrid(){
    var list = filtered();
    $("grid").innerHTML = !list.length ? '<p class="empty">Todavía no hay productos en esta categoría.</p>' : list.slice(page*PAGE_SIZE,(page+1)*PAGE_SIZE).map(function(p){
        return '<article class="card" data-id="'+p.id+'" tabindex="0"><div class="pic" style="background:'+p.color+'">'+picOf(p)+'</div><div class="info"><h3>'+esc(p.name)+'</h3><span class="code">Cód. '+esc(codeOf(p))+'</span><p>'+esc(p.desc)+'</p><div class="row"><span class="price">'+money(p.price)+'</span>'+(hasOpts(p)?'<button class="add pick" data-id="'+p.id+'" data-pick="1">Ver opciones</button>':'<button class="add" data-id="'+p.id+'">Agregar</button>')+'</div></div></article>';
    }).join("");
    renderPager();
}

function renderPager(){
    var n = Math.ceil(filtered().length/PAGE_SIZE), el = $("pager");
    if(n <= 1){el.innerHTML = ""; return;}
    var h = '<button data-p="'+(page-1)+'"'+(page===0?' disabled':'')+'>Anterior</button>';
    for(var i=0;i<n;i++) h += '<button data-p="'+i+'"'+(i===page?' class="on" aria-current="page"':'')+'>'+(i+1)+'</button>';
    h += '<button data-p="'+(page+1)+'"'+(page===n-1?' disabled':'')+'>Siguiente</button>';
    el.innerHTML = h;
}

function renderCart(){
    var keys = Object.keys(cart), n = 0, t = 0;
    var html = keys.map(function(k){
    var v = parseKey(k), p = v.p, q = cart[k], vt = variantText(v);
    n += q; t += q*p.price;
    return '<div class="item"><span class="e">'+p.emoji+'</span><div class="n">'+esc(p.name)+'<small>'+esc(codeOf(p))+', '+(vt?esc(vt)+', ':'')+money(p.price)+' c/u</small></div><div class="qty"><button data-d="-1" data-id="'+esc(k)+'" aria-label="Quitar uno">−</button><span>'+q+'</span><button data-d="1" data-id="'+esc(k)+'" aria-label="Agregar uno">+</button></div></div>';
    }).join("");
    $("items").innerHTML = html || '<div class="empty">Tu carrito está vacío. Agrega productos para armar tu pedido.</div>';
    $("count").textContent = n; $("total").textContent = money(t);
    $("send").disabled = n === 0;
    updateClearBtn();
}

function change(id,d){
    cart[id] = (cart[id]||0) + d;
    if(cart[id] <= 0) delete cart[id];
    try{localStorage.setItem(CART_KEY,JSON.stringify(cart));}catch(e){}
    renderCart();
}

function toggle(on){$("cart").classList.toggle("on",on);$("scrim").classList.toggle("on",on)}
    $("grid").addEventListener("click",function(e){
    var b = e.target.closest(".add"); if(!b){var c = e.target.closest(".card"); if(c) openTab(c.dataset.id); return;}
    if(b.dataset.pick){openTab(b.dataset.id); return;}
    change(keyOf(b.dataset.id),1);
    b.textContent = "Agregado"; b.classList.add("ok");
    setTimeout(function(){b.textContent="Agregar";b.classList.remove("ok")},900);
});

$("items").addEventListener("click",function(e){
    var b = e.target.closest("button[data-d]"); if(b) change(b.dataset.id,+b.dataset.d);
});
$("open").onclick = function(){toggle(true)};
var clearTimer = null;
function updateClearBtn(){
    $("clear").hidden = !(Object.keys(cart).length || $("name").value || $("phone").value || $("address").value);
}
function resetClear(){clearTimeout(clearTimer); $("clear").textContent = "Limpiar"; $("clear").classList.remove("sure");}
$("clear").onclick = function(){
    if(!this.classList.contains("sure")){
        this.textContent = "¿Seguro?"; this.classList.add("sure");
        clearTimer = setTimeout(resetClear,3000);
        return;
    }
    resetClear(); cart = {};
    try{localStorage.setItem(CART_KEY,JSON.stringify(cart));}catch(e){}
    ["name","phone","address"].forEach(function(f){$(f).value = "";});
    $("cerr").textContent = "";
    saveForm(); renderCart();
};
$("close").onclick = $("scrim").onclick = function(){toggle(false); toggleSide(false)};
$("menubtn").onclick = function(){toggleSide(true)};
$("sideclose").onclick = function(){toggleSide(false)};
$("side").addEventListener("click",function(e){
    var l = e.target.closest("a[data-go]");
    if(!l) return;
    e.preventDefault(); location.hash = l.dataset.go; route();
});

document.addEventListener("keydown",function(e){if(e.key==="Escape"){toggle(false); toggleSide(false)}});
var CLIENT_KEY = "ludvrol_cliente", FIELDS = ["name","phone","address","delivery","pay"];
function syncAddress(){var dv = DELIVERY[$("delivery").selectedIndex] || {}; $("address").hidden = !dv.address;}
function saveForm(){
    var s = {}; FIELDS.forEach(function(f){s[f] = $(f).value});
    try{localStorage.setItem(CLIENT_KEY,JSON.stringify(s));}catch(e){}
    updateClearBtn();
}

function initForm(){
    $("delivery").innerHTML = DELIVERY.map(function(d){return '<option>'+esc(d.name)+'</option>'}).join("");
    $("pay").innerHTML = PAYMENTS.map(function(p){return '<option>'+esc(p)+'</option>'}).join("");
    var s = {}; try{s = JSON.parse(localStorage.getItem(CLIENT_KEY) || "{}") || {};}catch(e){}
    FIELDS.forEach(function(f){
        if(s[f] != null) $(f).value = s[f];
        if($(f).tagName === "SELECT" && $(f).selectedIndex < 0) $(f).selectedIndex = 0;
        $(f).addEventListener("input",saveForm); $(f).addEventListener("change",saveForm);
    });
    $("delivery").addEventListener("change",syncAddress);
    syncAddress();
}
$("send").onclick = function(){
    var name = $("name").value.trim(), phone = $("phone").value.trim(), addr = $("address").value.trim();
    var dv = DELIVERY[$("delivery").selectedIndex], pay = $("pay").value, err = "";
    if(!name) err = "Escribe tu nombre.";
    else if(!phone) err = "Escribe tu teléfono.";
    else if(dv.address && !addr) err = "Escribe la dirección de entrega.";
    $("cerr").textContent = err;
    if(err) return;
    var lines = [], t = 0;
    Object.keys(cart).forEach(function(k){
        var v = parseKey(k), q = cart[k], vt = variantText(v);
        t += q*v.p.price;
        lines.push("• "+q+" x ["+codeOf(v.p)+"] "+v.p.name+(vt?" ("+vt+")":"")+" — "+money(q*v.p.price));
    });
    var msg = "Hola, quiero hacer un pedido:\n\n"+lines.join("\n")+"\n\nTotal: "+money(t)+"\n\nNombre: "+name+"\nTeléfono: "+phone+"\nEntrega: "+dv.name+(dv.address?"\nDirección: "+addr:"")+"\nPago: "+pay+"\n\n¿Me confirman disponibilidad?";
    window.open("https://wa.me/"+String(WHATSAPP).replace(/\D/g,"")+"?text="+encodeURIComponent(msg),"_blank");
};

var cur = null, slides = [], idx = 0, selSize = "", selColor = "";
function chips(label,list,sel,attr){
    return '<div class="opt"><b>'+label+'</b><div class="chips">'+list.map(function(x){
        return '<button type="button" class="chip" data-'+attr+'="'+esc(x)+'" aria-pressed="'+(x===sel)+'">'+(attr==="color" && COLOR_HEX[x] ? '<span class="sw" style="background:'+COLOR_HEX[x]+'"></span>' : '')+esc(x)+'</button>';
    }).join("")+'</div></div>';
}

function renderOpts(){
    var s = sizesOf(cur), c = colorsOf(cur), h = "";
    if(s.length) h += chips("Talla",s,selSize,"size");
    if(c.length) h += chips("Color",c,selColor,"color");
    $("dopts").innerHTML = h;
}

$("dopts").addEventListener("click",function(e){
    var b = e.target.closest(".chip"); if(!b) return;
    if(b.dataset.size != null) selSize = b.dataset.size;
    if(b.dataset.color != null){selColor = b.dataset.color; slides = slidesFor(cur,selColor); showSlide(0);}
    $("derr").textContent = ""; renderOpts();
});

function slidesFor(p,color){
    var im = p.images;
    if(im && !Array.isArray(im)){
        var list = im[color] || im["*"] || im[Object.keys(im)[0]] || [];
        if(list.length) return list.map(function(s){return {src:imgUrl(p,s)}});
        im = null;
    }
    if(im && im.length) return im.map(function(s){return {src:imgUrl(p,s)}});
    var bg = COLOR_HEX[color];
    return [{t:p.emoji,c:bg||p.color,s:"5.5rem"},{t:p.emoji+p.emoji+p.emoji,c:bg||"#E9ECF3",s:"2.6rem"},{t:p.emoji,c:bg||"#C9D3F2",s:"3rem"}];
}

function paint(el,sl,small){
    if(sl.src){el.innerHTML = '<img src="'+esc(sl.src)+'" alt="">'; el.style.background = "";}
    else{el.textContent = small ? cur.emoji : sl.t; el.style.background = sl.c; el.style.fontSize = small ? "" : sl.s;}
}

function showSlide(i){
    idx = (i + slides.length) % slides.length;
    paint($("dpic"),slides[idx],false);
    $("thumbs").innerHTML = "";
    slides.forEach(function(sl,k){
    var b = document.createElement("button");
    b.className = "th" + (k===idx ? " on" : "");
    b.setAttribute("aria-label","Imagen "+(k+1));
    paint(b,sl,true);
    b.onclick = function(){showSlide(k)};
        $("thumbs").appendChild(b);
    });
}
$("gprev").onclick = function(){showSlide(idx-1)};
$("gnext").onclick = function(){showSlide(idx+1)};
document.addEventListener("keydown",function(e){
    if(!$("dm").classList.contains("on")) return;
    if(e.key==="ArrowLeft") showSlide(idx-1);
    if(e.key==="ArrowRight") showSlide(idx+1);
});

function openDetail(id){
    cur = PRODUCTS.filter(function(x){return x.id==id})[0];
    slides = slidesFor(cur); showSlide(0);
    $("dname").textContent = cur.name; $("dcode").textContent = "Código: "+codeOf(cur); $("dprice").textContent = money(cur.price);
    $("ddesc").textContent = cur.detail || cur.desc;
    $("dadd").textContent = "Agregar al carrito"; $("dadd").classList.remove("ok");
    selSize = ""; selColor = ""; $("derr").textContent = ""; renderOpts();
    $("dm").classList.add("on"); $("dclose").focus();
}

function closeDetail(){location.hash = cur ? "c-"+cur.cat+"-"+cur.sub : ""; route();}

function openTab(id){
    var w = null;
    try{w = window.open((PAGE_URL || location.href.split("#")[0]) + "#producto-" + id, "_blank");}catch(e){}
    if(!w){location.hash = "producto-" + id; route();}
}
$("dclose").onclick = closeDetail;
$("back").onclick = closeDetail;
$("dadd").onclick = function(){
    var b = this, miss = "";
    if(sizesOf(cur).length && !selSize) miss = "Elige una talla.";
    else if(colorsOf(cur).length && !selColor) miss = "Elige un color.";
    $("derr").textContent = miss;
    if(miss) return;
    change(keyOf(cur.id,selSize,selColor),1); b.textContent = "Agregado"; b.classList.add("ok");
    setTimeout(function(){b.textContent = "Agregar al carrito"; b.classList.remove("ok");},1200);
};
$("grid").addEventListener("keydown",function(e){
    var c = e.target.closest(".card");
    if(c && e.target===c && (e.key==="Enter"||e.key===" ")){e.preventDefault();openTab(c.dataset.id)}
});
document.addEventListener("keydown",function(e){if(e.key==="Escape" && document.body.classList.contains("pm")) closeDetail()});
$("pager").addEventListener("click",function(e){
    var b = e.target.closest("button[data-p]");
    if(!b || b.disabled) return;
    page = +b.dataset.p; renderGrid(); window.scrollTo(0,0);
});

function route(){
    var h = location.hash;
    var m = /^#producto-(\d+)$/.exec(h), c = /^#c-([a-z0-9_]+)(?:-([a-z0-9_]+))?$/.exec(h);
    var prod = m && PRODUCTS.filter(function(p){return p.id == m[1]})[0];
    document.body.classList.toggle("pm", !!prod);
    if(prod){
        view = {cat:prod.cat, sub:prod.sub};
        openDetail(prod.id);
    } else {
        $("dm").classList.remove("on");
        view = {cat:null, sub:null};
        var cat = c && CATEGORIES.filter(function(x){return x.id === c[1]})[0];
        if(cat){
            view.cat = cat.id;
            if(c[2] && cat.subs.some(function(s){return s.id === c[2]})) view.sub = c[2];
        }
        page = 0; renderHead(); renderGrid();
    }
    renderMenu(); window.scrollTo(0,0);
}
window.addEventListener("hashchange",route);
window.addEventListener("storage",function(e){
    if(e.key !== CART_KEY) return;
    try{cart = JSON.parse(e.newValue || "{}") || {};}catch(x){cart = {};}
    renderCart();
});

function renderFooter(){
    var S = STORE, wa = String(WHATSAPP).replace(/\D/g,""), ig = String(S.instagram || "").replace(/^@/,"");
    var contact = '<li><a href="https://wa.me/'+wa+'" target="_blank" rel="noopener">Escríbenos por WhatsApp</a></li>';
    if(ig) contact += '<li><a href="https://instagram.com/'+encodeURIComponent(ig)+'" target="_blank" rel="noopener">Instagram @'+esc(ig)+'</a></li>';
    if(S.email) contact += '<li><a href="mailto:'+esc(S.email)+'">'+esc(S.email)+'</a></li>';
    if(S.address) contact += '<li>'+esc(S.address)+'</li>';
    if(S.hours) contact += '<li>'+esc(S.hours)+'</li>';
    var h = '<div class="sf-in">'
        + '<div><div class="sf-brand">'+esc(S.name)+'</div>'+(S.tagline?'<p>'+esc(S.tagline)+'</p>':'')+'</div>'
        + '<div><h4>Contacto</h4><ul class="plain">'+contact+'</ul></div>'
        + '<div><h4>Cómo comprar</h4><ol><li>Elige tus productos, talla y color.</li><li>Revisa tu carrito y completa tus datos.</li><li>Envía el pedido por WhatsApp y te confirmamos disponibilidad y pago.</li></ol></div>'
        + '<div><h4>Pagos y entrega</h4><p>Formas de pago: '+esc(PAYMENTS.join(", "))+'.</p><p>Entrega: '+esc(DELIVERY.map(function(d){return d.name}).join(" o "))+'.</p>'+(S.returns?'<p>'+esc(S.returns)+'</p>':'')+'</div>'
        + '</div><div class="sf-copy">© '+new Date().getFullYear()+' '+esc(S.name)+'. Todos los derechos reservados.</div>';
    $("sitefoot").innerHTML = h;
}
var THEME_KEY = "ludvrol_tema";
function setTheme(t,save){
    if(t === "auto") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme",t);
    if($("th-"+t)) $("th-"+t).checked = true;
    if(save){try{localStorage.setItem(THEME_KEY,t);}catch(e){}}
}
function initTheme(){
    var t = "auto"; try{t = localStorage.getItem(THEME_KEY) || "auto";}catch(e){}
    setTheme(t,false);
    ["auto","light","dark"].forEach(function(n){
        $("th-"+n).addEventListener("change",function(){setTheme(n,true)});
    });
    window.addEventListener("storage",function(e){if(e.key === THEME_KEY) setTheme(e.newValue || "auto",false)});
}
initTheme(); renderFooter(); initForm(); renderCart(); route();
