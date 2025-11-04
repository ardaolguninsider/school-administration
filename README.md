# 🏫 School Administration API

Bu proje, bir okul yönetim sisteminin **backend API** kısmını içerir.  
Kullanıcılar (yöneticiler) kayıt olabilir, giriş yapabilir, tokenlarını yenileyebilir ve öğrenci ekleyebilirler.

---

## 🚀 Teknolojiler

- **Node.js** (Express.js framework)
- **MySQL** (veritabanı)
- **JWT** (kimlik doğrulama)
- **bcrypt** (şifreleme)
- **dotenv** (ortam değişkenleri)

---

## ⚙️ Kurulum

### 1️⃣ Projeyi klonla
```bash
git clone https://github.com/<kullanıcı-adın>/school-administration.git
cd school-administration
```

### 2️⃣ Bağımlılıkları yükle
```bash
npm install
```

### 3️⃣ .env dosyasını oluştur
Aşağıdaki örneğe göre `.env` dosyanı oluştur:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=school_db
ACCESS_TOKEN_SECRET=access_secret_key
REFRESH_TOKEN_SECRET=refresh_secret_key
```

### 4️⃣ Sunucuyu başlat
```bash
npm run start
```

API artık şu adreste çalışıyor:
👉 `http://localhost:3000`

---

## 🔐 Kimlik Doğrulama Endpoint’leri

### 1️⃣ **Register** — Yeni yönetici oluştur
```bash
curl -X POST http://localhost:3000/api/auth/register   -H "Content-Type: application/json"   -d '{
    "name": "Arda",
    "lastname": "Olgun",
    "email": "ardaolgun28@gmail.com",
    "phone": "5368550068",
    "password": "14102811Gs?"
  }'
```

🟢 **Başarılı Yanıt:**
```json
{
  "success": true,
  "message": "Manager registered successfully"
}
```

---

### 2️⃣ **Login** — Giriş yap ve token al
```bash
curl -s -X POST http://localhost:3000/api/auth/login   -H "Content-Type: application/json"   -d '{
    "emailOrPhone": "ardaolgun28@gmail.com",
    "password": "14102811Gs?"
  }'
```

🟢 **Yanıt:**
```json
{
  "data": {
    "user": { "id": 1, "name": "Ardababa", "lastname": "Olgundur", "email": "ardaolgun28@gmail.com", "phone": "5368550068" },
    "accessToken": "<ACCESS_TOKEN>",
    "refreshToken": "<REFRESH_TOKEN>"
  }
}
```

---

### 3️⃣ **Token** — Geçerli token’ı doğrula
```bash
curl -X GET http://localhost:3000/api/auth/token   -H "Authorization: Bearer <ACCESS_TOKEN>"
```

✅ Geçerli ise token'ı döndürür.

---

### 4️⃣ **Refresh Token** — Yeni access token üret
```bash
curl -v -X POST http://localhost:3000/api/auth/refresh-token   -H "Content-Type: application/json"   -d '{
    "refreshToken": "<REFRESH_TOKEN>"
  }'
```

🟢 **Yanıt (201 Created)**  
Yeni access token üretilir.

---

### 5️⃣ **Logout** — Oturumu sonlandır
```bash
curl -v -X POST http://localhost:3000/api/auth/logout   -H "Authorization: Bearer <ACCESS_TOKEN>"
```

🟢 **Yanıt (201 Created)**  
Refresh token geçersiz kılınır.

---

## 👨‍🎓 Öğrenci Endpoint’leri

### 6️⃣ **Öğrenci ekle**
```bash
curl -X POST http://localhost:3000/api/students   -H "Authorization: Bearer <ACCESS_TOKEN>"   -H "Content-Type: application/json"   -d '{
    "name": "Mehmet",
    "lastname": "Yılmaz",
    "identityNumber": "12345678901"
  }'
```

🟢 **Yanıt:**
```json
{
  "success": true,
  "message": "Student created successfully"
}
```

---

### 7️⃣ **Öğrencileri listele (opsiyonel)**
Bu endpoint proje sürümüne göre değişebilir:
```bash
curl -X GET http://localhost:3000/api/students   -H "Authorization: Bearer <ACCESS_TOKEN>"
```

---

### 8️⃣ **Auth Guard (Token testi)**
```bash
curl -X GET http://localhost:3000/api/auth/guard   -H "Authorization: Bearer <ACCESS_TOKEN>"
```

🟢 **Yanıt:**
```json
{ "success": true, "message": "Token is valid" }
```

---

## 🧱 Veritabanı Yapısı (MySQL)

### `managers` tablosu
| Alan | Tip | Açıklama |
|------|-----|----------|
| id | INT | Primary key |
| name | VARCHAR(50) | Yöneticinin adı |
| lastname | VARCHAR(50) | Soyadı |
| email | VARCHAR(100) | E-posta adresi |
| phone | VARCHAR(15) | Telefon numarası |
| password | VARCHAR(255) | Şifre (bcrypt hash) |

### `students` tablosu
| Alan | Tip | Açıklama |
|------|-----|----------|
| id | INT | Primary key |
| name | VARCHAR(50) | Öğrenci adı |
| lastname | VARCHAR(50) | Soyadı |
| identityNumber | VARCHAR(11) | TC kimlik numarası |

---

## 🧩 Katkıda Bulunma

1. Forkla 🍴  
2. Yeni bir branch oluştur:  
   ```bash
   git checkout -b feature/yenilik
   ```
3. Değişiklikleri kaydet ve gönder:  
   ```bash
   git commit -m "Yeni özellik eklendi"
   git push origin feature/yenilik
   ```
4. Pull Request oluştur.

---

## 📄 Lisans
Bu proje **MIT License** altında lisanslanmıştır.

---

🧠 **Hazırlayan:**  
**Arda Olgun**  
📧 arda.olgun@useinsider.com 