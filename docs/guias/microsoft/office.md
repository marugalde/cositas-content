---
layout: doc
lastUpdated: false
description: Guía detallada sobre como Descargar, instalar y activar Microsoft Office de forma sencilla
slug: Guía Microsoft Office
---

# Descargar, instalar y activar Microsoft Office

## Descargar Microsoft Office

Descarga el siguiente archivo ISO

<img src="/img/posts/office/meganz.webp" alt="Archivo ISO" fetchpriority="high" />
<DownloadFile label="Descargar ISO" href="https://tourl.short.gy/office" loading="lazy" />

## Instalar Microsoft Office

::: warning Aviso
Para evitar cualquier tipo de problema, en caso de tener algun Microsoft Office
instalado, primero **debes desinstalar** el Microsoft Office que tienes instalado.
:::

Haz doble clic en el archivo que acabas de descargar

<img src="/img/posts/office/iso.webp" alt="ISO" loading="lazy"/>

Haz doble click en el archivo **"Office Tool Plus.exe"**

<img src="/img/posts/office/contenido_iso.webp" alt="Contenido ISO Microsoft Office" loading="lazy" />

Pulsa en **Sí** para comenzar la instalación

<img src="/img/posts/office/confirmar.webp" alt="Confirmar"  loading="lazy" />

Espera unos minutos a que termine la instalación y sigue leyendo para activarlo.

<img src="/img/posts/office/progreso.webp" alt="Progreso"  loading="lazy" />
Una vez termina la instalación, puedes cerrar todas las ventanas que se abrireron.

<img src="/img/posts/office/instalacion_terminada.webp" alt="Fin"  loading="lazy" />

## Activar Microsoft Office

### Escoge método 1 o 2

<Tabs :labels="['Método 1: PowerShell (Recomendado)', 'Método 2: Tradicional (sin conexión)']">
<Tab>

Haga clic con el botón derecho en el menú de inicio de Windows y seleccione
**Windows PowerShell (Administrador)** o **Terminal (Administrador)**
Copia y pega el siguiente código y presiona enter

```powershell
irm https://get.activated.win | iex
```

<img src="/img/posts/office/irm.webp" alt="Terminal"  loading="lazy" />

</Tab>
<Tab>

Descarga el **[siguiente archivo](https://github.com/massgravel/Microsoft-Activation-Scripts/archive/refs/heads/master.zip)**.
Extrae el contenido del archivo que has descargado
Entra en **Microsoft-Activation-Scripts-master** y verás la carpeta **MAS** y
dentro de esta encontrarás **All-In-One-Version-KL**
Dentro de la carpeta **"All-In-One-Version-KL"** econtrarás un archivo llamado
**MAS_AIO.cmd**.
Haz clic derecho en el archivo llamado **MAS_AIO.cmd** y pulsa
"**Ejecutar como administrador**"

<img src="/img/posts/office/mas_aio_cmd.webp" alt="MAS_AIO.cmd"  loading="lazy" />

</Tab>
</Tabs>

Independientemente del métoddo escogido, si has seguido bien los pasos, debería
abrirse la siguiente ventana:

- Pulsa el botón número 2

<img src="/img/posts/office/ohook.webp" alt="Pulsa 2"  loading="lazy" />

- Pulsa el botón número 1

<img src="/img/posts/office/install_ohook.webp" alt="Selecciona install ohook"  loading="lazy" />

Si todo ha ido bien, debería aparecer el mensaje **"Office is permanently activated"**
Pulsa una tecla para volver al menú anterior

<img src="/img/posts/office/activated.webp" alt="Éxito activación"  loading="lazy" />

- Pulsa el número 0 para salir

<img src="/img/posts/office/exit.webp" alt="Pulsa 0 para salir"  loading="lazy" />

### Comprobar activación Office

Abre el Word/Excel/Powerpoint
Pulsa aceptar en las ventanas que aparezcan
En la parte izquierda abajo , haz clic en **"Cuenta"**

<img src="/img/posts/office/excel.webp" alt="Excel"  loading="lazy" />

Comprueba que arriba, en la parte derecha pone "**Producto de suscripción**"

<img src="/img/posts/office/producto_activado.webp" alt="Producto de suscripción"  loading="lazy" />
