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
        ["La ventana", "A la izquierda están las miniaturas, al centro la diapositiva y abajo las notas."],
        ["Diapositivas y diseños", "Inicio > Nueva diapositiva. El diseño define dónde van títulos y contenido."],
        ["Guardar y presentar", "El formato es .pptx. F5 inicia desde el principio y Esc termina."]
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
        ["Una idea por diapositiva", "El título debe decir el mensaje principal."],
        ["Viñetas cortas", "Usa frases breves y evita párrafos largos."],
        ["Legibilidad", "Letra grande y buen contraste entre texto y fondo."]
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
        ["Temas", "En Diseño eliges colores y fuentes para toda la presentación."],
        ["Imágenes", "Usa imágenes propias o con permiso, con buena resolución y sin deformarlas."],
        ["Formas y alineación", "Organizar > Alinear y Distribuir dejan los objetos ordenados."]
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
        ["Gráficos", "Insertar > Gráfico. Los datos se editan en una hoja parecida a Excel."],
        ["SmartArt", "Diagramas listos para procesos, ciclos y jerarquías."],
        ["Claridad", "Quita adornos y destaca solo el dato importante."]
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
        ["Patrón", "Vista > Patrón de diapositivas. Lo que pongas ahí aparece en los diseños asociados."],
        ["Diseños propios", "Crea diseños con tus marcadores de posición."],
        ["Plantilla", "Guarda como .potx para reutilizar la identidad."]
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
        ["Transiciones", "Efecto al pasar de una diapositiva a otra. Usa uno discreto."],
        ["Animaciones", "Efecto sobre un objeto. El panel de animación controla orden y tiempo."],
        ["Transformación", "La transición Transformación mueve suavemente objetos entre dos diapositivas (Microsoft 365 o 2019 en adelante)."]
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
        ["Hipervínculos y zoom", "Insertar > Vínculo o Zoom para navegar entre secciones."],
        ["Audio y video", "Insertar > Multimedia. Comprueba que se reproduzcan en el equipo donde presentarás."],
        ["Grabación", "Grabar permite narrar y exportar como video."]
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
        ["Estructura", "Conclusión primero, luego razones y evidencia."],
        ["Vista del moderador", "Muestra notas, tiempo y siguiente diapositiva solo a ti."],
        ["Entrega", "Ensaya, revisa la accesibilidad y lleva una copia en PDF."]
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
