window.CURSOS = window.CURSOS || [];
window.CURSOS.push({
  id: "powerpoint",
  nombre: "Microsoft PowerPoint",
  resumen: "De la primera diapositiva a presentaciones ejecutivas.",
  capitulos: [
    {
      n: 0, t: "Primera presentación",
      i: "Una presentación es una serie de diapositivas que apoyan lo que vas a explicar.",
      s: [
        ["Conoce la ventana", "A la izquierda ves las miniaturas, en el centro la diapositiva que editas y abajo las notas para ti.", ["Abre PowerPoint y elige Presentación en blanco."]],
        ["Agregar diapositivas", "El diseño indica dónde va el título y dónde el contenido. Elegir uno evita acomodar cuadros a mano.", ["Usa Inicio > Nueva diapositiva.", "Elige Título y contenido.", "Haz clic en el cuadro y escribe."]],
        ["Guardar y presentar", "El formato es .pptx. Al presentar, la diapositiva ocupa toda la pantalla.", ["Guarda con un nombre claro.", "F5 inicia desde el principio; las flechas avanzan y Esc sale."]]
      ],
      g: [["Diapositiva", "Cada pantalla de la presentación."], ["Diseño", "Distribución de los espacios."], ["Marcador de posición", "Cuadro listo para escribir."]],
      e: ["Presentarte", "Tres diapositivas: quién soy, qué hago y cómo contactarme."],
      v: ["slides", [["LenSystem", "Soluciones digitales"], ["Servicios", "Excel", "Word"], ["Contacto", "San Pedro Sula"]]],
      w: [["La primera es la portada.", [0]], ["La segunda desarrolla el tema.", [1]], ["La última indica cómo contactarte.", [2]]],
      p: [["¿Qué tecla inicia la presentación desde el principio?", ["F5"], "Tecla de función."], ["¿Cuál es la extensión de PowerPoint?", [".pptx", "pptx"], "Empieza con p."]],
      q: [["¿Qué define un diseño de diapositiva?", "La distribución del contenido", "El precio", "La impresora"], ["¿Qué tecla termina la presentación?", "Esc", "F2", "Tab"], ["¿Dónde se ven las miniaturas?", "A la izquierda", "En otro programa", "Solo al imprimir"]]
    },
    {
      n: 0, t: "Texto claro",
      i: "La diapositiva resume; tú explicas. Menos texto se entiende mejor.",
      s: [
        ["Una idea por diapositiva", "El público no puede leer y escucharte a la vez. Pon una sola idea y que el título la diga.", ["Escribe primero el título como frase.", "Deja debajo solo lo que la apoya."]],
        ["Texto breve", "La diapositiva es un resumen; los detalles los dices tú y los guardas en las notas.", ["Usa pocas viñetas y frases cortas.", "Pasa las explicaciones largas a las notas."]],
        ["Que se pueda leer", "Usa letra grande y colores que contrasten: oscuro sobre claro o claro sobre oscuro.", ["Procura no bajar de 24 puntos.", "Revisa la diapositiva desde lejos."]]
      ],
      g: [["Contraste", "Diferencia entre texto y fondo."], ["Jerarquía", "Orden visual de importancia."], ["Notas del orador", "Apuntes que el público no ve."]],
      e: ["Mejor título", "En vez de «Ventas», escribe «Las ventas subieron en marzo»."],
      v: ["slides", [["Las ventas subieron", "Marzo fue el mejor mes"], ["Próximos pasos", "Ampliar inventario", "Capacitar al equipo"]]],
      w: [["El título comunica la conclusión.", [0]], ["Las viñetas son cortas.", [1]]],
      p: [["¿Cuántas ideas principales conviene por diapositiva?", ["1", "una"], "La menor cantidad."], ["¿Dónde escribes apuntes que el público no ve?", ["notas", "notas del orador"], "Debajo de la diapositiva."]],
      q: [["¿Qué mejora la lectura?", "Buen contraste", "Letra pequeña", "Fondo recargado"], ["Las viñetas deben ser…", "breves", "párrafos completos", "todas en mayúsculas"], ["Un buen título…", "dice el mensaje", "se deja vacío", "repite la fecha"]]
    },
    {
      n: 1, t: "Temas, imágenes y formas",
      i: "Un diseño constante da aspecto profesional.",
      s: [
        ["Temas", "Un tema aplica colores y fuentes a toda la presentación para que se vea ordenada.", ["Abre la ficha Diseño.", "Elige un tema y una variante."]],
        ["Imágenes", "Usa fotos nítidas, propias o con permiso, que tengan que ver con lo que dices.", ["Usa Insertar > Imágenes.", "Cambia el tamaño desde las esquinas."]],
        ["Formas y alineación", "Las formas ordenan ideas. Se ven mejor si tienen el mismo tamaño y separación.", ["Dibuja una forma y duplícala con Ctrl+D.", "Selecciona todas.", "Usa Organizar > Alinear."]]
      ],
      g: [["Tema", "Conjunto de colores, fuentes y efectos."], ["Alinear", "Poner objetos en la misma línea."], ["Agrupar", "Unir objetos para moverlos juntos."]],
      e: ["Tres servicios", "Tres formas iguales y distribuidas muestran opciones del mismo nivel."],
      v: ["slides", [["Excel", "Reportes"], ["Word", "Informes"], ["PowerPoint", "Ventas"]]],
      w: [["Crea la primera forma.", [0]], ["Duplícala para mantener el tamaño.", [1, 2]], ["Selecciona las tres y distribúyelas.", [0, 1, 2]]],
      p: [["¿En qué ficha eliges el tema?", ["Diseño"], "Empieza con D."], ["¿Qué atajo duplica un objeto seleccionado?", ["Ctrl+D"], "Ctrl y la inicial de duplicar."]],
      q: [["¿Qué cambia un tema?", "Colores y fuentes de toda la presentación", "El nombre del archivo", "El teclado"], ["¿Para qué sirve Agrupar?", "Mover varios objetos como uno", "Borrar diapositivas", "Grabar audio"], ["Las imágenes deben usarse…", "con permiso", "siempre estiradas", "en baja resolución"]]
    },
    {
      n: 1, t: "Gráficos y SmartArt",
      i: "Un gráfico o un diagrama explica en segundos lo que un párrafo tarda.",
      s: [
        ["Elegir el gráfico", "Columnas para comparar, líneas para ver cambios en el tiempo y circular para partes de un total.", ["Usa Insertar > Gráfico.", "Escribe tus datos en la hoja que se abre."]],
        ["Que el dato se entienda", "Quita lo que sobra y destaca la cifra importante.", ["Agrega etiquetas de datos.", "Pinta de otro color solo la barra principal."]],
        ["SmartArt", "Son diagramas listos para mostrar pasos, ciclos o niveles.", ["Usa Insertar > SmartArt.", "Elige Proceso.", "Escribe cada paso."]]
      ],
      g: [["SmartArt", "Diagrama prediseñado."], ["Leyenda", "Explica los colores del gráfico."], ["Etiqueta de datos", "Valor mostrado sobre el gráfico."]],
      e: ["Proceso de trabajo", "Un SmartArt de proceso: Diagnóstico, Desarrollo y Entrega."],
      v: ["slides", [["Diagnóstico", "Paso 1"], ["Desarrollo", "Paso 2"], ["Entrega", "Paso 3"]]],
      w: [["Primero el diagnóstico.", [0]], ["Después el desarrollo.", [1]], ["Al final la entrega.", [2]]],
      p: [["¿Qué herramienta crea diagramas de proceso listos?", ["SmartArt"], "Smart…"], ["¿Desde qué ficha insertas un gráfico?", ["Insertar"], "Su nombre lo dice."]],
      q: [["¿Qué usarías para mostrar una jerarquía?", "SmartArt", "Transición", "Notas"], ["¿Qué explica los colores de un gráfico?", "La leyenda", "El patrón", "El pie"], ["Un buen gráfico…", "destaca el dato importante", "usa todos los efectos", "no tiene título"]]
    },
    {
      n: 2, t: "Patrón de diapositivas",
      i: "El patrón permite cambiar el diseño de toda la presentación en un solo lugar.",
      s: [
        ["Qué es el patrón", "Es la diapositiva que manda sobre las demás. Lo que cambias ahí se aplica a todos sus diseños.", ["Abre Vista > Patrón de diapositivas.", "Selecciona la primera miniatura, la más grande."]],
        ["Logo y fuentes", "Coloca una sola vez lo que debe repetirse.", ["Inserta el logo en una esquina.", "Cambia la fuente de títulos.", "Pulsa Cerrar vista Patrón."]],
        ["Guardar como plantilla", "Así usas el mismo diseño en futuras presentaciones.", ["Usa Guardar como.", "Elige Plantilla de PowerPoint (.potx)."]]
      ],
      g: [["Patrón", "Diapositiva que controla el diseño general."], [".potx", "Plantilla de PowerPoint."], ["Identidad visual", "Colores, logo y fuentes de una marca."]],
      e: ["Logo en todas", "Coloca el logo en el patrón una sola vez."],
      v: ["slides", [["PATRÓN", "Logo", "Pie"], ["Diseño 1", "Logo"], ["Diseño 2", "Logo"]]],
      w: [["Edita el patrón.", [0]], ["Los diseños heredan el logo.", [1, 2]]],
      p: [["¿En qué ficha está el Patrón de diapositivas?", ["Vista"], "Cinco letras."], ["¿Extensión de una plantilla de PowerPoint?", [".potx", "potx"], "Empieza con po."]],
      q: [["¿Qué hace el patrón?", "Controla el diseño general", "Reproduce videos", "Cuenta palabras"], ["Un logo puesto en el patrón…", "se repite en los diseños", "solo sale una vez", "no se imprime nunca"], ["¿Qué archivo es una plantilla?", ".potx", ".pptx", ".ppsx"]]
    },
    {
      n: 2, t: "Transiciones y animaciones",
      i: "El movimiento debe guiar la atención, no distraer.",
      s: [
        ["Transiciones", "Son el efecto al pasar de una diapositiva a otra. Una sola y discreta es suficiente.", ["Abre Transiciones.", "Elige Desvanecer.", "Pulsa Aplicar a todo."]],
        ["Animaciones", "Mueven un objeto dentro de la diapositiva. Sirven para mostrar puntos uno por uno.", ["Selecciona el cuadro de texto.", "En Animaciones elige Aparecer.", "Ordena en el Panel de animación."]],
        ["Transformación", "Mueve suavemente un objeto de una diapositiva a la siguiente. Está en PowerPoint 2019 y Microsoft 365.", ["Duplica la diapositiva.", "Cambia de lugar o tamaño el objeto.", "Aplica la transición Transformación."]]
      ],
      g: [["Transición", "Cambio entre diapositivas."], ["Animación", "Movimiento de un objeto."], ["Desencadenador", "Lo que inicia una animación."]],
      e: ["Revelar por pasos", "Anima las viñetas con Aparecer para explicarlas una por una."],
      v: ["slides", [["Antes", "Texto junto"], ["Paso a paso", "Uno", "Dos"]]],
      w: [["Aplica una transición discreta.", [0]], ["Anima cada viñeta por separado.", [1]]],
      p: [["¿Cómo se llama el efecto entre dos diapositivas?", ["transición", "transicion"], "Empieza con T."], ["¿Qué atajo presenta desde la diapositiva actual?", ["Shift+F5", "Mayús+F5", "Mayus+F5"], "Una tecla más F5."]],
      q: [["Una animación se aplica a…", "un objeto", "todo el equipo", "el archivo"], ["¿Qué controla el orden de las animaciones?", "Panel de animación", "Regla", "Notas"], ["El movimiento debe…", "guiar la atención", "ser lo más llamativo", "usarse en todo"]]
    },
    {
      n: 3, t: "Presentación interactiva y multimedia",
      i: "Permite saltar a secciones y apóyate en audio o video cuando aporten.",
      s: [
        ["Enlaces y zoom", "Permiten saltar a otra parte sin pasar todas las diapositivas.", ["Selecciona un botón.", "Usa Insertar > Vínculo > Lugar de este documento.", "Para un índice visual usa Insertar > Zoom."]],
        ["Audio y video", "Úsalos solo si ayudan a explicar, y pruébalos antes.", ["Usa Insertar > Video o Audio.", "Prueba en el equipo donde presentarás."]],
        ["Grabar y exportar", "Puedes narrar tu presentación y convertirla en video.", ["Abre Grabar e inicia.", "Usa Archivo > Exportar > Crear un vídeo."]]
      ],
      g: [["Hipervínculo", "Enlace a otra diapositiva o página."], ["Zoom de resumen", "Índice visual navegable."], ["Narración", "Voz grabada en la presentación."]],
      e: ["Menú", "Una diapositiva con botones lleva a cada servicio y regresa al menú."],
      v: ["slides", [["Menú", "Excel", "Word"], ["Excel", "Volver"], ["Word", "Volver"]]],
      w: [["El menú tiene dos botones.", [0]], ["Cada botón abre su sección.", [1, 2]], ["«Volver» regresa al menú.", [0]]],
      p: [["¿Desde qué ficha insertas un vínculo?", ["Insertar"], "Igual que las imágenes."], ["¿Cómo se llama la voz grabada? Una palabra.", ["narración", "narracion"], "Empieza con n."]],
      q: [["¿Qué permite un hipervínculo?", "Saltar a otra diapositiva", "Cambiar el tema", "Guardar PDF"], ["Antes de presentar con video debes…", "probarlo en el equipo", "borrar las notas", "quitar el sonido"], ["¿Se puede exportar como video?", "Sí", "No", "Solo sin imágenes"]]
    },
    {
      n: 3, t: "Presentaciones ejecutivas",
      i: "Una presentación para directivos va directo a la decisión.",
      s: [
        ["Ordenar el mensaje", "Quien decide tiene poco tiempo: di primero qué propones, luego por qué y al final las pruebas.", ["Diapositiva 1: la decisión que pides.", "Diapositiva 2: dos o tres razones.", "Deja los cálculos en un anexo."]],
        ["Vista del moderador", "Con dos pantallas, el público ve la diapositiva y tú ves las notas, el reloj y lo que sigue.", ["Conecta el proyector.", "Presenta con Alt+F5."]],
        ["Ensayar y entregar", "Practicar te dice cuánto tardas y dónde te trabas.", ["Usa Presentación con diapositivas > Ensayar intervalos.", "Guarda una copia en PDF."]]
      ],
      g: [["Resumen ejecutivo", "Lo esencial en una página."], ["Vista del moderador", "Pantalla privada del expositor."], ["Anexo", "Detalle disponible si preguntan."]],
      e: ["Pedir presupuesto", "Abre con cuánto necesitas y qué se logrará; deja los cálculos al anexo."],
      v: ["slides", [["Decisión", "Aprobar la compra"], ["Razones", "Ahorro", "Rapidez"], ["Anexo", "Cálculos"]]],
      w: [["Empieza con lo que pides.", [0]], ["Sustenta con pocas razones.", [1]], ["Guarda el detalle en el anexo.", [2]]],
      p: [["En una presentación ejecutiva, ¿qué va primero?", ["conclusión", "conclusion", "la conclusión", "la conclusion", "decisión", "decision"], "No son los antecedentes."], ["¿Dónde va el detalle extra?", ["anexo", "el anexo", "anexos"], "Empieza con a."]],
      q: [["¿Qué ve solo el expositor?", "La vista del moderador", "La transición", "El fondo"], ["Una copia en PDF sirve como…", "respaldo", "plantilla editable", "animación"], ["El orden recomendado es…", "conclusión, razones, evidencia", "anexo primero", "al azar"]]
    }
  ],
  final: [
    ["¿Extensión de PowerPoint?", ".pptx", ".docx", ".xlsx"], ["¿Qué inicia la presentación?", "F5", "F2", "F4"], ["¿Cuántas ideas por diapositiva?", "Una principal", "Todas", "Diez"],
    ["¿Qué cambia colores y fuentes a la vez?", "El tema", "La nota", "El zoom"], ["¿Qué crea diagramas listos?", "SmartArt", "Transición", "Regla"], ["¿Qué atajo duplica un objeto?", "Ctrl+D", "Ctrl+Z", "Ctrl+P"],
    ["¿Qué controla el diseño de todas?", "El patrón", "Las notas", "La leyenda"], ["El efecto entre diapositivas es…", "una transición", "una animación", "un vínculo"], ["¿Plantilla de PowerPoint?", ".potx", ".dotx", ".xlsm"],
    ["¿Qué permite saltar entre secciones?", "Hipervínculos", "Márgenes", "Fórmulas"], ["¿Qué ve solo quien expone?", "Vista del moderador", "Portada", "Anexo"], ["En una presentación ejecutiva va primero…", "la conclusión", "el anexo", "la despedida"]
  ]
});
