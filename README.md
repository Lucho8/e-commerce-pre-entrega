# 🦸‍♂️ ComicStore - eCommerce de Cómics

Proyecto de eCommerce desarrollado con **React** y **Vite**, diseñado para la venta de historietas y mangas. Este proyecto incluye navegación dinámica, gestión de estado global para un carrito de compras y consumo de datos en tiempo real desde una base de datos en la nube.

## 🚀 Características Principales

* **Catálogo Dinámico:** Los productos se cargan directamente desde **Firebase (Firestore)**.
* **Navegación Fluida:** Implementada con `react-router-dom` para transiciones sin recargas (SPA).
* **Carrito de Compras:** Gestión del estado global utilizando **Context API** (agregar productos, calcular totales y cantidades).
* **Rutas Protegidas:** Simulación de autenticación para restringir el acceso a la vista del carrito.
* **Manejo de Promesas:** Estados de *Loading* (Cargando) y *Error* controlados durante el consumo de la base de datos.
* **Diseño Dark Mode:** Interfaz moderna y minimalista construida con CSS puro y variables globales (arquitectura Feature Folders).

---

## 🛠️ Tecnologías y Herramientas

* **Frontend:** React 18 (Vite)
* **Estilos:** CSS3 (Variables globales y módulos por componente)
* **Ruteo:** React Router Dom v6
* **Base de Datos:** Firebase / Cloud Firestore
* **Gestor de Paquetes:** pnpm

---

## 📦 Estructura del Proyecto (Feature Folders)

El proyecto sigue una arquitectura modular donde cada componente tiene su propia carpeta con su archivo lógico (`.jsx`) y sus estilos (`.css`):

```text
src/
 ┣ components/       # Componentes reutilizables (NavBar, CartWidget, Item, etc.)
 ┣ context/          # Estados globales (CartContext, AuthContext)
 ┣ firebase/         # Configuración y conexión a Firestore
 ┣ pages/            # Vistas principales (Home, Cart, ItemListContainer, ItemDetailContainer)
 ┗ App.jsx / main.jsx

 👨‍💻 Autor
Desarrollado como proyecto práctico de React.