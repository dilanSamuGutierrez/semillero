# Imágenes · Semillero (jardín infantil)

Todas las imágenes viven en `public/imagenes/` y se cargan desde `src/datos/imagenes.ts`.
Para reemplazar un placeholder, **sobrescribe el archivo con el mismo nombre** (mismo formato y misma proporción). Si cambias el formato (por ejemplo, de .jpg a .webp), actualiza la ruta en `src/datos/imagenes.ts`.

## Inventario

| Archivo | Sección | Función | Proporción | Resolución |
|---|---|---|---|---|
| hero-fondo.jpg | Hero | Fondo a sangre; niña a la derecha y zona libre al centro para el titular | 16:9 | 2400×1350 |
| historia-nina.jpg | Nuestra historia | Foto dentro de una máscara orgánica (blob) | 4:5 | 1200×1500 |
| aula-bloques.jpg | Así es el aula | Foto en marco blanco inclinado | 4:3 | 1600×1200 |
| checklist-nino.jpg | Así es el aula | Foto pequeña dentro de la tarjeta de checklist | 9:11 | 900×1100 |
| rutina-tapete.jpg | Un día en Semillero | Foto grande de la columna derecha del bento | 7:8 | 1400×1600 |
| lugar-grupo.jpg | Un lugar para crecer | Foto en blob grande, a la izquierda | 5:4 | 1600×1280 |
| actividad-huerta.jpg | Actividades 01 | Mitad derecha de la tarjeta apilada | 8:9 | 1200×1350 |
| actividad-arte.jpg | Actividades 02 | Mitad derecha de la tarjeta apilada | 8:9 | 1200×1350 |
| actividad-musica.jpg | Actividades 03 | Mitad derecha de la tarjeta apilada | 8:9 | 1200×1350 |
| actividad-cuentos.jpg | Actividades 04 | Mitad derecha de la tarjeta apilada | 8:9 | 1200×1350 |
| adaptacion-1.jpg | Adaptación, paso 1 | Foto superior de la tarjeta del paso | 4:5 | 1000×1250 |
| adaptacion-2.jpg | Adaptación, paso 2 | Foto superior de la tarjeta del paso | 4:5 | 1000×1250 |
| adaptacion-3.jpg | Adaptación, paso 3 | Foto superior de la tarjeta del paso | 4:5 | 1000×1250 |
| familias-mama.jpg | Lo que preguntan las familias | Foto vertical a la izquierda del carrusel | 4:5 | 1200×1500 |
| cta-circulo.jpg | Banner final | Fondo del banner con titular blanco centrado | 21:9 | 2400×1030 |

## Dirección visual común (aplica a todas)

- **Estilo:** fotografía documental cálida de jardín infantil, como un reportaje real de un día de clase. Nada de foto de banco de imágenes posada.
- **Luz:** natural de ventana, suave y lateral; mañana luminosa. Sombras abiertas, sin flash.
- **Paleta del proyecto:** crema `#F7F2EA`, tinta `#1C211D`, verde bosque `#1E4D3A`, mandarina `#FFDCC2`, salvia `#DCE9D5`, cielo `#D7E6F4` y maíz `#FBE7A8`. La ropa, los materiales y el mobiliario deben estar en esos tonos: madera clara, algodón crudo y pasteles apagados, con algún toque mandarina.
- **Niños:** de 1 a 5 años, diversidad natural de una ciudad latinoamericana como Bogotá. Expresiones espontáneas (concentración, risa) que no miren a cámara, salvo donde se indique.
- **Ambiente:** aulas de madera clara, plantas, ventanales, materiales Montessori y Reggio Emilia, mucho orden y espacio.
- **Evitar en todas:** texto legible, logos o marcas en la ropa, uniformes escolares, colores saturados primarios (rojo, azul y amarillo puros), plástico brillante, filtros fríos o azulados, viñeta, HDR, estética de IA (piel de cera, manos deformes, dedos extra) y clichés regionales (sombreros, banderas, artesanías típicas).

---

## Prompts

### hero-fondo.jpg · Hero (fondo a sangre)
**Proporción:** 16:9 · 2400×1350 · JPG
```
Fotografía documental cálida de una niña latinoamericana de 4 años sentada a una mesa baja de madera clara, pintando con acuarelas en una hoja grande, vista de perfil 3/4 y sonriendo concentrada. La niña ocupa el tercio derecho del encuadre, recortada desde el pecho hacia arriba, con la cabeza a unos 25 % del borde superior. El 60 % izquierdo y central es un fondo de aula muy desenfocado (f/1.8): estantería de madera con juguetes de madera, una planta y una ventana con luz de mañana, convertido en bokeh suave. Ese espacio queda libre para un titular centrado y botones encima. Luz natural de ventana desde la izquierda, cálida y difusa. Paleta dominante crema #F7F2EA y durazno/mandarina #FFDCC2, con un overol de lino color mostaza suave y camiseta blanca; acentos salvia #DCE9D5 en la pintura. Contraste medio-bajo, aspecto luminoso y aireado. Sin texto, sin logos, sin mirar a cámara, sin juguetes de plástico brillante.
```

### historia-nina.jpg · Nuestra historia (dentro de un blob)
**Proporción:** 4:5 · 1200×1500 · JPG
```
Fotografía cenital ligeramente inclinada (vista desde arriba en 3/4) de una niña de 5 años con el cabello recogido en una trenza, dibujando con crayones de cera sobre papel kraft en una mesa de madera clara. El sujeto ocupa el centro y debe quedar completo dentro de un óvalo que recorta un 12 % de cada borde: deja margen libre alrededor de la cabeza y de las manos. Al fondo, desenfocado, un aula clara con dibujos infantiles colgados en tonos mandarina y salvia. Luz natural lateral de ventana, cálida. Paleta: blusa de rayas finas crema y verde bosque #1E4D3A, papel kraft, crayones en mandarina #FFDCC2, cielo #D7E6F4 y maíz #FBE7A8. Expresión concentrada, sin mirar a cámara. Sin texto legible en los dibujos, sin logos.
```

### aula-bloques.jpg · Así es el aula (marco blanco inclinado)
**Proporción:** 4:3 · 1600×1200 · JPG
```
Fotografía de un niño de 3 años construyendo una torre con bloques de madera natural y algunos bloques pintados en salvia, mandarina y cielo, sobre una mesa baja. Plano medio, el niño centrado y ligeramente a la izquierda, mirando la torre con una sonrisa. La foto se mostrará dentro de un marco blanco grueso inclinado unos −6°, así que deja un 10 % de aire en todos los bordes y nada importante en las esquinas. Fondo desenfocado de aula con estantes de madera y plantas colgantes. Luz de ventana suave por la derecha. Paleta crema #F7F2EA, madera clara, suéter mostaza suave y acentos salvia #DCE9D5. Sin texto, sin logos, sin plástico.
```

### checklist-nino.jpg · Así es el aula (tarjeta con checklist)
**Proporción:** 9:11 · 900×1100 · JPG
```
Retrato de un niño de 5 años con gafas redondas que levanta la mano con entusiasmo en un círculo de conversación, mirando hacia la docente fuera de cuadro (no a cámara). Plano medio, sujeto centrado, la mano levantada a un 15 % del borde superior. Se ve en una tarjeta pequeña con radio grande, así que el rostro debe leerse bien a 260 px de ancho. Fondo desenfocado claro: ventanal y pared crema. Luz natural de mañana. Paleta: saco de punto cielo #D7E6F4, fondo crema #F7F2EA y detalle verde bosque #1E4D3A. Sin texto, sin logos, sin uniforme.
```

### rutina-tapete.jpg · Un día en Semillero (columna derecha del bento)
**Proporción:** 7:8 · 1400×1600 · JPG
```
Fotografía documental de 5 niños de 3 a 4 años sentados en un tapete de lana color arena formando un círculo con su docente (solo se ve el torso y las manos de ella, sin rostro), compartiendo un juego de palmas. Vista a la altura de los niños. El grupo ocupa el 70 % central e inferior; el 20 % superior es pared y estantes desenfocados. En la esquina inferior derecha deja un área tranquila de unos 160×160 px para un botón circular que irá encima. Luz de ventana cálida desde la izquierda. Paleta: ropa en mandarina #FFDCC2, cielo #D7E6F4, salvia #DCE9D5 y crema; tapete arena; una pelota de tela mandarina. Risas espontáneas, sin mirar a cámara. Sin texto ni logos.
```

### lugar-grupo.jpg · Un lugar para crecer (blob grande)
**Proporción:** 5:4 · 1600×1280 · JPG
```
Fotografía de 5 niños de 4 a 5 años sentados en sillas bajas de madera, en fila ligeramente curva, aplaudiendo y cantando durante una actividad musical. Plano medio horizontal, todos visibles de la cintura hacia arriba y centrados. La imagen se recorta con una forma orgánica que se come un 15 % de las esquinas superior izquierda e inferior derecha, así que no pongas rostros cerca de esas esquinas. Al fondo, una pared con trabajos de arte colgados en mandarina, maíz y salvia, desenfocados. Luz natural difusa. Paleta: ropa en tonos tierra, mostaza suave, cielo #D7E6F4 y crema. Sin texto legible, sin logos.
```

### actividad-huerta.jpg · Actividades 01 · Huerta y naturaleza
**Proporción:** 8:9 · 1200×1350 · JPG
```
Fotografía de una niña de 4 años regando plántulas de lechuga y caléndulas con una regadera metálica pequeña verde salvia, en una huerta escolar con camas de madera elevadas. La niña está en el tercio derecho, de cuerpo entero, de perfil. En el 40 % inferior izquierdo hay hojas verdes y tierra con detalle, un área visualmente tranquila porque ahí irá una tarjeta de vidrio con texto encima. Fondo con arbustos y un muro de ladrillo claro, desenfocado. Luz de mañana suave, ligeramente nublada (luz típica de Bogotá). Paleta: verdes salvia #DCE9D5 y bosque #1E4D3A, vestido crema, flores mandarina #FFDCC2. Sin texto, sin logos.
```

### actividad-arte.jpg · Actividades 02 · Arte y barro
**Proporción:** 8:9 · 1200×1350 · JPG
```
Primer plano de dos niños de 3 años modelando arcilla y pintando con los dedos en una mesa cubierta con papel kraft; se ven sus manos llenas de pintura mandarina y cielo, y sus rostros parcialmente (de perfil, concentrados). Vista cenital a 45°. Sujeto principal arriba y al centro; el 40 % inferior izquierdo es papel kraft con manchas suaves de pintura, área tranquila para una tarjeta de vidrio encima. Luz de ventana cálida. Paleta: kraft, mandarina #FFDCC2, cielo #D7E6F4, maíz #FBE7A8 y delantales crema. Sin texto, sin logos, sin pinceles de plástico brillante.
```

### actividad-musica.jpg · Actividades 03 · Música y movimiento
**Proporción:** 8:9 · 1200×1350 · JPG
```
Fotografía de tres niños de 4 años bailando y estirando los brazos en un salón de movimiento con piso de madera clara; uno toca una pandereta de madera. Movimiento real con un leve desenfoque en las manos. Los niños ocupan el tercio superior y central; el 40 % inferior izquierdo es piso de madera y luz, área tranquila para una tarjeta de vidrio. Ventanales grandes al fondo con luz difusa. Paleta: ropa en cielo #D7E6F4, maíz #FBE7A8 y crema; madera clara. Alegría espontánea, sin mirar a cámara. Sin texto, sin logos.
```

### actividad-cuentos.jpg · Actividades 04 · Cuentos y palabras
**Proporción:** 8:9 · 1200×1350 · JPG
```
Fotografía de una docente (rostro fuera de cuadro o de espaldas) leyendo un libro ilustrado abierto a cuatro niños de 3 a 5 años sentados sobre cojines de lino, que miran el libro con asombro. Rincón de lectura con una estantería baja de madera y libros de lomos en tonos pastel. Niños en la mitad superior y central; el 40 % inferior izquierdo son cojines y tapete, área tranquila para una tarjeta de vidrio. Luz cálida de lámpara más luz de ventana. Paleta: cojines salvia #DCE9D5, mandarina #FFDCC2 y maíz #FBE7A8; crema. Sin texto legible en el libro ni en los lomos, sin logos.
```

### adaptacion-1.jpg · Adaptación, paso 1 (visita y recorrido)
**Proporción:** 4:5 · 1000×1250 · JPG
```
Retrato cálido de una mamá latinoamericana sonriente que sostiene a su bebé de 1 año en brazos, mejilla con mejilla, en la entrada luminosa de un jardín infantil. Plano medio, los dos rostros en el 45 % superior y centrados. El 25 % inferior se cubrirá con un número circular y el título del paso, así que ahí deja ropa o fondo simple. Fondo crema desenfocado con una planta. Luz suave de ventana. Paleta: suéter de punto crema #F7F2EA, ropa del bebé salvia #DCE9D5. Sin texto, sin logos.
```

### adaptacion-2.jpg · Adaptación, paso 2 (conocer a la profe)
**Proporción:** 4:5 · 1000×1250 · JPG
```
Fotografía de una docente agachada a la altura de un niño de 3 años con mochila pequeña, chocando las manos con él mientras su papá observa de pie (desenfocado, a un lado). Plano medio. El contacto de las manos ocurre en el centro; los rostros en el 45 % superior. El 25 % inferior es piso y fondo simple. Fondo de pasillo claro con trabajos infantiles colgados, desenfocado. Luz natural. Paleta: camisa de la docente salvia #DCE9D5, mochila mandarina #FFDCC2, crema. Sin texto, sin logos, sin uniformes.
```

### adaptacion-3.jpg · Adaptación, paso 3 (primera semana)
**Proporción:** 4:5 · 1000×1250 · JPG
```
Fotografía de un niño de 3 años con mochila pequeña de lona, de pie en la puerta de un salón luminoso, mirando hacia dentro con curiosidad mientras una docente le tiende la mano desde el interior (desenfocada). Vista desde atrás en 3/4: se ve el perfil del niño. Sujeto centrado, en el 60 % superior. El 25 % inferior es piso de madera simple. Dentro del salón se ven mesas bajas y guirnaldas de papel en tonos pastel, desenfocadas. Luz natural. Paleta: mochila maíz #FBE7A8, ropa cielo #D7E6F4, crema. Sin texto, sin logos.
```

### familias-mama.jpg · Lo que preguntan las familias (foto vertical)
**Proporción:** 4:5 · 1200×1500 · JPG
```
Retrato natural de una mamá de unos 30 años abrazando por detrás a su hijo de 5 años; ambos sonríen y miran a cámara, sentados en un sofá de lino claro en casa. Plano medio, los rostros en el 40 % superior. En la esquina inferior derecha deja una zona tranquila para un botón circular. Fondo de sala clara con una guirnalda de banderines de tela en tonos pastel, desenfocada. Luz de ventana cálida. Paleta: blusa negra lisa o verde bosque #1E4D3A, camiseta del niño mandarina #FFDCC2, sofá crema. Sin texto, sin logos.
```

### cta-circulo.jpg · Banner final (fondo con titular encima)
**Proporción:** 21:9 · 2400×1030 · JPG
```
Fotografía cenital (desde arriba) de 6 niños de 3 a 5 años acostados boca arriba sobre un tapete de lana arena, con las cabezas juntas formando un círculo y riendo a carcajadas. El círculo de rostros ocupa el centro; los cuerpos irradian hacia los bordes. Un titular blanco y un botón irán centrados encima, así que el centro no debe ser blanco puro: tonos medios. Luz suave y pareja. Paleta: ropa en mandarina #FFDCC2, cielo #D7E6F4, salvia #DCE9D5, maíz #FBE7A8 y crema; tapete arena. Sin texto, sin logos.
```
