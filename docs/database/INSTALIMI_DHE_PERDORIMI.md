
# Udhëzuesi i Instalimit dhe Përdorimit

## 1. Parakushtet

- Llogari GitHub.
- Llogari StackBlitz.
- Llogari Supabase.
- Shfletues Web.
- Lidhje me internetin.

## 2. Hapja e projektit

Klono repository ose hape në StackBlitz.

Repository:

https://github.com/erlandalla/laboratori-1-menaxhimi-studenteve

StackBlitz:

https://stackblitz.com/~/github.com/erlandalla/laboratori-1-menaxhimi-studenteve

## 3. Konfigurimi i databazës

1. Krijo një projekt Supabase.
2. Hap SQL Editor.
3. Ekzekuto skriptin e krijimit të tabelave.
4. Verifiko strukturën e databazës.
5. Ekzekuto skriptin e të dhënave fillestare.
6. Konfiguro autentikimin.
7. Krijo përdoruesin e autorizuar.
8. Apliko politikat përfundimtare të sigurisë.
9. Verifiko privilegjet dhe politikat RLS.

Skriptet e testimit SQL ekzekutohen veçmas.

Politikat e përkohshme të leximit publik të Commit 06
nuk duhet të riaplikohen pas politikave përfundimtare
të autentikimit dhe autorizimit.

## 4. Konfigurimi i aplikacionit

Nga Supabase Dashboard merr:

- Project URL.
- Publishable key ose legacy anon key.

Vendosi në konfigurimin e klientit Supabase.

Konfiguro gjithashtu klientin anonim të përdorur
nga paneli i testimit të sistemit.

Mos përdor:

- Secret key.
- Service role key.
- Fjalëkalimin e databazës në JavaScript.

## 5. Ekzekutimi

Në terminalin e StackBlitz:

```bash
npx --yes vite --host 0.0.0.0 --port 5173
```

Hap adresën e aplikacionit të gjeneruar nga StackBlitz.

## 6. Përdorimi i aplikacionit

1. Identifikohu me llogarinë e autorizuar.
2. Plotëso formularin e regjistrimit.
3. Zgjidh grupin e studentit.
4. Regjistro studentin.
5. Kontrollo listën e studentëve.
6. Kërko studentin.
7. Modifiko ose fshi rekordin sipas nevojës.
8. Përfundo sesionin duke klikuar Dil.

## 7. Ekzekutimi i testimit

Hap:

/tests/system.html

Identifikohu dhe kliko Ekzekuto testet.

Pas përfundimit, eksporto raportin CSV.

## 8. Zgjidhja e problemeve

| Problemi | Kontrolli |
|---|---|
| Failed to fetch | Interneti dhe URL e projektit |
| Invalid API key | Çelësi publik Supabase |
| Permission denied | Privilegjet dhe politikat RLS |
| Duplicate key | Matrikullimi ose emaili ekzistues |
| Foreign key violation | Ekzistenca e grupit ose lëndës |
| Invalid login credentials | Kredencialet e autentikimit |

## 9. Privatësia

Për ushtrimet laboratorike përdoren vetëm të dhëna
fiktive. Nuk publikohen të dhëna personale reale,
fjalëkalime apo kredenciale administrative.
