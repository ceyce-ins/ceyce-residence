export const site = {
  name: 'Ceyce Residence',
  legalName: 'CEYCE İNŞAAT TURZ. GIDA TARIM SAN. VE TİC. LTD. ŞTİ.',
  tagline: "Söke’deki güvenli ve konforlu eviniz",
  description: 'Söke’de üniversiteye yakın, güvenli ve konforlu konaklama imkânı; merkezi konum, modern yaşam alanları ve öğrenci dostu hizmetler.',
  url: 'https://ceyce.com.tr',
  phone: '+90 (532) 791 38 36',
  landline: '+90 (256) 511 15 15',
  address: 'Yenikent Mah. 44. Sk. No:1, Söke / Aydın',
  coordinates: { lat: 37.768206, lng: 27.39155 },
  instagram: 'https://www.instagram.com/ceyceresidence/',
  facebook: 'https://www.facebook.com/CeyceResidence',
};

export type DetailPage = {
  slug: string;
  group: 'Daireler' | 'Odalar' | 'Hizmetlerimiz' | 'Kurumsal';
  title: string;
  shortTitle?: string;
  description: string;
  intro?: string;
  features?: string[];
  content?: string[];
  closing?: string;
};

const apartmentFeatures = [
  'Oturma odası ve mutfak', 'Hilton banyo ve tuvalet',
  'Sandıklı baza, yatak, gardırop, çalışma masası ve komodin',
  'Koltuk takımı, yemek masası ve LED TV',
  'Ankastre fırın, ocak, aspiratör ve çift kapılı buzdolabı', 'Mutfak gereçleri',
  'Ütü', 'Ütü masası', 'Elektrikli süpürge',
];

export const pages: DetailPage[] = [
  {
    slug: 'hakkimizda',
    group: 'Kurumsal',
    title: 'Hakkımızda',
    description: 'Ceyce Residence’ın kalite, güvenlik ve konfor anlayışını keşfedin.',
    intro: 'Üniversitedeki güvenli ve konforlu eviniz.',
    content: [
      'Ceyce Residence, 2014 yılında Ceyce İnşaat tarafından Söke, Aydın’da hayata geçirilmiştir. Modern yaşamın ihtiyaçları göz önünde bulundurularak tasarlanan projemiz; konforlu, düzenli ve güvenli bir yaşam alanı sunma anlayışıyla faaliyet göstermektedir.',
      'Kurulduğumuz günden bu yana temel amacımız, sakinlerimizin kendilerini huzurlu ve rahat hissedebilecekleri nitelikli bir yaşam ortamı oluşturmaktır. Yapının işlevsel özelliklerinden ortak yaşam alanlarının düzenine kadar her ayrıntıda konforu ve yaşam kalitesini ön planda tutuyoruz.',
      'Ceyce İnşaat’ın kalite anlayışıyla inşa edilen Ceyce Residence, Söke İşletme Fakültesi’ne yalnızca 100 metre mesafedeki avantajlı konumuyla günlük yaşamı kolaylaştırmaktadır. Modern yapısı, merkezi konumu ve sakinlerinin ihtiyaçlarına duyarlı yönetim anlayışıyla Söke’de güvenilir bir residence yaşamı sunmaktadır.',
      '2014 yılından bu yana edindiğimiz deneyimle hizmet standartlarımızı geliştirmeye, yapımızın değerini korumaya ve sakinlerimize daha iyi bir yaşam deneyimi sunmaya devam ediyoruz.',
    ],
    closing: "Ceyce Residence — Söke'de güvenli ve konforlu yaşamın adresi.",
  },
  { slug: '2-kisilik-daireler', group: 'Daireler', title: '2 Kişilik Daireler', description: 'Ceyce Residence iki kişilik, iki ayrı yatak odalı daireler.', intro: 'İki ayrı tek kişilik yatak odası.', features: apartmentFeatures, content: ['Dairelerimiz iki ayrı tek kişilik yatak odası, oturma odası ve mutfak ile Hilton banyo ve tuvaletten oluşur.', 'Yatak odalarında sandıklı baza ve yatak, gardırop, çalışma masası ve komodin; ortak yaşam alanında koltuk takımı, yemek masası, LED TV, ankastre fırın, ocak, aspiratör, çift kapılı buzdolabı ve mutfak gereçleri bulunur.'] },
  { slug: '3-kisilik-daireler', group: 'Daireler', title: '3 Kişilik Daireler', description: 'Ceyce Residence üç kişilik dairelerin özellikleri.', intro: 'Bir tek kişilik ve bir iki kişilik yatak odası.', features: apartmentFeatures, content: ['Üç kişilik dairelerimiz bir tek kişilik, bir iki kişilik yatak odası ile oturma odası, mutfak, Hilton banyo ve tuvaletten oluşur.', 'Yatak ve çalışma mobilyalarının yanı sıra ortak yaşam alanında koltuk takımı, yemek masası, LED TV ve eksiksiz mutfak donanımı bulunur.'] },
  { slug: '4-kisilik-daireler', group: 'Daireler', title: '4 Kişilik Daireler', description: 'Ceyce Residence dört kişilik, iki yatak odalı daireler.', intro: 'İki adet iki kişilik yatak odası.', features: apartmentFeatures, content: ['Dört kişilik dairelerimiz iki adet iki kişilik yatak odası, oturma odası ve mutfak ile Hilton banyo ve tuvaletten oluşur.', 'Her yatak odasında iki sandıklı baza ve yatak, gardırop, iki çalışma masası ve iki komodin; ortak alanda oturma ve mutfak donanımı yer alır.'] },
  { slug: 'engelli-dairesi', group: 'Daireler', title: 'Engelli Dairesi', description: 'Erişilebilir yaşam için düzenlenmiş Ceyce Residence engelli dairesi.', intro: 'İki tek kişilik yatak odası ve erişilebilir banyo.', features: [...apartmentFeatures.slice(0, 1), 'Engelli standartlarına uygun banyo ve tuvalet', ...apartmentFeatures.slice(2)], content: ['Engelli dairemiz iki tek kişilik yatak odası, oturma odası ve mutfak ile engelli standartlarına uygun banyo ve tuvaletten oluşur.', 'Yatak odaları ve ortak yaşam alanı, diğer dairelerimizde sunulan mobilya ve mutfak donanımına sahiptir.'] },
  { slug: 'tek-kisilik-odalar', group: 'Odalar', title: '1 Kişilik Odalar', description: 'Ceyce Residence 1 kişilik odalar ve ortak yaşam alanları.', intro: 'Kendinize ait, sakin bir çalışma ve yaşam alanı.', features: ['1 kişilik yatak odası', 'Banyo ve tuvalet', ...apartmentFeatures.slice(2)], content: ['1 kişilik odalarda sandıklı baza ve yatak, gardırop, çalışma masası ve komodin bulunur.', 'Oturma odası ve mutfakta koltuk takımı, yemek masası, LED TV, ankastre fırın, ocak, aspiratör, çift kapılı buzdolabı ve mutfak gereçleri yer alır.'] },
  { slug: '2-kisilik-odalar', group: 'Odalar', title: '2 Kişilik Odalar', description: 'Ceyce Residence iki kişilik odaların özellikleri.', intro: 'İki kişilik, ferah ve eksiksiz yaşam alanı.', features: ['İki sandıklı baza ve iki yatak', 'Gardırop, iki çalışma masası ve iki komodin', 'Banyo ve tuvalet', ...apartmentFeatures.slice(3)], content: ['İki kişilik odalarda iki sandıklı baza ve yatak, gardırop, iki çalışma masası ve iki komodin bulunur.', 'Oturma odası ve mutfak; koltuk takımı, yemek masası, LED TV, ankastre ürünler, çift kapılı buzdolabı ve mutfak gereçleriyle donatılmıştır.'] },
  { slug: 'spor-salonu', group: 'Hizmetlerimiz', title: 'Spor Salonu', description: 'Ceyce Residence spor salonu.', intro: 'Günün temposunu koruyabileceğiniz donanımlı spor alanı.', content: ['Spor salonumuzdan her gün 07.00–22.00 saatleri arasında, ihtiyacınız olan spor aletleriyle birlikte faydalanabilirsiniz.'] },
  { slug: 'camasirhane', group: 'Hizmetlerimiz', title: 'Çamaşırhane', description: 'Ceyce Residence sakinlerine özel çamaşırhane alanı.', intro: 'Günlük yaşamı kolaylaştıran, bina içindeki çamaşırhane.', content: ['Çamaşırhanemizdeki çamaşır makineleri ve kurutma makinelerinden faydalanabilirsiniz.'] },
  { slug: 'bavul-odasi', group: 'Hizmetlerimiz', title: 'Bavul Odası', description: 'Fazla eşyalarınız için Ceyce Residence bavul odası.', intro: 'Dönemlik eşyalarınız için düzenli ve güvenli depolama alanı.', content: ['Dairelerde fazlalık oluşturacak bavullarınızı kilitli ve kamera ile izlenen bavul odamızda saklayabilirsiniz.'] },
  { slug: 'misafir-dairesi', group: 'Hizmetlerimiz', title: 'Misafir Dairesi', description: 'Ceyce Residence misafir dairesi hakkında bilgi alın.', intro: 'Yakınlarınızı konforla ağırlayabileceğiniz özel alan.', content: ['Dört kişiye göre düzenlenmiş, eşyalı misafir dairemiz; rezidansımızda kalan kiracılarımızı ziyarete gelen annelerin iki gece ücretsiz konaklayabilmesi için hazırlanmıştır.'] },
];

export const navigation = [
  { label: 'Ana Sayfa', href: '/' },
  { label: 'Hakkımızda', href: '/hakkimizda/' },
  { label: 'Daireler', href: '/daireler/', children: pages.filter(p => p.group === 'Daireler') },
  { label: 'Odalar', href: '/odalar/', children: pages.filter(p => p.group === 'Odalar') },
  { label: 'Hizmetler', href: '/hizmetler/', children: pages.filter(p => p.group === 'Hizmetlerimiz') },
  { label: 'Galeri', href: '/galeri/' },
  { label: 'İletişim', href: '#iletisim' },
];
