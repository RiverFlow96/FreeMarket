# FreeMarket

**Español** · [English](README.en.md)

Proyecto de portafolio que conecta un escaparate de marketplace en React y TypeScript con una API REST en Django.

[Abrir la demo](https://freemarket.riverflow.dpdns.org/demo) · [Ver el catálogo](https://freemarket.riverflow.dpdns.org/products)

La demo permite buscar, ordenar y guardar seis productos ficticios en memoria. El catálogo de ejemplo también aparece cuando no hay publicaciones disponibles. Los productos de ejemplo nunca se envían a la API.

## Arquitectura

- [`frontend/`](frontend/): interfaz React, TypeScript y Vite. La compilación ejecuta TypeScript y Vite; Vitest cubre las pruebas del frontend.
- [`backend/`](backend/): API REST con Django y Django REST Framework, con aplicaciones para usuarios, categorías y productos.

## Desarrollo del frontend

Desde la raíz del repositorio:

```bash
cd frontend
npm install
npm run dev
```

Usa `npm run build` para compilar y `npm run test:run` para ejecutar Vitest. Para instalar las dependencias del backend, usa Python 3.12 o posterior y el archivo [`backend/requirements.txt`](backend/requirements.txt); configura el entorno antes de ejecutar las migraciones.

## Comandos del backend

Todos los comandos deben ejecutarse desde la carpeta `backend/`:

### Servidor de desarrollo
```bash
cd backend
python manage.py runserver
```

### Crear migraciones
```bash
cd backend
python manage.py makemigrations
python manage.py migrate
```

### Crear superusuario
```bash
cd backend
python manage.py createsuperuser
```

### Aplicar check
```bash
cd backend
python manage.py check
```

## Configuración de Apps

Las aplicaciones en `INSTALLED_APPS` usan rutas relativas desde `backend/`:

```python
INSTALLED_APPS = [
    'apps.users',
    'apps.categories',
    'apps.products',
]
```

El `name` en cada `apps.py` debe coincidir con la ruta:

```python
# apps/users/apps.py
name = 'apps.users'
```

## Corrección de Errores

### Error: ModuleNotFoundError: No module named 'apps'

Este error ocurría porque:
1. El archivo `manage.py` estaba fuera de la carpeta `backend/`
2. Las rutas en `INSTALLED_APPS` no coincidían con los `name` en `apps.py`
3. Referencias a `backend.config` en lugar de `config` en settings

### Solución aplicada

1. Mover `manage.py` dentro de `backend/`
2. Usar rutas relativas en `INSTALLED_APPS` (`apps.users` en lugar de `backend.apps.users`)
3. Actualizar `ROOT_URLCONF` y `WSGI_APPLICATION` a rutas relativas
4. Actualizar `DJANGO_SETTINGS_MODULE` en `wsgi.py` y `asgi.py`
5. Sincronizar el `name` en cada `apps.py` con la ruta en `INSTALLED_APPS`

## API Endpoints

- `/admin/` - Panel de administración Django
- `/api-auth/` - Login/logout para DRF
