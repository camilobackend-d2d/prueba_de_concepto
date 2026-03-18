
# Instrucciones de Despliegue

## Instalacion

Ejecuta `pnpm install` en cada una de las tres carpetas del proyecto:

```bash
cd externo
pnpm install

cd interno
pnpm install

cd web_comp
pnpm install
```

## Ejecucion del Proyecto

### Externo e Interno

Inicia el servidor de desarrollo:

```bash
pnpm run dev
```

### Componente Web

Navega a la carpeta `dist` y sirvela:

```bash
cd web_comp/dist
pnpx serve . -l 5002
```

## Desarrollo Local

Todos los componentes estan configurados para ejecutarse localmente en `localhost`. Asegurate de acceder a la aplicacion mediante direcciones `localhost` y no por direcciones IP para un funcionamiento correcto.

## Uso

La visualizacion principal del flujo se realiza desde el proyecto `externo`, que actua como host de la integracion.

En esta prueba de concepto se muestran varias formas de incrustar el widget, por ejemplo:

- Incrustacion por `iframe`.
- Integracion mediante Componente Web.

En el estado actual, solo se ha programado la funcion del boton Sincronizar datos; el resto de acciones del widget se consideran de demostracion y no tienen logica funcional completa.

