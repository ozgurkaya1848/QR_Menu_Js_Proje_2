
import fetchMenu from "./api.js";

import { elements, renderDetailPage, renderNotFoundPage } from "./ui.js";



// * Bu bölümü ui.js deki a etiketli yapıdaki seçili id url'li yapıların sayfaların url değerlerine erişmek için açtık. Bu sayfayı sadece Detail.html üzerinden kullanacağımız için oraya script bağlantısı atarız.




// * Çok sayfalı uygulamalarda bir sayfa birden çok eleman için ortak ise bu sayfa dinamik şekilde render edilir.Bunu yaparken ilk olarak url'e bir parametre geçilir.Sonrasında bu parametre url'den alınarak sayfa içeriğinin renderlanması sağlanır.



// * Yukarda anlatılmak istenen şu, elimizde bir menu var ve bu menu bir çok seçenek sunuyor, misal kahvaltı olsun, sonra kahvaltı seçenekleri, öğle yemeği ve ayrıca öğle yemeği seçenekleri, zar gider işte bu gibi durumda her bir seçenek için ayrı sayfa yapmak çok verimsizdir, ondan biz dinamik bir yapı kurarız, istenilen datayı verip, render ederiz.




// * Javascript URLSearchParams classı sayesinde url'deki arama parametrelerini alıp kullanabiliriz.





const params = new URLSearchParams(window.location.search);

// * UrlSearchParams ile Url'deki id değerine eriş.

const id = +params.get("id");

// * const id = parseInt((params.get("id"))); burada string ifadeyi number'a çevirmek için parseInt kullandık bunun yerine ilgili ifadenin başına yukarıda olduğu gibi "+" da koyabiliriz, o da aynı işe yarar. Bu js'nin yeni sürümlerinde gelen yeni bir özellik, bir kısa yol


console.log(id);

document.addEventListener("DOMContentLoaded", async () => {
    // *Api'dan menü elemanlarını al
    const data = await fetchMenu();
  
    // *Detay sayfasında renderlanacak ürünü bul
    const product = data.find((item) => item.id === id);
  
    // *Eğer ürün  varsa renderDetailPage fonksiyonunu çalıştır ama yoksa renderNotFoundPage fonksiyonunu çalıştır

    // * renderNotFoundpage fonksiyonu farklı bir id,yani olmayan bir id girdiğimizde ekrana gösterilmesi için uiverse sitesinden alınan görseli yansıtmak için, renderlamak için olan bir fonksiyon. Html ve Css'ini uiverse sitesinden aldık, html'i ui.js'de kullandık, css'ide style.css de. Aşağıda olmayan bir id girildiğinde rendernotfoundpage fonsiyonunu tetikleyecek if yapısı yazılmıştır. eğer bilinmeyense bunu !product yapısıyla belirttik if, bilinen bir yapıysa else devreye girer ve fonksiyonlar çalışır.  Bu arada aşağıda çalıştırdığımız fonksiyonlarda if'le ilk önce nerenin renderlanacağını parantez içerisinde gösterdik, "renderNotFoundPage(elements.detailPage);" şekliyle olduğu gibi, burada elements.detailPage, yani elements içerisinde detailpage renderlanacaktır. Else de ise "renderDetailPage(product, elements.detailPage);" diyerek, if de dediğimiz !product'un aksine product yani bildiğimiz bir id durumunda, renderlanacak olanı yani elements.detailPage'i yazıyor.renderDetailPage çalışacak,elementdetailpage'e renderlanacak. İki durumda da renderlanacak yer aynu yani detail sayfası ama , renderlanacak şey farklı. İki farklı fonksiyona tanımlanmış iki farklı dinamik html.
  
    if (!product) {
      renderNotFoundPage(elements.detailPage);
    } else {
      renderDetailPage(product, elements.detailPage);
    }
  });








