# ToTEM Configurator

[![GitHub Pages deployment](https://github.com/lsi-lastem/totem-configurator-web/actions/workflows/pages/pages-build-deployment/badge.svg?branch=main)](https://github.com/lsi-lastem/totem-configurator-web/actions/workflows/pages/pages-build-deployment)

[English](#english) · [Italiano](#italiano) · [Español](#español)

## English

ToTEM Configurator is the free LSI LASTEM tool for setting up and checking ToTEM environmental monitoring instruments. This repository hosts the public web app and its downloadable releases.

- [Open ToTEM Configurator](https://totem-configurator.lsi-lastem.com/)
- [Download the Windows x64 portable app](https://totem-configurator.lsi-lastem.com/#downloads) and check its requirements and SHA-256 checksum.
- [Read the English user manual](https://totem-configurator.lsi-lastem.com/manual/en.html), available from **User guide** in web releases that include it.

### Get started

1. Connect the ToTEM by USB. In a browser with Web Serial available, such as desktop Chrome or Edge, select **Connect USB** and select the device port. The app identifies the ToTEM and reads its general configuration.
2. Edit the configuration and select **Write**. Check the target serial number and confirm. The app reads back the configuration to verify the result.
3. Use **Open** and **Download** in the editor to work with JSON configuration files, including on browsers where **Connect USB** is unavailable. Use **Registry** to view locally saved devices and configurations.

For offline use on Windows, extract the portable ZIP and run `totem-configurator.exe`. The app uses Microsoft Edge WebView2. For USB connections, Windows must recognize the ToTEM as a serial port. Follow the driver installation instructions in the ZIP's `README.txt` if needed. Settings and saved configurations stay in your browser profile or in the desktop app's local storage. Export a file or registry backup to keep a copy or move it to another computer.

For help, include the app version shown under **About**, your browser or operating system, and the message shown by the app. [ToTEM product information](https://lsi-lastem.com/products/totem/) · [LSI LASTEM technical support](https://lsi-lastem.com/technical-support/).

## Italiano

ToTEM Configurator è lo strumento gratuito di LSI LASTEM per configurare e controllare gli strumenti di monitoraggio ambientale ToTEM. Questo repository ospita l'applicazione web pubblica e le versioni scaricabili.

- [Apri ToTEM Configurator](https://totem-configurator.lsi-lastem.com/)
- [Scarica l'applicazione portatile per Windows x64](https://totem-configurator.lsi-lastem.com/#downloads) e verifica requisiti e checksum SHA-256.
- [Leggi il manuale in italiano](https://totem-configurator.lsi-lastem.com/manual/it.html), accessibile da **Manuale** nelle versioni web che lo includono.

### Primi passi

1. Collega il ToTEM via USB. In un browser con Web Serial disponibile, come Chrome o Edge per desktop, seleziona **Collega USB** e scegli la porta dello strumento. L'applicazione identifica il ToTEM e legge la configurazione generale.
2. Modifica la configurazione e seleziona **Scrivi**. Verifica il numero di serie del destinatario e conferma. L'applicazione rilegge la configurazione per verificare il risultato.
3. Usa **Apri** e **Scarica** nell'editor per lavorare con i file di configurazione JSON, anche quando il browser non offre **Collega USB**. In **Registro** trovi gli strumenti e le configurazioni salvati localmente.

Per l'uso offline in Windows, estrai lo ZIP portatile e avvia `totem-configurator.exe`. L'applicazione usa Microsoft Edge WebView2. Per la connessione USB, Windows deve riconoscere il ToTEM come porta seriale. Se serve, segui le istruzioni per installare il driver nel file `README.txt` dello ZIP. Impostazioni e configurazioni salvate restano nel profilo del browser o nell'archivio locale dell'applicazione desktop. Esporta un file o un backup del registro per conservarne una copia o trasferirla su un altro computer.

Se hai bisogno di assistenza, indica la versione mostrata in **Info**, il browser o sistema operativo e il messaggio dell'applicazione. [Scheda prodotto ToTEM](https://lsi-lastem.com/it/prodotti/totem/) · [Assistenza tecnica LSI LASTEM](https://lsi-lastem.com/it/supporto-tecnico/).

## Español

ToTEM Configurator es la herramienta gratuita de LSI LASTEM para configurar y comprobar instrumentos de monitorización ambiental ToTEM. Este repositorio aloja la aplicación web pública y las versiones descargables.

- [Abrir ToTEM Configurator](https://totem-configurator.lsi-lastem.com/)
- [Descargar la aplicación portátil para Windows x64](https://totem-configurator.lsi-lastem.com/#downloads) y consultar los requisitos y la suma SHA-256.
- [Leer el manual en español](https://totem-configurator.lsi-lastem.com/manual/es.html) desde una versión web que incluya el español.

### Primeros pasos

1. Conecta el ToTEM por USB. En un navegador con Web Serial disponible, como Chrome o Edge de escritorio, selecciona **Conectar USB** y elige el puerto. La aplicación identifica el ToTEM y lee su configuración general.
2. Edita la configuración y selecciona **Escribir**. Comprueba el número de serie de destino y confirma. La aplicación vuelve a leer la configuración para comprobar el resultado.
3. Usa **Abrir** y **Descargar** en el editor para trabajar con archivos JSON, incluso cuando el navegador no ofrece **Conectar USB**. Abre **Registro** para consultar los dispositivos y las configuraciones guardados en el equipo.

Para trabajar sin conexión en Windows, extrae el ZIP portátil y ejecuta `totem-configurator.exe`. La aplicación requiere Microsoft Edge WebView2. Para la conexión USB, Windows debe reconocer el ToTEM como puerto de serie. Si es necesario, sigue las instrucciones de instalación del controlador en el archivo `README.txt` del ZIP. Los ajustes y las configuraciones guardadas se conservan en el perfil del navegador o en el almacenamiento local de la aplicación de escritorio. Exporta un archivo o una copia del registro para conservarlo o trasladarlo a otro equipo.

Si necesitas ayuda, indica la versión que se muestra en **Acerca de**, el navegador o sistema operativo y el mensaje de la aplicación. [Información de ToTEM](https://lsi-lastem.com/products/totem/) · [Asistencia técnica de LSI LASTEM](https://lsi-lastem.com/technical-support/).
