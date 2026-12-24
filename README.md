# Reproductor de vídeo local

Práctica de HTML5, CSS y JavaScript del programa Samsung Desarrolladoras. El navegador reproduce el archivo seleccionado sin enviarlo a un servidor.

## Uso

Abre [index.html](index.html) en un navegador moderno y selecciona un vídeo local compatible. Cuando aparezca «Vídeo listo», puedes reproducirlo, pausarlo y ajustar el volumen con el teclado o el ratón.

## Decisiones técnicas

- Una URL temporal de objeto evita convertir el archivo completo a base64. Al cambiar de vídeo se libera la URL anterior.
- El selector filtra vídeos. El código comprueba el tipo y el tamaño y gestiona los errores de decodificación del navegador.
- El evento canplay habilita los controles. Los avisos se muestran en una región de estado accesible.

## Prueba manual

1. Comprueba que los controles empiezan desactivados.
2. Prueba un vídeo compatible, pausa y cambia el volumen entre 0 y 100.
3. Cancela el selector y comprueba que el vídeo sigue disponible.
4. Prueba un archivo vacío y un vídeo dañado. Debe aparecer un aviso y ser posible elegir otro archivo.

La compatibilidad con códecs y el control de volumen dependen del navegador y del dispositivo.
