# 🦸‍♂️ ComicStore - eCommerce de Cómics

Proyecto de eCommerce desarrollado con **React** y **Vite**, diseñado para la venta de historietas y mangas. Este proyecto incluye navegación dinámica, gestión de estado global para un carrito de compras, panel de administración protegido y consumo de datos en tiempo real desde una base de datos en la nube.

---

## 🚀 Características Principales

- **Catálogo Dinámico:** Los productos se cargan directamente desde **Firebase (Firestore)**.
- **Navegación Fluida:** Implementada con `react-router-dom` para transiciones sin recargas (SPA).
- **Carrito de Compras:** Gestión del estado global utilizando **Context API** (agregar productos, calcular totales y cantidades).
- **Gestión de Stock Atómica:** Descuento de inventario seguro en Firebase utilizando `writeBatch` para evitar stock negativo al finalizar compras.
- **Autenticación y Rutas Protegidas:** Integración con **Firebase Auth** para restringir el acceso a vistas privadas, como el carrito de compras y el panel de administración.
- **Panel de Administración (CRUD):** Interfaz exclusiva para usuarios logueados que permite cargar y eliminar productos de la base de datos en tiempo real.
- **Manejo de Promesas:** Estados de *Loading* (Cargando) y *Error* controlados durante el consumo de la base de datos, con alertas interactivas.

---

## 🛠️ Tecnologías y Herramientas

| Categoría | Tecnología |
|---|---|
| **Frontend** | React 18 (Vite) |
| **Estilos e UI** | CSS3, React-Bootstrap, React-Icons |
| **Alertas** | SweetAlert2 |
| **Ruteo** | React Router Dom v6 |
| **Base de Datos y Auth** | Firebase (Cloud Firestore & Authentication) |
| **Gestor de Paquetes** | pnpm |

---

## ⚙️ Instalación y Ejecución Local

Sigue estos pasos para clonar y ejecutar el proyecto en tu entorno local:

### 1. Clonar el repositorio

```bash
git clone https://github.com/Lucho8/e-commerce-entrega-final
```


### 2. Navegar al directorio del proyecto

```bash
cd e-commerce-entrega-final
```

### 3. Instalar las dependencias

Este proyecto utiliza `pnpm`. Ejecuta el siguiente comando para instalar todas las dependencias necesarias:

```bash
pnpm install
```

### 4. Configurar las variables de firebase

estan todas ya escritas en `src/firebase/config.js` (esto no se hace pero por el proyecto lo dejo)

### 5. Iniciar el servidor de desarrollo

```bash
pnpm dev
```

El proyecto estará disponible en `http://localhost:5173/` (o el puerto que asigne Vite).

---

## 📦 Estructura del Proyecto (Feature Folders)

El proyecto sigue una arquitectura modular donde cada componente tiene su propia carpeta con su archivo lógico (`.jsx`) y sus estilos (`.css`):

```
src/
 ┣ components/       # Componentes reutilizables (NavBar, CartWidget, ProtectedRoute, etc.)
 ┣ context/          # Estados globales (CartContext, AuthContext)
 ┣ firebase/         # Configuración y conexión a Firestore/Auth
 ┣ pages/            # Vistas principales (Home, Cart, Login, AdminPanel, ItemList, ItemDetail)
 ┗ App.jsx / main.jsx
```

---

## 👨‍💻 Autor

Desarrollado por **Lucho** como proyecto final práctico de React para **Talento Tech**.