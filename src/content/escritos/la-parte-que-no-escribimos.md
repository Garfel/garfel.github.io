---
title: "La parte que no escribimos a propósito"
description: "La IA no vuelve falsos nuestros mensajes. Les quita lo que decían de nosotros sin que lo decidiéramos."
date: 2026-12-16
traduccion: la-parte-que-no-escribimos-en
---

En febrero de 2023, pocos días después de un tiroteo en la Universidad Estatal de Michigan, una oficina de la Universidad Vanderbilt envió a sus estudiantes un correo sobre la importancia de cuidarse unos a otros y de construir comunidad. Era un buen correo: correcto, cálido, bien ordenado. Al final, en letra pequeña, una línea aclaraba que el texto era una paráfrasis de ChatGPT.

<figure class="dibujo"><svg class="d" viewBox="0 0 400 240" role="img" aria-label="Un correo a los estudiantes, bien escrito y sin errores. Al final, en letra pequeña y encerrada en un círculo, la línea que dice que es una paráfrasis de ChatGPT"><defs><filter id="pd0" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></defs><g filter="url(#pd0)"><path class="s" d="M36 22h252v178H36z"/><path class="l" d="M36 58h252"/><path class="l" d="M54 104h206M54 120h214M54 136h188M54 152h200"/><ellipse class="a" cx="118" cy="180" rx="72" ry="13" transform="rotate(-2 118 180)"/><path class="a" d="M334 150q-30 30-138 30"/><path class="a" d="M196 180l11-7M196 180l11 6"/></g><text x="54" y="46" class="dm">Para: estudiantes</text><text x="54" y="86">Cuidarnos unos a otros</text><text x="56" y="184" class="dm" text-anchor="start" style="font-size:9.5px">(paráfrasis de ChatGPT)</text><text x="302" y="54" class="dm">correcto,</text><text x="302" y="76" class="dm">cálido,</text><text x="302" y="98" class="dm">sin errores</text><text x="302" y="128" class="ac">lo que</text><text x="302" y="148" class="ac">dolió</text><text x="162" y="230" class="dm" text-anchor="middle">Vanderbilt, febrero de 2023</text></svg><figcaption>No tenía errores. Faltaba la prueba de que alguien se sentó a escribirlo.</figcaption></figure>

La reacción fue inmediata. Un estudiante dijo que había [«una ironía enferma y retorcida»](https://www.cbsnews.com/news/vanderbilt-apology-chatgpt-generated-message-msu-shooting) en pedirle a una computadora que escribiera un mensaje sobre comunidad y unión. La decana de la facultad dijo estar profundamente preocupada de que un comunicado suyo hubiera pasado por alto «la necesidad crucial de conexión personal». Hubo disculpa pública y dos funcionarias fueron apartadas temporalmente de su cargo.

Lo curioso es que nadie encontró un error en ese correo. No mentía. Decía lo que había que decir. El problema era otro: los estudiantes no buscaban información. Buscaban la prueba de que una persona concreta se había sentado a pensar en ellos. Y esa prueba nunca estuvo en lo que el mensaje decía, sino en cómo había sido hecho.

Este ensayo trata de esa segunda capa.

Todo mensaje lleva dos cosas. Una es lo que queremos decir. La otra es lo que decimos sin querer: las palabras que elegimos sin pensarlo, el orden en que se nos ocurren las ideas, lo que explicamos de más, la torpeza, los errores. La primera la controlamos. La segunda es la que, durante toda la historia de la escritura, ha permitido a los demás saber con quién estaban hablando.

Mi tesis es esta: **las herramientas de IA están mejorando la primera capa a costa de borrar la segunda, y lo están haciendo en los dos extremos de la conversación al mismo tiempo.** El resultado no es una comunicación más falsa. Es una comunicación más eficaz en la que cada vez es más difícil saber quién escribió y si el otro entendió.

## 1. Lo que dicen las palabras pequeñas

Desde hace décadas, el psicólogo James Pennebaker estudia algo que casi nadie mira al leer: las palabras funcionales. Pronombres, artículos, preposiciones, palabras como «pero» o «excepto». Su argumento es que esas palabras dicen más de nosotros que los sustantivos y los verbos, precisamente porque [están menos sujetas al control consciente](https://www.scientificamerican.com/article/you-are-what-you-say/). Elegimos con cuidado de qué hablamos. No elegimos con el mismo cuidado cuántas veces decimos «yo».

Sus estudios encontraron, por ejemplo, que quienes dicen la verdad tienden a usar más la primera persona y más palabras de excepción, y que el uso de pronombres cambia en las personas deprimidas o después de una tragedia colectiva. Son tendencias estadísticas, no detectores infalibles. Pero apuntan a algo importante: la escritura filtra información sobre quien la produce, y lo hace sobre todo por la parte que nadie decidió.

En agosto de 2026, un equipo encabezado por Zhivar Sourati publicó en *Nature Human Behaviour* [un estudio](https://www.nature.com/articles/s41562-026-02550-0) que mide qué pasa con esa filtración cuando un modelo de lenguaje reescribe un texto. Analizaron más de 880.000 textos: historias de Reddit, noticias, artículos académicos, ensayos, publicaciones en redes y discursos políticos. Pidieron a GPT-3.5, Llama 3 y Gemini que los reescribieran. Los resultados, según [el comunicado de la revista](https://www.natureasia.com/en/info/press-releases/detail/9427):

- En el 87 % de los casos, el significado se conservó casi intacto.
- La variación en la complejidad de la escritura se redujo entre un 21 % y un 50 %.
- Los modelos que infieren rasgos personales a partir de un texto acertaron, en promedio, 6 puntos porcentuales menos con las versiones reescritas.

Lo más revelador es qué asociaciones se debilitaron: la relación entre el uso de pronombres y la extroversión, entre las palabras sobre amistad y la lealtad, entre las palabras sobre el futuro y la edad. Otras sobrevivieron, como la relación entre las emociones negativas y el neuroticismo.

<figure class="dibujo"><svg class="d" viewBox="0 0 400 240" role="img" aria-label="Arriba, una barra llena al 87 %: el significado casi no cambia. Abajo, una línea con mucha variación antes de reescribir y casi plana después"><defs><filter id="pd1" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></defs><g filter="url(#pd1)"><path class="s" d="M30 62h340v20H30z"/><path class="mf" d="M31 63h295v18H31z"/><path class="s" d="M326 62v20"/><path class="s" d="M30 176q12 -22 24 0q12 22 24 0q12 -22 24 0q12 22 24 0q12 -22 24 0q12 22 24 0"/><path class="s" d="M184 176h22M198 168l8 8-8 8"/><path class="a" d="M220 176q12 -5 24 0q12 5 24 0q12 -5 24 0q12 5 24 0q12 -5 24 0q12 5 24 0"/></g><text x="30" y="50">lo que quisiste decir</text><text x="370" y="108" class="ac" text-anchor="end">87 % se queda igual</text><text x="30" y="140">lo que dejabas ver sin querer</text><text x="102" y="226" class="dm" text-anchor="middle">antes</text><text x="292" y="226" class="ac" text-anchor="middle">hasta 50 % más plano</text></svg><figcaption>La reescritura guardó lo que querías decir y aplanó lo que se te escapaba.</figcaption></figure>

<aside class="destacada" aria-hidden="true"><p>No hay engaño que denunciar. Solo hay menos persona en el texto.</p></aside>

Dicho de forma simple: **la reescritura conservó lo que la gente quiso decir y borró una parte de lo que la gente reveló sin querer.** Separó las dos capas.

Eso no convierte el mensaje en una mentira. La persona no ocultó nada; simplemente dejó de enviar información que nunca había decidido enviar. Por eso el fenómeno es tan difícil de ver. No hay engaño que denunciar. Solo hay menos persona en el texto.

## 2. Por qué no lo notamos

Si la pérdida fuera evidente, la compensaríamos. No lo es.

En 2023, Maurice Jakesch, Jeffrey Hancock y Mor Naaman publicaron en *PNAS* [seis experimentos](https://pmc.ncbi.nlm.nih.gov/articles/PMC10089155) con 4.600 participantes que evaluaron 7.600 autopresentaciones: perfiles profesionales, de citas y de alojamiento. Tenían que decir cuáles había escrito una persona y cuáles una IA. Acertaron entre el 50 % y el 52 % de las veces, es decir, al azar. Ni los incentivos económicos ni la retroalimentación los mejoraron.

Lo más interesante fue por qué fallaban. Las pistas que usaban para reconocer a un humano eran los pronombres en primera persona, los temas familiares y las contracciones. Justo las palabras pequeñas de Pennebaker. Pero esas pistas no distinguían nada, y una de ellas apuntaba al revés: las contracciones aparecían más en los textos de la IA. Cuando los investigadores ajustaron los textos de la máquina para explotar esas intuiciones, la gente los juzgó humanos el 65,7 % de las veces, más que a los textos escritos por personas reales.

<figure class="dibujo"><svg class="d" viewBox="0 0 400 245" role="img" aria-label="Dos barras: acertar quién escribió un texto, 50 a 52 %, igual que una moneda; un texto de IA ajustado, juzgado humano el 65,7 % de las veces"><defs><filter id="pd2" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></defs><g filter="url(#pd2)"><path class="l dash" d="M200.0 40V196"/><path class="s" d="M40 70h320v20H40z"/><path class="mf" d="M41 71h162v18H41z"/><path class="s" d="M40 160h320v20H40z"/><path class="af" d="M41 161h209v18H41z"/></g><text x="200.0" y="30" class="dm" text-anchor="middle">una moneda: 50 %</text><text x="40" y="62">adivinar quién lo escribió</text><text x="213.2" y="108" text-anchor="start">50–52 %</text><text x="40" y="152">texto de IA que «parece humano»</text><text x="260.24" y="198" class="ac" text-anchor="start">65,7 %</text><text x="200" y="232" class="dm" text-anchor="middle">juzgado humano más que el de personas reales</text></svg><figcaption>Adivinamos al azar, y la máquina nos parece más humana que la gente.</figcaption></figure>

Y no solo no lo detectamos: tampoco lo sospechamos. Jiaqi Zhu y Andras Molnar [encontraron](https://arxiv.org/abs/2501.15678) que los lectores no castigan la posible ayuda de una IA mientras nadie la declare explícitamente; se forman impresiones igual de positivas que con textos que saben humanos. Lo llamaron, con razón, una ignorancia feliz. En su propia muestra, el 46 % de los participantes había usado estas herramientas para escribir mensajes en las dos semanas anteriores.

Mientras tanto, los mensajes funcionan. En dos experimentos preregistrados con 1.637 participantes, Zoe Purcell y su equipo [comprobaron](https://www.sciencedirect.com/science/article/pii/S2589004225023533) que quienes escribían con ayuda de IA generaban la misma confianza que quienes escribían solos, en menos tiempo. Sus mensajes eran más cálidos y más elaborados, y ligeramente menos auténticos según el análisis lingüístico. En otro estudio, las [respuestas sugeridas](https://pmc.ncbi.nlm.nih.gov/articles/PMC10073210) por algoritmos hicieron las conversaciones más rápidas y más positivas, y las parejas de conversación se calificaron como más cooperativas. Pero quien era sospechoso de usarlas era evaluado peor.

Ese es el patrón completo. Mientras nadie mira, la ayuda mejora el mensaje y no tiene costo. Cuando alguien descubre que estaba ahí, el costo aparece de golpe, como en Vanderbilt. Una [revisión publicada en noviembre de 2026](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1970730/full) en *Frontiers in Psychology*, que reunió 13 experimentos principales y 4 complementarios, ordena estos resultados así: el costo aparece sobre todo cuando la ayuda se revela o se sospecha, cuando el mensaje tiene carga emocional, y crece con la proporción de la ayuda. Según los autores, el problema no es la decisión de usar o no usar la herramienta, sino cuánto del mensaje sigue siendo de la persona.

La misma revisión señala un hueco: no encontró un solo estudio longitudinal dentro de relaciones existentes. Sabemos qué pasa con un mensaje entre desconocidos. No sabemos qué pasa con años de mensajes entre amigos.

## 3. Lo que ya se dijo y lo que falta

Sería deshonesto presentar esta idea como nueva en su forma general. Los economistas y los biólogos llevan medio siglo hablando de las señales costosas: una señal es creíble cuando cuesta algo producirla. Escribir bien costaba tiempo y esfuerzo, y por eso un mensaje cuidado demostraba interés. Zhu y Molnar lo plantearon directamente en 2025: [cuando cualquiera puede producir texto de alta calidad sin esfuerzo, el valor de la escritura como señal social disminuye](https://sciety.org/articles/activity/10.31234/osf.io/j8zgv_v1). Shira Gur-Arieh y Sina Fazelpour lo llaman [desacople](https://arxiv.org/pdf/2609.32637): la IA permite producir un texto sin pasar por el proceso que antes lo producía, y ese proceso servía, entre otras cosas, como evidencia de rasgos que no podíamos ver.

Estoy de acuerdo con ellos. Pero creo que el marco del esfuerzo deja fuera dos cosas, y esas dos cosas son las que me interesan.

La primera: lo que se pierde no es solo la señal del esfuerzo. El esfuerzo es algo que mostramos a propósito. Lo que Sourati midió es otra cosa: la información involuntaria, la que nadie decidió enviar. Un mensaje torpe no demostraba cariño por ser torpe. Demostraba quién era la persona, aunque ella no quisiera.

La segunda: el desacople no ocurre solo en quien escribe. Ocurre también en quien lee. Y cuando ocurre en los dos extremos a la vez, la pregunta deja de ser quién escribió y pasa a ser otra, más incómoda: cómo sabemos que el otro entendió.

## 4. Los malentendidos eran trabajo

Solemos pensar en los malentendidos como fallas. La evidencia dice que son parte del funcionamiento normal de la conversación.

En 2015, Mark Dingemanse y un equipo internacional [analizaron 48,5 horas de conversación informal](https://pmc.ncbi.nlm.nih.gov/articles/PMC4573759) en 12 idiomas de 8 familias lingüísticas. Encontraron 2.053 momentos en que alguien pedía al otro aclarar algo que no había entendido: un «¿qué?», un «¿quién?», un «¿cómo que no vas?». Ocurrían, en promedio, una vez cada 1,4 minutos, con patrones muy parecidos en todas las lenguas.

Una vez cada minuto y medio. No es un accidente. Es el mecanismo. La psicolingüística lo describe desde hace décadas: conversar no es transmitir un paquete de información, es construir con el otro un terreno común, y para eso necesitamos evidencia continua de que estamos entendiendo lo mismo. La pregunta torpe, la respuesta equivocada y la corrección son esa evidencia.

<figure class="dibujo"><svg class="d" viewBox="0 0 400 245" role="img" aria-label="Una línea de diez minutos de conversación con siete preguntas de reparación: qué, quién, cómo; una cada 1,4 minutos"><defs><filter id="pd3" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></defs><g filter="url(#pd3)"><path class="s" d="M30 150H370"/><path class="s" d="M30 142v16M370 142v16"/><path class="a" d="M78 150V106"/><circle class="af" cx="78" cy="150" r="3.6"/><path class="a" d="M125 150V78"/><circle class="af" cx="125" cy="150" r="3.6"/><path class="a" d="M173 150V106"/><circle class="af" cx="173" cy="150" r="3.6"/><path class="a" d="M220 150V78"/><circle class="af" cx="220" cy="150" r="3.6"/><path class="a" d="M268 150V106"/><circle class="af" cx="268" cy="150" r="3.6"/><path class="a" d="M316 150V78"/><circle class="af" cx="316" cy="150" r="3.6"/><path class="a" d="M363 150V106"/><circle class="af" cx="363" cy="150" r="3.6"/></g><text x="78" y="92" class="ac" text-anchor="middle">¿qué?</text><text x="125" y="64" class="ac" text-anchor="middle">¿quién?</text><text x="173" y="92" class="ac" text-anchor="middle">¿cómo?</text><text x="220" y="64" class="ac" text-anchor="middle">¿qué?</text><text x="268" y="92" class="ac" text-anchor="middle">¿eh?</text><text x="316" y="64" class="ac" text-anchor="middle">¿quién?</text><text x="363" y="92" class="ac" text-anchor="middle">¿cómo?</text><text x="30" y="176" class="dm" text-anchor="middle">0</text><text x="370" y="176" class="dm" text-anchor="middle">10 min</text><text x="200" y="206" class="dm" text-anchor="middle">una vez cada 1,4 minutos, en 12 idiomas</text><text x="200" y="232" text-anchor="middle">así comprobamos que entendemos lo mismo</text></svg><figcaption>Preguntar «¿qué?» no es una falla. Así se construye el entendimiento.</figcaption></figure>

Piensa en algo tan simple como esto:

<div class="dialogo">

«Creo que no voy a poder ir».
«¿No puedes o no quieres?».
«No es que no quiera. Es que todavía no sé si me dan el día».

</div>

En tres frases, la segunda persona detectó una ambigüedad, la primera tuvo que decidir qué quería decir, y las dos terminaron sabiendo algo que el primer mensaje no contenía. Ninguna de las dos lo planeó. El malentendido produjo el entendimiento.

<aside class="destacada" aria-hidden="true"><p>Un error torpe invita a preguntar. Un error fluido se lee como intención.</p></aside>

Ahora pongamos una máquina en medio. En 2022, Samantha Robertson y Mark Díaz [estudiaron conversaciones](https://facctconference.org/static/pdfs_2022/facct22-3534638.pdf) entre personas que no compartían idioma y se comunicaban mediante traducción automática: 19 conversaciones en cuatro combinaciones, del inglés al español, al farsi, al tagalo y al igbo. Los participantes tenían muchas dificultades para distinguir un error de traducción de un malentendido con la otra persona. Uno dijo que no sabía si algo había sido el traductor o la persona que lo escribió. A otro, una pregunta aclaratoria mal traducida le sonó grosera, y concluyó que su interlocutor ya estaba cansado de hablar con él.

Ese detalle cambia el problema. La herramienta no solo borra señales verdaderas sobre una persona. También fabrica señales falsas y se las atribuye. Un error torpe invita a preguntar. Un error fluido se lee como intención.

Y aquí aparece algo que me parece el centro de todo: la torpeza de quien escribe en un idioma que no domina es incómoda, pero abre la puerta a la reparación. El otro nota que algo no encaja y pregunta. Un texto pulido cierra esa puerta. No hay nada que preguntar porque todo suena bien. El malentendido sigue ahí; solo deja de ser visible.

## 5. Del otro lado: el visto

Hasta aquí he hablado de quien escribe. Pero la máquina también se instaló del lado de quien lee.

Los teléfonos ya resumen las notificaciones antes de que las abramos. En enero de 2025, Apple [suspendió los resúmenes automáticos de noticias](https://techcrunch.com/2025/01/16/apple-pauses-ai-notification-summaries-for-news-after-generating-false-alerts) después de que uno de ellos convirtiera un artículo de la BBC en una alerta falsa: decía que Luigi Mangione, acusado del asesinato de un ejecutivo, se había disparado. Las noticias se pausaron; los resúmenes de otras aplicaciones, incluidos los mensajes, siguieron funcionando. Es fácil imaginar el caso extremo: alguien escribe tres ideas, una herramienta las convierte en un correo amable de cinco párrafos, y del otro lado otra herramienta lo reduce otra vez a tres ideas. Nadie leyó el texto que realmente viajó. No conozco un estudio que mida cuánto ocurre esto, y no voy a inventar una cifra. Pero no hace falta que sea frecuente para entender qué tipo de comunicación describe.

A eso se suman las señales que las plataformas inventaron para decirnos qué pasó con nuestro mensaje: entregado, escribiendo, en línea, visto. En 2017, Roberto Hoyle y sus colegas [preguntaron a 718 usuarios](https://www.cs.oberlin.edu/~rhoyle/papers/hoyle-chi17.pdf) de Facebook Messenger cómo vivían esas marcas. Muchos destinatarios evitaban abrir mensajes para que pareciera que no los habían visto; otros los abrían a propósito para demostrar que no estaban ignorando a nadie. Del lado de quien envía, un mensaje visto y no respondido producía más enojo que uno no leído: alrededor del 43 % se sentía molesto o enojado, contra cerca del 30 % cuando el mensaje seguía sin abrir.

<figure class="dibujo"><svg class="d" viewBox="0 0 400 248" role="img" aria-label="Un mensaje con doble palomita de visto. Abajo, dos barras: visto y sin respuesta, 43 % se molesta; sin abrir, 30 %"><defs><filter id="pd4" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></defs><g filter="url(#pd4)"><path class="s" d="M118 22h150q10 0 10 10v28q0 10-10 10H150l-16 14 2-14h-18q-10 0-10-10V32q0-10 10-10z"/><path class="s" d="M130 40h96M130 54h64"/><path class="a" style="stroke-width:2.6" d="M236 52l5 5 9-11M246 52l5 5 9-11"/><path class="af" d="M30 124h129v18H30z"/><path class="mf" d="M30 180h90v18H30z"/><path class="s" style="stroke-width:1.6" d="M30 180h90v18H30z"/></g><text x="284" y="52" class="ac">visto</text><text x="30" y="116" class="dm">visto y sin respuesta</text><text x="169.0" y="139" class="ac">43 % se molesta</text><text x="30" y="172" class="dm">sin abrir</text><text x="130.0" y="195">30 %</text><text x="200" y="236" text-anchor="middle">dice que llegó, no que se entendió</text></svg><figcaption>Sabemos que lo leyó. No sabemos qué entendió.</figcaption></figure>

La plataforma registra un hecho técnico: el mensaje se abrió. Las personas lo convierten en una conclusión sobre otra persona: me está ignorando. Y los destinatarios, sabiendo eso, empiezan a actuar para la marca y no para la conversación.

<aside class="destacada" aria-hidden="true"><p>Nunca habíamos tenido tanta evidencia de recepción ni tan poca evidencia de comprensión.</p></aside>

Fíjate en lo que tienen en común todas estas señales. Todas confirman que el mensaje llegó. Ninguna confirma que se entendió. Y la conversación humana, como vimos, necesita la segunda cosa, no la primera. Nunca habíamos tenido tanta evidencia de recepción ni tan poca evidencia de comprensión.

Mi hipótesis, y la marco como hipótesis porque no está medida, es que esa abundancia desplaza a la otra evidencia. Cuando sabemos con precisión que el otro leyó, preguntamos menos si entendió. El visto ocupa el lugar del «¿me explico?».

## 6. El mejor argumento en contra

Hay una objeción seria a todo lo anterior, y conviene tomarla en serio porque es en parte correcta.

<strong class="entrada">La capa involuntaria nunca fue justa.</strong> Lo que nuestra forma de escribir revelaba no era solo carácter. Era clase social, escolaridad, origen, idioma materno. En 2010, Shiri Lev-Ari y Boaz Keysar [mostraron](https://news.uchicago.edu/story/foreign-accents-make-speakers-seem-less-truthful-listeners-research-shows) que la gente juzga menos verdaderas las mismas afirmaciones cuando las lee alguien con acento extranjero, incluso sabiendo que solo está leyendo un guion. Confundimos la dificultad de entender con falta de sinceridad. Si la torpeza era información, mucha de esa información servía para discriminar. Que una herramienta permita a alguien escribir en inglés sin que su gramática decida por él si lo contratan no es una pérdida. Es justicia.

Coincido, con un matiz que da la propia evidencia. Inyoung Shin, Hyesun Choung y Mina Choi [estudiaron a 327 personas](https://escholarship.org/uc/item/0q91t81t), hablantes nativos y no nativos de inglés, revisando una carta de presentación con ayuda de un texto generado por IA. Entre quienes tenían poca confianza en su escritura, los no nativos incorporaron más contenido simple y los nativos más contenido avanzado. Su conclusión: la IA puede ayudar a grupos con menos habilidades en tareas concretas, pero las brechas sociolingüísticas siguen ahí. La herramienta no borra la desigualdad. La traslada a otro lugar.

<strong class="entrada">Los intermediarios no son nuevos.</strong> Bajo los portales de la Plaza de Santo Domingo, en la Ciudad de México, todavía trabajan [escribanos públicos](https://www.chilango.com/noticias/escribano-antiguo-oficio-de-santo-domingo-sobrevive-en-tiempos-de-ia/), los evangelistas, que desde el siglo XIX escriben cartas, trámites y, durante mucho tiempo, cartas de amor para quien no sabía o no podía escribirlas. Su gremio se registró en 1926. Cyrano de Bergerac le escribía a Roxane en nombre de otro. Las tarjetas de felicitación traen el poema impreso. Nadie pensó que eso destruyera la comunicación humana.

Es verdad. Pero hay tres diferencias. Aquel intermediario era visible: quien recibía una carta escrita por un evangelista sabía, o podía suponer, que la había escrito un evangelista, y quien la encargaba tenía que caminar hasta la plaza y pagar. Era una excepción, no la configuración de fábrica del teclado. Y estaba en un solo extremo. Hoy el intermediario es invisible, gratuito, está activado por defecto y aparece en los dos lados de la conversación. Uno de esos escribanos lo resumió sin proponérselo: «Antes la gente se expresaba mejor en una carta; ahora ya mandan un WhatsApp y punto». El problema nunca fue que alguien ayudara a escribir. Fue no saber cuánto ayudó.

<strong class="entrada">La mayoría de los mensajes no necesitan a la persona.</strong> Una confirmación de cita, un reclamo a una aerolínea, un correo de trabajo. Ahí el mensaje es lo que importa, y Purcell muestra que la ayuda no reduce la confianza. De acuerdo. La pérdida se concentra donde la persona era el mensaje: el pésame, la disculpa, la declaración, la carta de recomendación, la carta de presentación donde un desconocido intenta adivinar cómo eres. La revisión de *Frontiers* encuentra justamente eso: el costo crece con la carga emocional del mensaje.

## 7. La segunda capa también se está aplanando

Queda una última razón para tomarse esto en serio, y es la que me parece más inquietante.

Podríamos pensar que basta con dejar de usar estas herramientas cuando importa. Escribir el pésame a mano, por así decirlo. Pero la capa involuntaria también está cambiando en la gente que no usa la máquina en ese momento.

Hiromu Yakura y sus colegas del Instituto Max Planck [analizaron unas 280.000 transcripciones](https://arxiv.org/html/2409.01754v1) de charlas y conferencias en canales académicos de YouTube. Después del lanzamiento de ChatGPT, palabras que el modelo usa con frecuencia empezaron a aparecer más en el habla de las personas: en 18 meses, «delve» creció un 48 %, «realm» un 35 %, «meticulous» un 40 % y «adept» un 51 %. No en textos escritos con IA. En personas hablando en voz alta.

<figure class="dibujo"><svg class="d" viewBox="0 0 400 245" role="img" aria-label="Barras: en charlas habladas, 18 meses después de ChatGPT, «delve» creció 48 %, «adept» 51 %, «meticulous» 40 % y «realm» 35 %"><defs><filter id="pd5" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter></defs><g filter="url(#pd5)"><path class="af" d="M150 44h173v18H150z"/><path class="af" d="M150 86h184v18H150z"/><path class="af" d="M150 128h144v18H150z"/><path class="af" d="M150 170h126v18H150z"/></g><text x="138" y="59" text-anchor="end">«delve»</text><text x="330.8" y="59" class="ac">+48 %</text><text x="138" y="101" text-anchor="end">«adept»</text><text x="341.6" y="101" class="ac">+51 %</text><text x="138" y="143" text-anchor="end">«meticulous»</text><text x="302.0" y="143" class="ac">+40 %</text><text x="138" y="185" text-anchor="end">«realm»</text><text x="284.0" y="185" class="ac">+35 %</text><text x="200" y="228" class="dm" text-anchor="middle">en charlas habladas, 18 meses después de ChatGPT</text></svg><figcaption>Las palabras de la máquina ya salen de nuestra boca.</figcaption></figure>

Es un efecto pequeño y en un grupo particular. Pero indica la dirección. Si escribimos con la herramienta y leemos lo que otros escribieron con la herramienta, empezamos a hablar como ella. La parte de nuestro lenguaje que nadie decidía empieza a ser decidida por el promedio. Y entonces ni siquiera prescindir de la máquina devuelve del todo lo que se perdió.

## 8. Qué va a valer

Si esto es correcto, los próximos diez o veinte años van a redistribuir qué significa algo en un mensaje. Me atrevo a tres predicciones, que son eso, predicciones.

<strong class="entrada">La fluidez va a dejar de decir algo.</strong> Cuando un texto impecable cueste cero, escribir bien va a decir de una persona lo mismo que hoy dice tener buena ortografía en un correo con corrector: casi nada. Lo que va a decir algo es lo que la herramienta no puede aportar por ti: un detalle que solo tú conoces, una referencia a algo que vivieron juntos, una opinión que te cuesta sostener.

<strong class="entrada">El valor va a pasar del texto al intercambio.</strong> Un mensaje aislado se puede pulir. Una conversación en tiempo real se pule mucho peor. Lo que va a revelar a alguien no es cómo escribe una vez, sino cómo responde la segunda pregunta. Las escuelas ya lo están descubriendo: una respuesta correcta no demuestra comprensión. En un experimento pequeño del MIT, todavía en preprint, quienes escribieron ensayos con un modelo de lenguaje [tuvieron dificultades para citar con exactitud su propio texto](https://arxiv.org/abs/2506.08872) y se sentían menos dueños de él. Si quien escribe puede no saber bien qué escribió, la única forma de saber qué piensa es preguntarle.

<strong class="entrada">La prueba de entendimiento va a tener que hacerse explícita.</strong> Durante milenios la hicimos sin darnos cuenta, una vez cada minuto y medio. Si las herramientas suavizan los malentendidos antes de que se noten y las plataformas sustituyen la comprensión por el visto, vamos a tener que volver a pedirla en voz alta: dime con tus palabras qué entendiste. Suena a maestro de primaria. Es probable que sea la frase más útil de la próxima década.

Ted Chiang escribió que es muy fácil lograr que ChatGPT produzca la frase «me alegra verte», y que lo único seguro es que [ChatGPT no se alegra de verte](https://longreads.com/2024/09/04/why-a-i-isnt-going-to-make-art/). Tiene razón, pero el caso que me preocupa es otro. Cuando un amigo te manda esa misma frase pulida por una máquina, probablemente sí se alegra de verte. El sentimiento no es falso. Lo que pasa es que la frase ya no lo demuestra. Y la plataforma te va a decir, al segundo, cuándo leyó tu respuesta. No te va a decir qué significó para él.

Escribir bien nunca fue lo importante. Lo importante era que se notara quién escribía. Estamos a punto de averiguar cuánto dependíamos de eso.

---

### Estudios citados

- Dingemanse et al. (2015). [Universal principles in the repair of communication problems](https://pmc.ncbi.nlm.nih.gov/articles/PMC4573759). PLOS ONE.
- Gur-Arieh y Fazelpour. [Generative AI & two forms of decoupling](https://arxiv.org/pdf/2609.32637). Preprint.
- Hohenstein et al. (2023). [Artificial intelligence in communication impacts language and social relationships](https://pmc.ncbi.nlm.nih.gov/articles/PMC10073210). Scientific Reports.
- Hoyle, Das, Kapadia, Lee y Vaniea (2017). [Was my message read? Privacy and signaling on Facebook Messenger](https://www.cs.oberlin.edu/~rhoyle/papers/hoyle-chi17.pdf). CHI 2017.
- Jakesch, Hancock y Naaman (2023). [Human heuristics for AI-generated language are flawed](https://pmc.ncbi.nlm.nih.gov/articles/PMC10089155). PNAS.
- Kosmyna et al. (2025). [Your brain on ChatGPT](https://arxiv.org/abs/2506.08872). Preprint, muestra pequeña.
- Lev-Ari y Keysar (2010). [Why don't we believe non-native speakers?](https://news.uchicago.edu/story/foreign-accents-make-speakers-seem-less-truthful-listeners-research-shows) Journal of Experimental Social Psychology.
- Purcell et al. (2025). [Writing with AI boosts trust-building efficiency](https://www.sciencedirect.com/science/article/pii/S2589004225023533). iScience.
- Robertson y Díaz (2022). [Understanding and being understood](https://facctconference.org/static/pdfs_2022/facct22-3534638.pdf). FAccT 2022.
- Shin, Choung y Choi (2026). [Bridging or broadening gaps?](https://escholarship.org/uc/item/0q91t81t) Computers in Human Behavior.
- Sourati et al. (2026). [The shrinking landscape of linguistic diversity in the age of large language models](https://www.nature.com/articles/s41562-026-02550-0). Nature Human Behaviour.
- Yakura et al. [Empirical evidence of large language model's influence on human spoken communication](https://arxiv.org/html/2409.01754v1). Preprint, Max Planck Institute for Human Development.
- Zheltukhina et al. (2026). [When does AI assistance undermine relational authenticity?](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2026.1970730/full) Frontiers in Psychology.
- Zhu y Molnar (2025). [Blissful (A)Ignorance](https://arxiv.org/abs/2501.15678) y [The end of writing as we know it?](https://sciety.org/articles/activity/10.31234/osf.io/j8zgv_v1) Preprints.
