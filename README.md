# UserHub

Aplicación Angular que lista usuarios desde una API pública y utiliza **interceptores y pipes personalizados**.

## Características
- **Interceptor HTTP:** agrega header `X-App-Name: UserHub`, muestra logs de envío y respuesta, maneja errores 404/500.
- **Pipes personalizados:**
  - `capitalizeName`: capitaliza los nombres.
  - `filterByCity`: filtra usuarios por ciudad.
- **UI:** tarjetas con filtro de ciudad y estilos en SCSS.

## Ejecución
```bash
npm install
ng serve

