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
        ["La ventana", "Arriba está la cinta con fichas como Inicio e Insertar. Al centro está la página y abajo la barra de estado con el número de palabras."],
        ["Escribir y seleccionar", "Pulsa Enter solo al terminar un párrafo. Doble clic selecciona una palabra y triple clic un párrafo."],
        ["Guardar", "Usa Archivo > Guardar como. El formato normal es .docx; Exportar permite crear un PDF."]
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
        ["Fuente", "Elige tipo y tamaño. Para texto de informes, 11 o 12 puntos se leen bien."],
        ["Énfasis", "Negrita, cursiva y subrayado están en Inicio. Úsalos solo para lo importante."],
        ["Alineación y listas", "Alinea a la izquierda, centro, derecha o justificado. Usa viñetas para elementos y numeración para pasos."]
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
        ["Estilos", "Aplica Título 1 y Título 2 en lugar de agrandar letras a mano. Si modificas el estilo, cambian todos."],
        ["Márgenes y orientación", "En Disposición (o Diseño de página) ajustas márgenes, orientación y tamaño."],
        ["Saltos", "Ctrl+Enter inicia una página nueva sin llenar de Enter."]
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
        ["Crear tablas", "Insertar > Tabla. La tecla Tab avanza de celda y en la última crea una fila."],
        ["Diseño de tabla", "Aplica un estilo, repite la fila de encabezado y evita bordes innecesarios."],
        ["Imágenes", "Insertar > Imágenes. Elige el ajuste de texto y cambia el tamaño desde las esquinas para no deformar."]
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
        ["Tabla de contenido", "Referencias > Tabla de contenido la crea a partir de los estilos de título. Actualízala tras cambios."],
        ["Encabezado y pie", "Insertar > Número de página. Los saltos de sección permiten numeraciones distintas."],
        ["Notas y citas", "Referencias permite notas al pie, citas y bibliografía."]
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
        ["Control de cambios", "Revisar > Control de cambios registra cada edición para aceptarla o rechazarla."],
        ["Comentarios", "Selecciona texto e inserta un comentario sin modificar el documento."],
        ["Comparar y proteger", "Comparar muestra diferencias entre dos versiones. Restringir edición limita los cambios."]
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
        ["Origen de datos", "Prepara en Excel una tabla con una columna por dato: Nombre, Correo, Saldo."],
        ["Campos", "Correspondencia > Iniciar combinación, selecciona destinatarios e inserta campos como «Nombre»."],
        ["Finalizar", "Revisa la vista previa y genera documentos, impresiones o correos."]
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
        ["Plantillas", "Guarda como .dotx para abrir siempre una copia nueva."],
        ["Controles de contenido", "Desde Programador agrega cuadros de texto, fechas y listas desplegables."],
        ["Accesibilidad", "Usa estilos, texto alternativo en imágenes y el Comprobador de accesibilidad."]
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
