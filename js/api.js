const fetchMenu = async ()=>{

    // * Api'ye istek at

const res = await fetch("../db.json");

// * "JSON formatındaki string'i JavaScript nesnesine (objectveyaarray) çevirir."

const data= await res.json();

// * Yukarıdaki json formatına dönüştürme işlemi de bir süre aldığı için ve burayı js senkron yapıdan dolayı kaçırmamamız için başına await ekleriz.Eğer await eklenmezse, Promise { <pending> } hatası alırsın.

// * Data içerisindeki menu'yü bu fonksiyon çağırıldığında return et.Dönen data nesnesinin içindeki "menu" anahtarına erişiyoruz. Sadece menu kısmını döndürerek fonksiyonun çağrıldığı yere göndermiş oluyoruz.

return data.menu;

};

// * Yukarıda asenkron yapı kullanılmalıdır, çünkü biz her ne kadar gerçek bir back end'le çalışmayıp oluşturduğumuz bir api üzerinden çalışsak da , verileri çekmek zaman olır. JS senkron çalışır ve bu fetchin veri çekme süresini beklemez, bundan dolayıda verileri yansıtamaz hemen çıktı verir, biz burada verileri sağlıklı yansıtmak adına asenkron yapıyı kullanmak zorundayız.


// * Bu bizim api isteklerini yöneteceğimiz dosyadır. Şu an  elimizide kendi oluşturduğumuz sahte api var ama gelecekte back end süreçlerini de yöneteceğiz. Burada ilgili back end'e istek atıp verileri almamızı sağlayacak bir fonksiyona ihtiyacımız var. fetch metodu ile veri çekeriz. İleride elimizde bir back end olduğunda aşağıda db yazılı olan yere back endin linkini yapıştırarak işlemimize devam ederiz.

export default fetchMenu;

// * Export birden fazla dosya'da işlem yapıyorsak bir metodu dosya dışarısına çıkarmak için exportu, export default ise bir dosyada sadece bir etiket çıkacaksa kullanılır.