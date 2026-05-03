# Casa del Deudor

Sitio web corporativo estatico, responsive y listo para personalizar para una firma legal enfocada en deudas, embargos, cobros, reportes financieros y acompanamiento juridico.

## Estado del proyecto

La estructura general del proyecto esta bien planteada:

- `index.html` concentra la estructura del sitio.
- `assets/css/` esta modularizado por base, layout, componentes, secciones y utilidades.
- `assets/js/` separa configuracion (`config.js`) de comportamiento (`main.js`).
- `assets/img/` contiene marca e ilustraciones reutilizables.

No necesita proceso de compilacion ni dependencias para funcionar.

## Estructura actual

```text
Pagina Web Casa Del Deudor/
|-- index.html
|-- package.json
|-- README.md
`-- assets/
    |-- css/
    |   |-- styles.css
    |   |-- base/
    |   |   |-- reset.css
    |   |   `-- tokens.css
    |   |-- components/
    |   |   |-- buttons.css
    |   |   `-- cards.css
    |   |-- layout/
    |   |   `-- page.css
    |   |-- sections/
    |   |   |-- contact.css
    |   |   |-- content.css
    |   |   |-- footer.css
    |   |   |-- header.css
    |   |   `-- hero.css
    |   `-- utilities/
    |       `-- responsive.css
    |-- img/
    |   |-- brand-mark.svg
    |   `-- illustrations/
    |       |-- case-guidance.svg
    |       `-- hero-support.svg
    `-- js/
        |-- config.js
        `-- main.js
```

## Como correrlo en VS Code

### Opcion 1: con npm

Desde la terminal abierta en la carpeta del proyecto:

```bash
npm run dev
```

Luego abre en el navegador:

```text
http://localhost:5500
```

### Opcion 2: con Python

```bash
python -m http.server 5500
```

Luego abre:

```text
http://localhost:5500
```

### Opcion 3: abrir el archivo directo

Tambien puedes abrir `index.html` en el navegador, aunque para pruebas de formularios y comportamiento es mejor usar un servidor local.

## Archivos que vas a editar mas seguido

### Textos y contenido

Archivo: `index.html`

Aqui puedes cambiar:

- titulares
- subtitulos
- descripciones
- servicios
- testimonios
- textos del footer

### Datos del negocio

Archivo: `assets/js/config.js`

```js
business: {
  name: "Casa del Deudor",
  email: "contacto@casadeldeudor.com",
  phoneDisplay: "+57 300 123 4567",
  phoneLink: "+573001234567",
  whatsappNumber: "573001234567",
  whatsappMessage: "Hola, quiero recibir asesoria legal sobre mi caso.",
  address: "Carrera 15 #93-47, Bogota, Colombia",
  schedule: "Lunes a viernes, 8:00 a.m. - 6:00 p.m.",
}
```

### Configuracion del formulario

Archivo: `assets/js/config.js`

```js
contact: {
  deliveryMode: "emailjs",
  fallbackEmail: "contacto@casadeldeudor.com",
  emailjs: {
    publicKey: "TU_PUBLIC_KEY",
    serviceId: "TU_SERVICE_ID",
    templateId: "TU_TEMPLATE_ID",
  },
}
```

Si no quieres usar EmailJS todavia, puedes dejar:

```js
deliveryMode: "mailto"
```

### Estilos

Entrada principal:

- `assets/css/styles.css`

Archivos por tipo:

- `assets/css/base/`: variables globales y reset
- `assets/css/layout/`: contenedores y secciones generales
- `assets/css/components/`: botones y tarjetas
- `assets/css/sections/`: estilos de bloques del sitio
- `assets/css/utilities/`: responsive

## Recomendaciones antes de publicar

1. Reemplazar telefono, correo, direccion y WhatsApp por los datos reales.
2. Configurar EmailJS o cambiar temporalmente a modo `mailto`.
3. Revisar textos legales y testimonios finales.
4. Probar el formulario y el menu movil en desktop y celular.
