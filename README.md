# Lezzet Durağı

[Tek dosyalık demoyu indir](https://github.com/Luh4thaGod/my-first-project/releases/download/v1.0.0/my-first-project.html) · HTML dosyasını tarayıcıda açman yeterli.


Türkçe ürün araması ve etkileşimli sepet içeren restoran menüsü. HTML, CSS ve JavaScript ile geliştirildi. [Mobil görünüm](mobile.jpg)

![Lezzet Durağı menüsü](preview.jpg)

## Deneyin

1. Pizzalar kategorisinde “pesto” arayın ve ürünü iki kez ekleyin.
2. Sepeti açın. Toplam 510 TL olmalı. Bir adet çıkarınca tutar 255 TL’ye iner.
3. **Demoyu tamamla** ile sepeti sıfırlayın. Esc ile menüye dönebilirsiniz.

Bu bir arayüz demosudur. Sipariş göndermez, kart bilgisi istemez ve ödeme almaz. Sayfa yenilendiğinde sepet sıfırlanır.

## Teknik kararlar

- [Menü ve sepet](Projem/menu.js) aynı ürün listesini kullanır. Her ürüne ait adedi bir JavaScript Map içinde tutarak toplamı her değişiklikte yeniden hesaplıyorum.
- Arama, ürün ve malzeme adlarını Türkçe harf kurallarıyla karşılaştırır. Para biçimi için Intl.NumberFormat kullandım.
- [Yerleşimde](Projem/style.css) CSS Grid, sepette tarayıcının yerleşik dialog bileşeni kullanılır.

## Yerelde açma

Depoyu indirin ve [Projem/index.html](Projem/index.html) dosyasını tarayıcıda açın. Kurulum gerekmez.

Bu öğrenme projesini yapay zekâ desteğiyle geliştirdim. Kategori filtreleme, ürün adedi ve toplam hesaplama akışlarını masaüstü ve telefon genişliğinde tarayıcı testleriyle kontrol ettim.
