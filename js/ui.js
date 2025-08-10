// * Html'den js'e çekilecek elemanları bir obje ile yönet.

const elements = {

menulist: document.querySelector("#menu-list"),

inputs : document.querySelectorAll("input"),

detailPage: document.querySelector("#outlet"),

};


// * Arayüze menu cardları render edecek fonksiyon

const renderCard = (data) => {
  // Bu fonksiyona dışarıdan verilen datayı dön ve her data için bir Html oluştur.
  const cardsHtml = data
    .map(
      (menu) => `    <a href='/detail.html?id=${
        menu.id
      } '  class="d-flex flex-column flex-md-row text-dark gap-3" id="card">
        <img
          class="rounded img-fluid shadow"
          src="${menu.img}"
          alt="card-image"
        />
        <div>
          <div class="d-flex justify-content-between">
            <h5>${menu.title}</h5>
            <p class="fw-bold text-success">${(menu.price * 50).toFixed(2)}₺</p>
          </div>
          <p class="lead">
         ${menu.desc}
          </p>
        </div>
      </a>`
    )
    .join(" ");
  




// * Biz bu komutu verdikten sonra artık html'de uzun uzun oluşturduğumuz card yapısına ihtiyacımız olmaz. Onları yorum satırına alırız. Biz bunu yukardaki map sayesinde ayrı ayrı döneriz fakat bunlarda hep aynı car yapısı olacaklardır. Bunu engellememiz için yukarıda oluşturduğumuz yapıyı dinamik hale getirmeliyiz.

//   * Oluşturulan bu html'i arayüze aktar

// * Aşğaıdaki işlem elements'in içerisindeki menuList'in inner html'i cardsHtml olsun demektir.
elements.menulist.innerHTML = cardsHtml;
};



// * Yukarıda map'in içerisine verdiğimiz card yapısı main js'in fetch ile çektiği verilerle dönüp console verilir şimdilik, biz console u incelediğimizde bu car yapılarının yapısık olduğunu görürüz, yani console'da okunması ve ayrıt edilmesi zor şekilde alt alta sıralanırlar ve aralarına virgül konur, biz bu durumu rahatlatmak ve aralara virgül olan yerlere boşluk koymak için join() komutunu yukarıda olduğu gibi card yapısının sonuna .join(" "); şeklinde ekleriz. Burada eğer boşluk değil de virgül yerine Özgür yazarak ayrmak isteseydik şöyle .join("özgür"); yazardık.

//* Detay sayfasını renderlayacak fonksiyon

const renderDetailPage = (product, outlet) => {
  console.log(product);

  //* Fonksiyona dışarıdan verilen outlet değerinin içeriğini oluştur

  outlet.innerHTML = `<div class="d-flex justify-content-between">
    
        <a href="/">
          <img src="./images/home.png" width="35px" alt="home-icon" />
        </a>

        <p>anasayfa / ${product.category} / ${product.title}</p>
      </div>


      <h1 class="text-center">${product.title}</h1>

      <img
        src="${product.img}"
        style="max-height: 400px"
        class="rounded object-fit-cover shadow"
        alt="product-image"
      />

      <h4>Ürünün Kategorisi: <span class="text-success">${
        product.category
      }</span></h4>

      <h4>Ürünün Fiyatı: <span class="text-success">${(
        product.price * 50
      ).toFixed(2)} ₺</span></h4>



      <p class="lead">
       ${product.desc}
      </p>`;
};

// * Not Found sayfasını renderlayan fonksiyon

// * Aşağıda bilinmeyen bir id'li sayfa istendiğinde notfound sayfasını renderlayacak fonksiyonu yazdık. Bu fonksiyonun değişkeninin adı renderNotFoundPage olsun. Uiverse sitesinde not found aratarak bulduğumuz görseli html'ini aldık ve bunu kullanmak için değişken ismini belirlediğimiz fonsiyona bir parametre ismi atadık. Ve süslü parantez içerisinde outlet parametre ismini belirlediğimiz parametreye innerHtml'le uiverse sitesinde istediğimiz görselden aldığımız html'i backtickler içerisinde  atadık, bu dinamik olmasını sağlar. Ve renderladık. Daha sonra bu renderNotFoundPage fonksiyonunu export etmeyi unutmadık.

const renderNotFoundPage = (outlet) => {
  outlet.innerHTML = `

 <div class="main_wrapper">
  <div class="main">
    <div class="antenna">
      <div class="antenna_shadow"></div>
      <div class="a1"></div>
      <div class="a1d"></div>
      <div class="a2"></div>
      <div class="a2d"></div>
      <div class="a_base"></div>
    </div>
    <div class="tv">
      <div class="cruve">
        <svg
          class="curve_svg"
          version="1.1"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          viewBox="0 0 189.929 189.929"
          xml:space="preserve"
        >
          <path
            d="M70.343,70.343c-30.554,30.553-44.806,72.7-39.102,115.635l-29.738,3.951C-5.442,137.659,11.917,86.34,49.129,49.13
        C86.34,11.918,137.664-5.445,189.928,1.502l-3.95,29.738C143.041,25.54,100.895,39.789,70.343,70.343z"
          ></path>
        </svg>
      </div>
      <div class="display_div">
        <div class="screen_out">
          <div class="screen_out1">
            <div class="screen">
              <span class="notfound_text"> NOT FOUND</span>
            </div>
            <div class="screenM">
              <span class="notfound_text"> NOT FOUND</span>
            </div>
          </div>
        </div>
      </div>
      <div class="lines">
        <div class="line1"></div>
        <div class="line2"></div>
        <div class="line3"></div>
      </div>
      <div class="buttons_div">
        <div class="b1"><div></div></div>
        <div class="b2"></div>
        <div class="speakers">
          <div class="g1">
            <div class="g11"></div>
            <div class="g12"></div>
            <div class="g13"></div>
          </div>
          <div class="g"></div>
          <div class="g"></div>
        </div>
      </div>
    </div>
    <div class="bottom">
      <div class="base1"></div>
      <div class="base2"></div>
      <div class="base3"></div>
    </div>

    
      <a href='/' class='not-founded-link'>Ana Sayfaya Git</a>
  </div>
  <div class="text_404">
    <div class="text_4041">4</div>
    <div class="text_4042">0</div>
    <div class="text_4043">4</div>
  </div>

</div>  
`;
};

// ! Yukarıdaki a etiketi sayfa bulunamadı sayfasından ana sayfaya yönlendirme yapmak için kullanılır. Bu durumları url bölümünde endpointte olan id bölümüne belirtilmemiş, bir id değeri yazarak deneyimlenir.





export {elements,renderCard, renderDetailPage, renderNotFoundPage};