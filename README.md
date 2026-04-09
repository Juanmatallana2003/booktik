# BookIt - Sistema de Reservas de Citas

Aplicacion web full stack para gestionar servicios y reservas de citas de clientes. Permite consultar servicios disponibles, registrar citas, listar citas registradas, filtrar por estado, marcar citas como atendidas y cancelar citas.

## Tecnologias

- **Frontend:** React 18 + Vite, servido con Nginx
- **Backend:** Java 21 + Spring Boot 3.4
- **Base de datos:** PostgreSQL 17

## Imagenes en Docker Hub

- Frontend: [juandbernal2018/bookit-frontend](https://hub.docker.com/r/juandbernal2018/bookit-frontend)
- Backend: [juandbernal2018/bookit-backend](https://hub.docker.com/r/juandbernal2018/bookit-backend)

## Como ejecutar la aplicacion

```bash
docker compose up -d
```

## URLs de acceso

- **Frontend:** http://localhost:8080
- **Backend (health):** http://localhost:3000/health
