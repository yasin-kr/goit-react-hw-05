# CineGlow Film Arama

React ve Vite ile geliştirilmiş duyarlı bir film arama uygulaması. Uygulama TMDB API üzerinden trend filmleri listeler, anahtar kelimeye göre film araması yapar ve seçilen film için detay, oyuncu kadrosu ve inceleme bilgilerini gösterir.

## Özellikler

- Ana sayfada günün trend filmleri
- URL query parametresi ile çalışan film araması
- Afiş, çıkış yılı, puan, özet ve tür bilgilerini içeren film detay sayfası
- Film detay sayfası altında iç içe cast ve reviews bölümleri
- Kullanıcının geldiği sayfayı koruyan Go back navigasyonu
- Mobil, tablet ve masaüstü ekranlara uyumlu tasarım
- Yüklenme, hata ve boş veri durumları
- `React.lazy` ve `Suspense` ile route bazlı kod bölme
- TMDB token bilgisinin Vite environment variable ile yönetilmesi

## Kullanılan Teknolojiler

- React
- Vite
- React Router
- Axios
- React Icons
- React Spinners
- CSS Modules

## Kurulum

Bağımlılıkları yükleyin:

```bash
npm install
```

Proje kökünde `.env` dosyası oluşturup TMDB read access token değerini ekleyin:

```env
VITE_TMDB_TOKEN=your_tmdb_api_read_access_token
```

Geliştirme sunucusunu başlatın:

```bash
npm run dev
```

Production build alın:

```bash
npm run build
```

Lint kontrolünü çalıştırın:

```bash
npm run lint
```

## Proje Yapısı

```txt
src/
  components/
    App/
    MovieCast/
    MovieList/
    MovieReviews/
    Navigation/
    PuffLoader/
  pages/
    HomePage/
    MovieDetailsPage/
    MoviesPage/
    NotFoundPage/
  services/
    movieApi.js
  index.css
  main.jsx
```

Her component ve page kendi klasöründe JSX dosyası ve CSS module dosyası ile tutulur.

## Ortam Değişkenleri

TMDB token şu değişkenden okunur:

```txt
VITE_TMDB_TOKEN
```

Vercel deploy sırasında aynı değişkenin proje environment settings bölümüne eklenmesi gerekir. Lokal `.env` dosyası Git tarafından takip edilmez.

## API

Uygulamada kullanılan TMDB endpointleri:

- `/trending/movie/day`
- `/search/movie`
- `/movie/{movieId}`
- `/movie/{movieId}/credits`
- `/movie/{movieId}/reviews`

Film görselleri TMDB image base URL ile oluşturulur:

```txt
https://image.tmdb.org/t/p/w500
```
