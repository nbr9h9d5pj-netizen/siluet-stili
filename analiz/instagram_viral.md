# Instagram'da viral "What if" videoları: konu ve saniye saniye ölçüm

Tarih: 18 Aralık 2026. Kaynak: Instagram arama sonuçları ("what if", "what if your IQ", "what if silhouette animation", "stickman what if cinematic", "ya olsaydı"), yaklaşık 150 gönderi. Beğeni ve tarih gönderi sayfasından, izlenme profilin Reels sekmesinden okundu.
Ölçüm yöntemi `gorsel.md` ile aynı ölçüleri kullanıyor (parlaklık dilimleri, Lab kroma, renk aileleri, silüet payı, vinyet, sinema bandı, kesme, kamera). Kareler 1/8 saniyede bir, 72×128 küçültülmüş hâlde ölçüldü; ses 20 ms'lik dilimlerle. Ölçüm aracı: `../araclar/instagram_olcum.js`.

## 1. Kısa sonuç

1. **Instagram'da saf siyah silüet + sinema bandı görünümü neredeyse yok.** Viral "What if" Reels'lerin çoğu 3B (POV, iskelet, low-poly) ya da düz 2B. Bu görünüm Instagram'da boş bir alan.
2. **Silüete en yakın üç viral video** ölçüldü: gece mavisi 2B "IQ" videosu (2,6 Mn izlenme), izometrik silüet "Default Route" (5,7 Mn izlenme), tek renkli "Bunker" serisi (hesap 89 bin takipçi, Reels'leri 0,4 – 2,2 Mn).
3. **Küçük hesaplar tek videoyla patlıyor.** 3.789 takipçili hesap 5,7 Mn, 3.695 takipçili hesap 2,6 Mn izlenme aldı.
4. **Kafanın içindeki güç burada da kazanıyor.** "IQ" videoları kategorisinde en üstte (275 bin ve 296 bin beğeni). Ama Instagram'da absürt beden ve dünya senaryoları da çok büyük (1 Mn beğeni).
5. **Başlıkta sayı yine var:** IQ 100.000.000, 1.000.000, 1 saniye, 5. dakika, 287 dolar.
6. **YouTube'dan farkı:** kamera neredeyse hiç kıpırdamıyor (%71 – 97 sabit), görüntü çok daha karanlık (%30 – 48 çok karanlık piksel), ve video bir soruyla ya da A/B oylamasıyla bitiyor.

## 2. Son dönemde viral olan konular

Beğeni sırasıyla, gönderi tarihi 2026. Stil sütunu kapaktan ve videodan.

| Hesap | Konu | Beğeni | Tarih | Stil |
|---|---|---|---|---|
| whatifmerchant | Hayatın boyunca yaptığın bütün gazlar bir anda çıksa | 1 Mn | 4 Kas | 3B iskelet, absürt mizah |
| staticstickmen | (çöp adam "nasıl yapılır" anlatımı) | 612 B | 7 Kas | çöp adam |
| explanators | Dünya bir saniyeliğine dönmeyi bıraksa | 502 B | 6 Kas | |
| whatifimpact | Dev bir pop yıldızı küçülse | 452 B | 10 Kas | |
| ifversepov | Titanik'in 3.800 m üstünde yüzüyorsun, su çekiliyor | 411 B | 11 Ara | 3B birinci şahıs (hesabın en iyisi 7,1 Mn izlenme) |
| **2d_click** | **IQ'n 100.000.000'a çıksa** | **296 B (2,6 Mn izlenme)** | 25 Kas | **gece mavisi 2B, siyah kafalı karakter** |
| **afifafhamnir.ai** | **IQ'n 1.000.000'a çıksa** (aynı video) | **275 B** | 18 Kas | aynı |
| polystoriesdaily | Her gün 1 inç büyüse | 255 B | 21 Eki | low-poly |
| atlasofif | Annem bir günde 287 dolar gönderdi | 241 B | 1 Kas | |
| aftertime.earth | Biri hariç herkes kaybolsa | 231 B | 6 Kas | |
| whatif_pov | Bozuk para büyüklüğünde kara delik | 191 B | 8 Eki | |
| bohbox_ | Mars'ın suyu bitse | 166 B | 12 Ara | |
| badger.animation | Dünya Jüpiter kadar büyük olsa | 150 B | 2 Kas | |
| whatiflab3d | Dünya lavlaşırken 5. dakikayı geçebilir misin | 140 B | 10 Eki | 3B |
| **rob.motion.studio** | **Okul, üniversite, iş, emeklilik, ölüm: "varsayılan rota"** | **134 B (5,7 Mn izlenme)** | 25 Kas | **izometrik silüet figürler** |
| sim.whatif | Bütün erkekler kaybolsa | 116 B | 10 Eki | |
| **stickmotion.anim** | **Sığınakta 12 saat, kapıyı annenin sesi çalıyor** | **43 B** | 5 Kas | **tek renk çöp adam, A/B oylamalı seri** |
| stickmotion.anim | "In this town: The Shadow" 1. bölüm | 126 B (2,2 Mn izlenme) | 10 Ara | aynı seri dili |

**Türkçe "Ya … olsaydı":** hayal.cografyasi "Ya Türkiye bir gecede dünyanın …" (105 B), yaolsaydibilim "İstanbul'un bütün kedileri 10 kat …" (83 B), pekiyaolsaydi "Ya Güneş bir anda sönseydi?" (29 B), yasoyleolsaydi_ "Sabah uyandın, hesabında 5 milyon" (26 B), yaniaslinda.ig "Ya hiç ölmeseydin?" (13 B). Türkçede de kalıp aynı: tek bir değişiklik + sayı.

**Gözlemler**
- Aynı "IQ" videosu bir hafta arayla iki ayrı hesapta yayınlanmış, ikisi de 270 binin üstünde beğeni almış. İçerik kopyalanıyor; videoya kendi imzanı (karakter, renk, logo) koymak gerekiyor.
- Yorumlarda beğeni yine şakalara gidiyor: "1 milyon IQ'yu bana ver, cevabı bilirim" 58 bin, "Beynin patlar" 8 bin beğeni.
- Seri ve oylama işe yarıyor: stickmotion.anim videoları "A mı B mi? En çok oy 2. bölümü belirler" diye bitiriyor, en çok yorumu (1.859) bu oylama videosu almış.

## 3. Saniye saniye üç video

Ölçülerin Ifverse'in YouTube referans aralığıyla (`gorsel.md`) karşılaştırması:

| Ölçü | IQ 100.000.000 | Default Route | Bunker | Ifverse YouTube aralığı |
|---|---|---|---|---|
| Süre | 159 sn | 20,7 sn | 73,8 sn | 6 – 9 dk (hook 40 – 50 sn) |
| Ortanca parlaklık | 0,089 | 0,069 | 0,133 | 0,108 – 0,341 |
| En koyu %5 | 0,021 | 0,019 | 0,026 | 0,042 – 0,056 |
| Çok karanlık piksel (%) | **35,9** | **48,4** | **30,2** | 7,7 – 18,0 |
| Renk yoğunluğu, ortanca | **22,6** | 8,7 | **3,6** | 6,8 – 12,3 |
| Mavi-mor payı (%) | 82 (gece mavisi) | 15 (mavi) | 2 | 0,4 – 35,9 (mor) |
| Sıcak renk payı (%) | 0,6 | 0,8 | 3,6 | 2,3 – 22,4 |
| Silüet payı (%) | 1,9 | **41,5** | **45,0** | 10,1 – 32,2 |
| Vinyet (köşe/merkez) | 0,23 | 0,27 | 0,30 | 0,28 – 0,71 |
| Siyah bantlı kare (%) | 41 | 31 (üstte boşluk) | 5 | 99 – 100 |
| Kesme, 10 sn'de | 3,3 | 0,5 | 2,9 | 2,4 – 4,8 |
| Ortalama plan süresi | 2,9 sn | 10,3 sn | 3,4 sn | |
| Kamera sabit (%) | **91** | **71** | **97** | 23 – 45 |
| Seslendirme | var | **yok, sadece müzik** | var | var |
| Hece / sn (tahmini) | 3,3 | – | 2,9 | ~2 kelime / sn |
| Duraklama / dk (≥0,25 sn) | 20 | 0 | 25 | |
| Müzik yatağı (konuşma arası) | −35 dB (tepe −12) | sürekli, −18 dB taban | −35 dB (tepe −12) | |

Kalın: YouTube aralığının dışında.

### 3.1 IQ 100.000.000 (2d_click, 2,6 Mn izlenme, 159 sn)

Gece mavisi 2B. Karakterin kafası siyah bir daire, iki göz ve ağız; gövde kiremit rengi. Kamera hep sabit, hareketi sahnenin içindeki animasyon ve kesmeler veriyor. 53 kesme, ortalama 2,9 saniyede bir yeni görüntü.

| Saniye | Görüntü | Açı ve ışık |
|---|---|---|
| 0 – 1,4 | Karakter gece odasında uyuyor, pencerede ay ve şehir | geniş plan, göz hizası, ay ışığı arkadan |
| 1,4 – 5 | Kafa yakın planda, beyin parlıyor, üstte "IQ 178" sayacı artıyor | yakın plan, karşıdan, kafa etrafında hale |
| 5 – 7,9 | "IQ 1,000" üstü çiziliyor, altında "NOT" | yalnız yazı, yıldızlı arka plan |
| 7,9 – 10,4 | Başlık kartı: "What if your IQ reached 100,000,000", galaksi | sinema bandı kapanıyor, merkezde parlama |
| 10,4 – 15 | Beyin ağı, "Processing power ∞" | yakın, merkezden ışık |
| 15 – 19 | Karakter yapay zekâ robotunu tutuyor | geniş plan, oda, sıcak lamba |
| 19 – 22 | "All 7,000 languages: 00:03" | kafa yakın, arkada bulanık oda |
| 22 – 26 | Kara tahtada çözülmemiş denklemler, "Unsolved · 300 years" | geniş, iki bilim insanı şaşkın: **tanık tepkisi** |
| 28 – 33 | "Unknown to humanity", gülen yüz etrafında semboller | yakın |
| 35 – 42 | "Clean energy 10,000 GW", şehir siluetinin üstünde halka | geniş, gece şehri |
| 44 – 50 | "Day 30 · $411,636,921", gökdelende masa, para | geniş, pencere arkası şehir |
| 55 – 65 | **Dönüş:** "The universe is dying" | sinema bandı, galaksi |
| 72 – 100 | Kafa yakın, etrafında kâğıtlar uçuşuyor; "Them" | yakın, düz yüz: bedel |
| 115 – 130 | "New stars · New planets" | uzay |
| 140 – 150 | "Save humanity 00:07", dört karakter tepede | geniş, gece, ay |
| 157 – 159 | "What would you choose?" + yorum ve abone ol düğmesi | dört karakter, boş arka plan |

Yapı: sakin açılış → sayı artışı → başlık sorusu (8. sn) → her 3 saniyede bir yeni güç → dönüş ve bedel → izleyiciye soru. YouTube'daki dört adımlı hook burada da var, ama başlık kartı 8. saniyede geliyor.

### 3.2 Default Route (rob.motion.studio, 5,7 Mn izlenme, 20,7 sn)

Tek bir uzun plan ve tek bir kesme. Seslendirme yok; müzik sürekli, yazı ekranda.

| Saniye | Görüntü | Açı ve ışık |
|---|---|---|
| 0 – 3 | "The default route": okul → üniversite → iş → emeklilik → ölüm. Zincirli beyaz figürler döngüde yürüyor, biri sarı | üstten izometrik, koyu lacivert zemin, figürler kenar ışıklı |
| 3 – 13 | Kamera yavaş içeri itiyor ve geri çekiliyor; sarı figür zincirden kopuyor | izometrik, alan derinliği dar, karenin %41'i silüet |
| 13,5 | **Tek kesme:** sarı figür bir masada, düşünce balonunda zincirli hâli | göz hizası, monitör ışığı, pencerede gün batımı |
| 15 – 20 | Ekranda $0 → $500.000 → $1.000.000; "He decided to follow his own path" | sabit, sıcak sarı figür soğuk odada tek renk |

Neden çalışıyor: herkesin kendini bulduğu tek bir fikir, 3 saniyede okunuyor; kısa olduğu için tekrar tekrar izleniyor. Sıcak tek figür, soğuk kalabalık: renkle anlatım.

### 3.3 Bunker (stickmotion.anim, 73,8 sn)

Neredeyse tek renk (ortanca kroma 3,6), karakterler gri silüet. Ekranda sürekli saat ve geri sayım, altta 1 – 2 kelimelik sarı vurgulu altyazı.

| Saniye | Görüntü | Açı ve ışık |
|---|---|---|
| 0 – 1 | Önceki bölümün oylaması: "A: Sığınakta kal / B: Annene koş", "Impact in 7:42" | yalnız kart, bulanık sığınak |
| 1 – 6 | Karakter merdivende, fenerle kapağa bakıyor | alttan açı, tepeden tek lamba |
| 6 – 12 | Telefon ekranı 3:20; annesine mesaj "Not delivered" | ekran yakın planı, karanlık |
| 17 – 24 | Beyaz boşlukta iki silüet: geri dönüş | parlak beyaz, yumuşak gölge |
| 30 – 34 | "Hour 1", kapak açılana 22:59:58 | sığınak, sarı etiket |
| 44 – 48 | Kapı vuruluyor: "It's Mom" | merdiven, alttan, pembe vurgu |
| 55 – 60 | Telefon "One bar" | yakın |
| 68 – 74 | "A: Kapağı aç / B: Kapalı tut", "Follow for Part 3" | kart |

Neden çalışıyor: her bölüm bir oylamayla bitiyor, izleyici yorum yazmak ve takip etmek zorunda kalıyor. Altyazı ses kapalıyken de hikâyeyi taşıyor.

## 4. Bizim için çıkarımlar (siluet-stili)

1. **Dikey sürüm.** Motor şu an 1920×1080. Instagram için 1080×1920 bir kadraj gerekiyor; sinema bandı dikeyde her karede değil, başlık kartında ve güç anında kullanılabilir (IQ videosunda karelerin %41'i).
2. **Daha karanlık, daha sabit.** Instagram'daki örneklerde çok karanlık piksel %30 – 48 ve kamera %71 – 97 sabit. Yavaş itmeyi azaltıp hareketi sahnenin içine ve kesmelere taşımak gerekiyor; kesme hızı YouTube ile aynı (her ~3 sn).
3. **İlk 8 saniye:** sakin bir açılış karesi, hemen ardından yükselen bir sayı, 8. saniyeye kadar başlık sorusu.
4. **Altyazı şart.** 1 – 3 kelimelik, bir kelimesi renkli vurgulu yazı. Ses kapalı izleniyor.
5. **Sonu soru ya da oylama.** "Sen ne seçerdin?" ya da "A mı B mi? En çok oy 2. bölümü belirler." Seri, takip ettiriyor.
6. **Sıcak tek figür, soğuk dünya.** Default Route'taki sarı figür ve IQ videosundaki kiremit gövde: kahramanı tek sıcak renkle ayırmak, bizim silüet stiline doğrudan uyuyor.
7. **Konu adayları:** "Ya IQ'n her gün 10 katına çıksaydı?", "Ya 7.000 dilin hepsini 3 saniyede öğrenseydin?", "Ya her şeyi 1 saniye önceden görseydin?", "Varsayılan rotadan çıkan adam" tipi hayat yorumu, "Sığınakta 12 saat" tipi A/B oylamalı seri.

## 5. Sınırlar

- Instagram arama sonuçları kişiselleştirilmiş; bu liste "en çok izlenenler" değil, aramalarda görünen viral örnekler.
- Seslendirmenin metni çıkarılamadı (Instagram metin vermiyor, ortamda konuşma tanıma modeli yok). Konuşma oranı ve hece hızı ses zarfından tahmin; müzik varken sapabilir.
- Kamera hareketi 72×128 karelerde ölçüldü; çok yavaş itmeler (kare başına %0,05) bu çözünürlükte "sabit" görünebilir.
- Videolar indirilmedi, repoya konmadı; ölçüm tarayıcıda yapıldı.
