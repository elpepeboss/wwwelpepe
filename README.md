# wwwelpepe

Statyczna strona „w budowie” w stylu cyberpunk. Bez etapu budowania: czyste HTML, CSS i JS.

## Struktura

```
index.html            # znaczniki strony
assets/css/style.css  # style
assets/js/main.js     # animacja terminala i paska postępu
.github/workflows/    # deploy na hosting OVH
```

## Podgląd lokalny

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Publikacja

Ręcznie: GitHub → Actions → **Deploy na OVH** → **Run workflow**.
Wysyła pliki przez SFTP do `www/` na hostingu OVH i usuwa z serwera pliki, których nie ma w repo
(poza `.well-known/` i `.ovhconfig`).

Wymagane sekrety repozytorium: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`.
