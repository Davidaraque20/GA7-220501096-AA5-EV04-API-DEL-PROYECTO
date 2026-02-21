# Cómo subir este proyecto a tu repositorio

## Qué se sube (y qué no)

Sube **toda la carpeta del proyecto** (`evidencia`). El archivo `.gitignore` ya está configurado para que **no** se suban:

- `node_modules/` (dependencias; se reinstalan con `npm install`)
- `data/` (datos locales; cada quien corre `npm run init-db`)
- `.env` (variables de entorno; se usa `.env.example` como plantilla)

## Archivos y carpetas que SÍ deben estar en el repositorio

```
evidencia/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
├── ENDPOINTS.md
├── REPOSITORIO.txt
├── docs/
│   └── MEMORY.md
├── postman/
│   └── PROMEDIO-API.postman_collection.json
├── src/
│   ├── app.js
│   ├── server.js
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── utils/
└── AA5-EV04/
    └── (archivos de evidencia)
```

## Pasos para subir a GitHub (u otro Git)

1. **Inicializar Git** (si aún no lo has hecho):
   ```bash
   cd "C:\Users\super\Downloads\DAVID ARAQUE\evidencia"
   git init
   ```

2. **Añadir todo** (respetando .gitignore):
   ```bash
   git add .
   ```

3. **Primer commit**:
   ```bash
   git commit -m "Proyecto PROMEDIO API - evidencia AA5-EV04"
   ```

4. **Conectar con tu repositorio** (cambia la URL por la tuya):
   ```bash
   git remote add origin https://github.com/TU_USUARIO/NOMBRE_REPO.git
   ```

5. **Subir el código**:
   ```bash
   git branch -M main
   git push -u origin main
   ```

6. **Copiar la URL del repo** y pegarla en el archivo `REPOSITORIO.txt` para la entrega de la evidencia.

---

**Nota:** No subas el **video** ni el **PDF de pantallazos** al repositorio del código; esos van solo en la carpeta comprimida de la evidencia.
