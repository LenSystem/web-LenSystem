window.CURSOS = window.CURSOS || [];
window.CURSOS.push({
  id: "word",
  nombre: "Microsoft Word",
  resumen: "Del primer párrafo a documentos largos y automatizados.",
  capitulos: [
    {
      n: 0, t: "Primer documento",
      i: "Word sirve para crear cartas, informes y más. Empezarás por escribir, seleccionar y guardar.",
      s: [
        ["Conoce la ventana", "Arriba está la cinta, con fichas como Inicio e Insertar. En el centro está la hoja donde escribes y abajo la barra con el número de páginas y palabras.", ["Abre Word y elige Documento en blanco.", "Recorre las fichas y mira qué botones trae cada una."]],
        ["Escribir y seleccionar", "Escribe de corrido: Word pasa de línea solo. Pulsa Enter únicamente para empezar un párrafo nuevo. Para cambiar algo, primero hay que seleccionarlo.", ["Doble clic selecciona una palabra.", "Triple clic selecciona el párrafo.", "Ctrl+Z deshace."]],
        ["Guardar tu trabajo", "Guarda pronto y seguido. El formato .docx permite seguir editando; el PDF sirve para enviar sin que se mueva el diseño.", ["Usa Archivo > Guardar como y ponle un nombre claro.", "Para PDF usa Archivo > Exportar."]]
      ],
      g: [["Cinta", "Barra de fichas y botones."], ["Párrafo", "Texto que termina con Enter."], ["PDF", "Formato que conserva el diseño."]],
      e: ["Nota corta", "Escribe un título, deja que Word ajuste las líneas y pulsa Enter solo para cambiar de párrafo."],
      v: ["doc", ["AVISO", "La reunión será el viernes a las 3:00 p. m.", "Favor confirmar asistencia.", "La administración"]],
      w: [["El título va en su propia línea.", [0]], ["Cada idea forma un párrafo.", [1, 2]], ["La firma cierra el documento.", [3]]],
      p: [["¿Qué tecla termina un párrafo?", ["Enter", "Intro"], "La más grande a la derecha."], ["¿Cuál es la extensión normal de Word?", [".docx", "docx"], "Cuatro letras."]],
      q: [["¿Cuándo debes pulsar Enter?", "Al terminar un párrafo", "Al final de cada línea", "Después de cada palabra"], ["¿Qué atajo deshace un cambio?", "Ctrl+Z", "Ctrl+V", "Ctrl+C"], ["¿Qué formato conserva el diseño para enviar?", "PDF", "TXT", "CSV"]]
    },
    {
      n: 0, t: "Formato básico",
      i: "Un formato sencillo y constante hace que el texto se lea mejor.",
      s: [
        ["Fuente y tamaño", "La fuente es la forma de la letra. Usa una sola en todo el documento, en tamaño 11 o 12 para el texto y un poco mayor para el título.", ["Selecciona el texto.", "En Inicio elige fuente y tamaño."]],
        ["Resaltar lo importante", "Negrita, cursiva y subrayado ayudan a destacar. Si resaltas todo, nada resalta.", ["Selecciona la palabra.", "Ctrl+N pone negrita y Ctrl+K cursiva (Ctrl+B y Ctrl+I en Word en inglés)."]],
        ["Alineación y listas", "La alineación acomoda el texto entre los márgenes. Las viñetas sirven para elementos sueltos y la numeración para pasos en orden.", ["Centra los títulos.", "Selecciona varias líneas y pulsa Viñetas o Numeración."]]
      ],
      g: [["Fuente", "Diseño de las letras."], ["Viñeta", "Marca de un elemento de lista."], ["Justificar", "Igualar ambos márgenes del texto."]],
      e: ["Lista de requisitos", "Selecciona las líneas y pulsa Viñetas para convertirlas en lista."],
      v: ["doc", ["REQUISITOS", "• Copia de identidad", "• Dos fotografías", "• Solicitud firmada"]],
      w: [["Centra el título y ponlo en negrita.", [0]], ["Selecciona las tres líneas.", [1, 2, 3]], ["Aplica viñetas desde Inicio.", [1, 2, 3]]],
      p: [["¿En qué ficha está la negrita?", ["Inicio"], "Es la primera después de Archivo."], ["Para pasos en orden, ¿viñetas o numeración?", ["numeración", "numeracion"], "Indica secuencia."]],
      q: [["¿Qué alineación iguala ambos márgenes?", "Justificada", "Centrada", "Derecha"], ["¿Qué conviene para una secuencia de pasos?", "Lista numerada", "Subrayado", "Columnas"], ["¿Qué tamaño se lee bien en un informe?", "11 o 12", "6", "28"]]
    },
    {
      n: 1, t: "Estilos y diseño de página",
      i: "Los estilos dan orden al documento y permiten cambiarlo todo de una vez.",
      s: [
        ["Estilos", "Un estilo es un formato guardado con nombre. Si usas Título 1 en tus secciones, puedes cambiarlas todas a la vez y Word podrá crear el índice.", ["Coloca el cursor en el título.", "En Inicio elige Título 1.", "Para subtemas usa Título 2."]],
        ["Márgenes y orientación", "El margen es el espacio en blanco alrededor. La hoja puede ir vertical u horizontal.", ["Ve a Disposición (o Diseño de página).", "Elige Márgenes, Orientación y Tamaño."]],
        ["Saltos de página", "Para empezar en otra hoja no llenes de Enter, porque el texto se descuadra al editar.", ["Coloca el cursor donde termina la página.", "Pulsa Ctrl+Enter."]]
      ],
      g: [["Estilo", "Conjunto de formatos con nombre."], ["Margen", "Espacio entre el texto y el borde."], ["Salto de página", "Obliga a continuar en otra hoja."]],
      e: ["Informe ordenado", "Marca cada sección con Título 1. El panel de navegación mostrará el índice del documento."],
      v: ["doc", ["1. Introducción", "Texto de la introducción.", "2. Resultados", "Texto de los resultados."]],
      w: [["Aplica Título 1 a la primera sección.", [0]], ["Aplica el mismo estilo a la segunda.", [2]], ["El texto queda con estilo Normal.", [1, 3]]],
      p: [["¿Qué atajo inserta un salto de página?", ["Ctrl+Enter", "Ctrl+Intro"], "Ctrl y otra tecla."], ["¿Qué estilo usas para la sección principal?", ["Título 1", "Titulo 1"], "Título y un número."]],
      q: [["¿Ventaja de usar estilos?", "Cambiar el formato de todos a la vez", "Reducir el archivo a cero", "Traducir el texto"], ["¿Qué inicia una página nueva correctamente?", "Salto de página", "Muchos Enter", "Muchos espacios"], ["La orientación puede ser…", "vertical u horizontal", "redonda", "doble"]]
    },
    {
      n: 1, t: "Tablas e imágenes",
      i: "Las tablas ordenan datos y las imágenes apoyan la explicación.",
      s: [
        ["Crear una tabla", "Una tabla ordena datos en filas y columnas. Es mejor que separar con espacios.", ["Usa Insertar > Tabla y marca las casillas.", "Avanza con Tab.", "En la última celda, Tab crea otra fila."]],
        ["Dar formato a la tabla", "La primera fila nombra cada columna. Un estilo sencillo hace que se lea mejor.", ["Haz clic en la tabla y abre Diseño de tabla.", "Elige un estilo.", "En tablas largas activa Repetir filas de título."]],
        ["Imágenes", "Una imagen debe ayudar a explicar. Agrándala desde una esquina para que no se deforme.", ["Usa Insertar > Imágenes.", "Elige Ajustar texto para acomodarla.", "Agrega un título con Referencias > Insertar título."]]
      ],
      g: [["Fila de encabezado", "Primera fila que nombra las columnas."], ["Ajuste de texto", "Forma en que el texto rodea la imagen."], ["Título de imagen", "Rótulo numerado debajo o encima."]],
      e: ["Horario", "Una tabla de dos columnas, Día y Actividad, se lee mejor que espacios alineados a mano."],
      v: ["doc", ["Día | Actividad", "Lunes | Inventario", "Martes | Reporte", "Miércoles | Reunión"]],
      w: [["La primera fila es el encabezado.", [0]], ["Cada día ocupa una fila.", [1, 2, 3]], ["Con Tab en la última celda agregas otra.", [3]]],
      p: [["¿Qué tecla avanza a la siguiente celda?", ["Tab", "Tabulador"], "Tres letras."], ["¿Desde qué ficha insertas una tabla?", ["Insertar"], "Su nombre lo dice."]],
      q: [["Para no deformar una imagen, cambia su tamaño desde…", "las esquinas", "un solo lado", "el texto"], ["¿Qué pasa al pulsar Tab en la última celda?", "Se crea una fila", "Se borra la tabla", "Se cierra Word"], ["¿Qué controla cómo el texto rodea la imagen?", "Ajuste de texto", "Interlineado", "Margen"]]
    },
    {
      n: 2, t: "Documentos largos",
      i: "Índices, encabezados y secciones hacen manejable un documento extenso.",
      s: [
        ["Tabla de contenido", "Es el índice del documento. Word lo arma con los títulos que tienen estilo, así que no lo escribas a mano.", ["Aplica Título 1 y 2 a tus secciones.", "Usa Referencias > Tabla de contenido.", "Tras cambios, clic derecho > Actualizar campos."]],
        ["Numeración y secciones", "Para que la portada no lleve número se separa el documento en secciones, cada una con su propia configuración.", ["Al final de la portada usa Disposición > Saltos > Página siguiente.", "En el pie, desactiva Vincular al anterior.", "Inserta el número y haz que inicie en 1."]],
        ["Citas y bibliografía", "Citar es decir de dónde salió la información. Word guarda las fuentes y arma la lista.", ["Usa Referencias > Insertar cita.", "Elige el estilo, por ejemplo APA.", "Al final inserta Bibliografía."]]
      ],
      g: [["Sección", "Parte con su propio diseño de página."], ["Nota al pie", "Aclaración al final de la página."], ["Referencia cruzada", "Enlace a otra parte del documento."]],
      e: ["Trabajo universitario", "Portada sin número y contenido numerado desde 1 usando un salto de sección."],
      v: ["doc", ["Contenido", "Introducción ........ 1", "Método .............. 3", "Conclusiones ........ 7"]],
      w: [["La tabla se genera desde los títulos.", [0]], ["Cada Título 1 aparece con su página.", [1, 2, 3]], ["Actualiza el campo si cambian las páginas.", [0]]],
      p: [["¿En qué ficha está la Tabla de contenido?", ["Referencias"], "Empieza con R."], ["¿Qué salto permite numeración distinta?", ["sección", "seccion", "salto de sección", "salto de seccion"], "No es el de página."]],
      q: [["¿De qué depende la tabla de contenido automática?", "De los estilos de título", "Del color del texto", "De las imágenes"], ["¿Qué permite diseños distintos en un mismo archivo?", "Secciones", "Viñetas", "Negritas"], ["Tras agregar capítulos debes…", "actualizar la tabla", "escribirla a mano", "cambiar de archivo"]]
    },
    {
      n: 2, t: "Revisión y colaboración",
      i: "Trabajar en equipo requiere ver quién cambió qué.",
      s: [
        ["Control de cambios", "Deja marcado todo lo que se agrega o borra, para que el autor decida.", ["Activa Revisar > Control de cambios.", "Edita el texto.", "Acepta o rechaza cada cambio."]],
        ["Comentarios", "Son notas al margen para preguntar o sugerir sin tocar el texto.", ["Selecciona la frase.", "Usa Revisar > Nuevo comentario."]],
        ["Comparar y proteger", "Comparar muestra qué cambió entre dos archivos. Restringir edición evita cambios no deseados.", ["Usa Revisar > Comparar y elige las dos versiones.", "Usa Restringir edición para limitar."]]
      ],
      g: [["Control de cambios", "Registro visible de ediciones."], ["Comentario", "Nota al margen."], ["Versión", "Estado guardado del documento."]],
      e: ["Revisión de contrato", "Activa el control de cambios antes de enviar el borrador; así verás cada modificación."],
      v: ["doc", ["CONTRATO", "El plazo será de 30 días.", "Comentario: confirmar la fecha.", "Firma del cliente"]],
      w: [["Activa el control de cambios.", [0]], ["Edita el plazo: queda marcado.", [1]], ["Deja un comentario para la otra persona.", [2]]],
      p: [["¿En qué ficha está el Control de cambios?", ["Revisar"], "Sirve para revisar."], ["¿Qué herramienta muestra diferencias entre dos versiones?", ["Comparar"], "Un verbo."]],
      q: [["¿Qué permite el control de cambios?", "Aceptar o rechazar ediciones", "Imprimir más rápido", "Crear tablas"], ["Un comentario…", "no altera el texto", "borra el párrafo", "cambia márgenes"], ["¿Para qué sirve Restringir edición?", "Limitar quién cambia el contenido", "Comprimir imágenes", "Traducir"]]
    },
    {
      n: 3, t: "Combinar correspondencia",
      i: "Genera cartas personalizadas para muchas personas desde una sola plantilla.",
      s: [
        ["Preparar la lista", "La combinación une una carta con una lista de personas. La lista suele hacerse en Excel, con un título por columna.", ["Crea columnas Nombre y Saldo.", "Guarda y cierra el archivo."]],
        ["Insertar los campos", "Un campo es un espacio que se llena con el dato de cada persona.", ["En Correspondencia pulsa Seleccionar destinatarios.", "Elige tu archivo de Excel.", "Usa Insertar campo combinado donde va cada dato."]],
        ["Revisar y finalizar", "Mira cómo queda antes de imprimir o enviar.", ["Pulsa Vista previa de resultados.", "Usa Finalizar y combinar."]]
      ],
      g: [["Campo de combinación", "Espacio que se llena con datos."], ["Origen de datos", "Lista de destinatarios."], ["Vista previa", "Muestra el resultado antes de enviar."]],
      e: ["Cartas de cobro", "Una plantilla y una lista de 50 clientes producen 50 cartas con su nombre y saldo."],
      v: ["doc", ["Estimado(a) «Nombre»:", "Su saldo es de L «Saldo».", "Favor cancelar antes del viernes.", "LenSystem"]],
      w: [["Inserta el campo del nombre.", [0]], ["Inserta el campo del saldo.", [1]], ["Usa la vista previa para revisar cada carta.", [0, 1]]],
      p: [["¿En qué ficha está la combinación?", ["Correspondencia"], "Empieza con C."], ["¿Qué programa suele guardar la lista de destinatarios?", ["Excel", "Microsoft Excel"], "Hojas de cálculo."]],
      q: [["¿Qué hace la combinación de correspondencia?", "Crea documentos personalizados desde una lista", "Une dos imágenes", "Protege con clave"], ["¿Qué es «Nombre»?", "Un campo", "Un comentario", "Un estilo"], ["Antes de enviar conviene…", "revisar la vista previa", "borrar la lista", "quitar los campos"]]
    },
    {
      n: 3, t: "Plantillas, formularios y accesibilidad",
      i: "Crea documentos reutilizables y que cualquier persona pueda leer.",
      s: [
        ["Plantillas", "Una plantilla es un modelo. Cada vez que la abres se crea una copia y el original queda intacto.", ["Diseña el documento base.", "Guarda como tipo Plantilla de Word (.dotx)."]],
        ["Formularios", "Los controles de contenido son espacios para llenar: texto, fecha o lista.", ["Activa la ficha Programador.", "Inserta el control donde va cada dato.", "En Propiedades escribe las opciones de la lista."]],
        ["Accesibilidad", "Un documento accesible lo puede usar también quien no ve bien.", ["Usa estilos de título.", "Agrega texto alternativo a las imágenes.", "Usa Revisar > Comprobar accesibilidad."]]
      ],
      g: [["Plantilla", "Modelo para crear documentos."], ["Control de contenido", "Campo para llenar."], ["Texto alternativo", "Descripción de una imagen."]],
      e: ["Solicitud de permiso", "Un formulario con fecha y lista de motivos se llena sin dañar el diseño."],
      v: ["doc", ["SOLICITUD", "Nombre: [escriba aquí]", "Fecha: [elegir fecha]", "Motivo: [lista desplegable]"]],
      w: [["Inserta un control de texto.", [1]], ["Agrega un selector de fecha.", [2]], ["Agrega la lista de motivos.", [3]]],
      p: [["¿Qué extensión tiene una plantilla de Word?", [".dotx", "dotx"], "Empieza con d."], ["¿Qué descripción necesita una imagen para ser accesible? Dos palabras.", ["texto alternativo"], "Texto…"]],
      q: [["Al abrir una plantilla se crea…", "un documento nuevo basado en ella", "una hoja de cálculo", "un PDF"], ["¿Para qué sirve el texto alternativo?", "Describir imágenes a quien no las ve", "Cambiar la fuente", "Contar palabras"], ["¿Dónde están los controles de contenido?", "En la ficha Programador", "En Vista", "En Ayuda"]]
    }
  ],
  final: [
    ["¿Qué termina un párrafo?", "Enter", "La barra espaciadora", "Tab"], ["¿Extensión normal de Word?", ".docx", ".xlsx", ".pptx"], ["¿Qué alineación iguala los márgenes?", "Justificada", "Izquierda", "Centrada"],
    ["¿Qué usas para títulos consistentes?", "Estilos", "Espacios", "Color manual"], ["¿Qué inicia una página nueva?", "Ctrl+Enter", "Ctrl+Z", "Ctrl+C"], ["¿Desde dónde insertas tablas?", "Insertar", "Revisar", "Referencias"],
    ["La tabla de contenido se basa en…", "estilos de título", "negritas", "viñetas"], ["¿Qué permite numeraciones distintas?", "Saltos de sección", "Saltos de línea", "Márgenes"], ["¿Qué registra las ediciones?", "Control de cambios", "Zoom", "Portapapeles"],
    ["¿Qué crea cartas personalizadas?", "Combinar correspondencia", "Ortografía", "Columnas"], ["¿Extensión de una plantilla?", ".dotx", ".txt", ".csv"], ["¿Qué mejora la accesibilidad?", "Texto alternativo", "Letra diminuta", "Imágenes sin descripción"]
  ]
});
