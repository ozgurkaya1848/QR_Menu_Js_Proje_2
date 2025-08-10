import fetchMenu from "./api.js";
import{elements,renderCard} from "./ui.js";

// * Yukarıda otomatik tamamlama yaparken ./api yazar misal bunun sonundaki js unutabilir bu da 404 hatası verir. örneğin şu şekilde import fetchMenu from "./api";

// ! const data = fetchMenu(); dediğimizde fetchMenu'yü çalıştırır ve data olarak console yazıdırırsak yine promise hatası alırız. Çünkü cevap almayı beklemeden console'a gider ondan aşağıdaki gibi cevabı beklesin diye önüne await ekleriz.

// * Sayfa yüklendiğinde api'a istek at ve gelen veriyi data'ya ata

document.addEventListener("DOMContentLoaded",async ()=> {const data = await fetchMenu();

    // * Api'dan gelen veri ile arayüzü dinamik şekilde renderla

   

    renderCard(data);

    // * İnputlara bir olay izleyicisi ekle ve değişen inputun category'sine erişip bu categorydeki ürünleri render et.

    // elements.inputs.addEventListener("change",()=>{

    //     console.log("Değişim";)
    // });

    // * Yukarıdaki gibi yaparsak yapıp elements'in içerisindeki inputs'a addeventlistener la erişmek istersek hata alırız. Çünkü İnputs bir dizi, yani arraydir ve addevemtlistener sadece tek bir elemanı çalıştırır, bundan dolayı inputs içerisindeki her bir elemana aşağıdaki gibi foreach ile ayrı ayrı erişmeliyiz.

    elements.inputs.forEach((input)=> {

        // *  querySelectorAll metodu ile elde edilen inputs bir HtmlCollection olduğundan buna direkt addEventListener ekleyemeyiz.Bu sebeple bu HtmlCollection'ı dönüp her bir elemanı ayırdık.

      input.addEventListener("change",()=>{

        const selected =input.id;


         console.log(selected);

          // ! Eğer seçili kategori all ise tüm ürünleri ama bunun dışında bir kategori ise buna ait ürünleri renderla

      if (selected === "all") {
        renderCard(data);
      } else {
        // selected'ye menu elemanlarını dön ve seçili kategoriye sahip elemanları al
        const filtred = data.filter((item) => item.category == selected);

        // * Yukarıda yapılan data'yı filtrele ve item'a ata, eğer item'a atadıkların içerisinde bizim seçtiğimize eşit değerde id'ye sahip olanlar varsa filtered değişkenine ata ve döndür. 
        // * Aşağıda ise filtered'a atadığımız değişkenleri renderlamak için renderCard fonksiyonunu çalıştırırız. Buradaki olay şu biz diyelim ki ekranda öğle yemeğine tıkladık, yukarıdaki işlemle bütün data içerisinde categorysi öğle yemeğine eğiş olanlar seçilir ve filtered değişkenine atanır. Yani bir sayfada öğle yemeğine tıkladığımızda o menünün açılmasını hayal edelim. Tıkladık seçildiler aşağıda ise ekrana renderlandılar. Kahvaltıya tıklarsak kahvaltı menüleri ekrana renderlanır, kahvaltı dersek kahvaltılar gelir.

        // * Sadece bir sorun vardır All dediğimizde ekrana hiçbir şey gelmez, çünkü all'un id'si all dur ve oluşturulan api'daki kart seçeneklerinde all diye bir şey yoktur bundan ekran boş kalır. Bunun önüne geçmek ve all dediğinde istisnasız bütün menüyü ekrana vermek için yukarıda if koşulunu all diye kurup seçildiğinde bütün data'yı renderlamasını istedik, else kısmını ise kahvaltı, öğle yemeği gibi diğer seçeneklere tıklandığında o menüleri renderlaması için ayarladık.

        // Filtrelenen elemanları render et
        renderCard(filtred);
      }




      });


    //   elements.inputs.forEach((input)=> {


    //   input.addEventListener("change",()=>{

    //     console.log(input);
    //   });
    
    }); 

    // * Yukarıdaki yorum satırına alındığı gibi yaparsak inputlarla oluşturduğumuz hepsi, kahvaltı, öğle yemeği, içecekler bölümündeki seçilme olayını. Tuşa tıkladığımızda console da kimi seçtiysek o şekilde görebiliriz. console'un içindeki inputun sonuna .id eklersek neye tıklarsak onun idsini console yazdırır.
    
});





// * Normalde const data = await fetchMenu(); yazıp sonra da console.log'la data'yı ekrana yazdırırız fakat yukarıda sayfa yüklendiğinde bunu kendisinin doğru bir şekilde yapmasını istiyoruz. document.addeventlistener'la olayı belirliyoruz, buradaki iş sayfa yüklendiğinde api'ya istek atıp veriyi data'ya aktarmak olduğundan domcententloaded yapıp bir call arrow fucntion ile const data = await fetchmenu() yapıp istediğimiz şeyi bu fonksiyonla yazıp, fetch ile cekmek için await ile bekliyor sonra çektiğimiz verileri data'ya aktarıyoruz. burada await kullandığımız için, arrow function'nın başına async koyuyoruz.


// * Api.js den dönüştürdüğümüz ve hazırladığımız datayı fonksiyonunu çalıştırarak main.js'e çekmiş oluruz eğer yukarıdaki gibi yaparsak.

// * Şimdi aşağıda Api.js'de hazırlayıp, main.js 'e çektiğimiz datayı arayüze renderlama işini yapıyoruz.

