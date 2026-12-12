# Órbita 3: maquetación de RaidFinder Classic

## IMPORTANTE ALEJANDRO!!
Mi maquetación no se parece mucho a los mockups porque me dijiste que tenía que cambiar muchas cosas ya que mis mockups eran muy genericos, mi maquetación sigue la misma estructura en la mayoría de pantallas pero si que hay muchos cambios, he intentado darle personalidad a la aplicación, evitar el uso de cajas dentro de cajas, una mejor tipografía, mejor contraste y armonía visual, etc.

También he enfatizado más en la información realmente importante como me dijiste, por ejemplo en las tarjetas de los grupos listados he resaltado y hecho más grande el nombre de la raid y el número de jugadores que tiene como me pediste en clase.

Para evitar usar cajas dentro de cajas he usado algunos separadores (los minimos posibles) y he intetado separar los contenidos ajustando las tipografias, los colores y la posición de los elementos.

## Enlaces

| Qué | Enlace |
|---|---|
| Aplicación publicada | https://danielepinosaalberti.github.io/Proyecto_DIW/ |  
| Página de componentes | https://github.com/DanielEpinosaAlberti/Proyecto_DIW/tree/main/SCSS |  
| Archivo de Figma (versión "Entrega Órbita 2") | https://www.figma.com/design/pfbZpsNycfUNI6r9t4LYah/Mockups?node-id=3-8&p=f&t=kRmUm2queQiDxjcz-0 |  

## Decisiones

**Sass.** Qué usas además de los parciales, o por qué no lo has necesitado.  
Uso vairables de Saas para tipografia , tamaños de iconos y radios, y propiedades CSS para intercambiar colores entre temas.
No he usado mixins, funciones ni bucles porque el proyecto es pequeño y no es necesaria esa lógica.
He usado las propiedades de CSS porque me permiten cambiar de tema sin volver a compilar el Sass.

**Del sistema al código.** Qué token te faltaba o te sobraba, y qué cambiaste también en Figma.  
En _themes.scss he añadido las propiedades CSS de color para los temas oscuro y claros por la razón que expliqué antes.
Tambien he añadido los tokens $semibold, $role-size y otros de este estilo ya que en mi mockup no los usaba porque no tenía imagenes y ahora que tengo imagenes he tenido que definir ciertos tokens para el tamaño y border de las imagenes entre otras cosas.

**Componentes.** Cuáles tienes, con sus variantes y estados.  
Los componentes son principalmente de los controles de la página y están en SCSS/componentes/_controls.scss.
Tengo:
- .button, .button--secondary y .button--danger, con estados hover.
- .theme-toggle, cuyo icono cambia según el tema.
- .avatar y .avatar--large.
- .choice, con estados hover y seleccionado.
- .character-card, con el estado .is-active.
- .raid-card, con estado hover.
- Enlaces de detalle, con flecha que se desplaza al pasar el cursor.

**Diseño adaptable.** Dónde están tus breakpoints y por qué, y qué componente usa la container query.  
Los breakpoints están repartidos entre los parciales Sass según la zona que ajustan:
- 760 px es el cambio principal a móvil. Reordena las páginas, adapta la navegación y apila varios layouts.
- 960 px reorganiza el listado de raids y sus filtros.
- 900 px reduce las columnas de los huecos de grupo.
- 1000 y 1050 px ajustan, respectivamente, el formulario de valoración y la lista de personajes.
- 1080 px compacta la cabecera.
- 365 y 480 px cubren ajustes para pantallas especialmente estrechas.
- 1440 px aumenta tamaños en pantallas grandes.

**Modo oscuro.** Qué colores ajustaste al comprobar las pantallas en oscuro.  
El tema principal de mi aplicación es el oscuro así que los problemas los tuve al hacer el tema claro, tuve que ajustar colores de fondo, de contenedores y tipografía por problemas de contraste.
También tuve que hacer una version clara de las imagenes de fondo que tengo en las pantallas.
Además de algunas cajas que tenían el mismo color del fondo en el tema oscuro y parecía que eran transparentes pero a la hora de cambiar al tema claro se veían unas cajas de colores muy feas.
## Uso de IA y pendientes

Cómo has usado la IA (el detalle, en el `CHANGELOG.md`) y qué ha quedado sin terminar.  

La IA la he usado para generar imagenes, iconos y fondos de la aplicación ya que las de internet tenian poca resolución, mal tamaño o eran de pago.
Gracias a la IA generativa he podido hacer cada imagen a mi gusto y adaptada a mi app, como por ejemplo las imagenes de fondo con tema claro y oscuro.
Tambien la he usado para arreglar fallos a la hora de implementar el cambio de tema de oscuro a claro y para orientarme en el código css cuando no sabía hacer algo o alguna cosa no quedaba como yo quería y no sabía por qué.