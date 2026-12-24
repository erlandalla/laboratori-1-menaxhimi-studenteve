
# Specifikimi i REST API

## 1. Informacioni i përgjithshëm

- Emri: Student Management API
- Versioni: 1.0
- Protokolli: HTTP
- Formati: JSON
- Base URL: http://localhost:3000/api

## 2. Endpoint-et

| Metoda | Endpoint | Përshkrimi | Suksesi |
|---|---|---|---|
| GET | /health | Statusi i serverit | 200 |
| GET | /studentet | Lista e studentëve | 200 |
| GET | /studentet/:id | Studenti sipas ID | 200 |
| POST | /studentet | Regjistrimi | 201 |
| PUT | /studentet/:id | Modifikimi | 200 |
| DELETE | /studentet/:id | Fshirja | 204 |
| GET | /grupet | Lista e grupeve | 200 |
| GET | /lendet | Lista e lëndëve | 200 |
| GET | /regjistrimet | Lista e regjistrimeve | 200 |

## 3. Kontrolli i serverit

GET /api/health

Përgjigjja e pritshme:

```json
{
  "success": true,
  "status": "OK",
  "service": "Student Management API",
  "version": "1.0"
}
```

Ky endpoint është publik dhe nuk ekspozon
të dhëna të studentëve.

## 4. Regjistrimi i studentit

POST /api/studentet

Content-Type: application/json

Request Body:

```json
{
  "nr_matrikullimi": "ST009",
  "emri": "Alban",
  "mbiemri": "Test",
  "email": "alban@example.com",
  "grupi_id": 1
}
```

Vlera e grupi_id duhet t'i referohet
një grupi ekzistues në databazë.

Response: 201 Created

```json
{
  "success": true,
  "message": "Studenti u regjistrua me sukses.",
  "data": {
    "id": 9,
    "nr_matrikullimi": "ST009",
    "emri": "Alban",
    "mbiemri": "Test",
    "email": "alban@example.com",
    "grupi_id": 1
  }
}
```

ID-ja e kthyer është vetëm shembull.
Identifikuesi real gjenerohet nga PostgreSQL.

## 5. Kërkimi dhe filtrimi

GET /api/studentet?kerko=Alban

GET /api/studentet?grupi_id=1

GET /api/studentet?kerko=Alban&grupi_id=1

## 6. Modifikimi

PUT /api/studentet/:id

Kërkesa përmban të gjitha fushat
e modifikueshme të studentit.

## 7. Fshirja

DELETE /api/studentet/:id

Response: 204 No Content

Përgjigjja nuk përmban trup JSON.

## 8. Autentikimi

Endpoint-et që aksesojnë të dhëna
kërkojnë një token të vlefshëm.

Authorization: Bearer TOKEN_I_PERDORUESIT

Token-i sigurohet nga Supabase Auth.

Backend-i verifikon token-in dhe respekton
politikat ekzistuese të autorizimit dhe RLS.

## 9. Menaxhimi i gabimeve

| Kodi | Përshkrimi |
|---|---|
| 400 | Kërkesë e pavlefshme |
| 401 | Autentikim i munguar ose i pavlefshëm |
| 403 | Akses i ndaluar |
| 404 | Burimi nuk ekziston |
| 409 | Konflikt ose dublikatë |
| 500 | Gabim i brendshëm i serverit |

Shembull i përgjigjes së gabimit:

```json
{
  "success": false,
  "message": "Numri i matrikullimit ekziston."
}
```

## 10. Rregullat e API-së

- Përdorimi i metodave standarde HTTP.
- Përdorimi i formatit JSON.
- Validimi i të dhënave hyrëse.
- Verifikimi i autentikimit.
- Kontrolli i autorizimit.
- Respektimi i kufizimeve PostgreSQL.
- Mos-ekspozimi i gabimeve të brendshme.
- Përdorimi i kodeve të sakta HTTP.

## 11. Statusi

Ky dokument përfaqëson specifikimin
e planifikuar të REST API.

Implementimi dhe verifikimi realizohen
në commit-et pasardhëse të Laboratorit 6.
