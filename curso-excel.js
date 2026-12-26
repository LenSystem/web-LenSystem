/* Curso de Excel. Formato de capítulo: n nivel, t título, i introducción, s subtemas,
   g glosario, e ejemplo, v imagen, w recorrido, p práctica, q examen (la 1.ª opción es la correcta). */
window.CURSOS = window.CURSOS || [];
window.CURSOS.push({
  id: "excel",
  nombre: "Microsoft Excel",
  resumen: "De la primera celda a las macros.",
  capitulos: [
    {
      n: 0, t: "La hoja de cálculo",
      i: "Excel organiza la información en una cuadrícula. En este capítulo aprenderás a ubicarte, escribir datos y guardar tu trabajo.",
      s: [
        ["Libro, hoja y celda", "Un archivo de Excel se llama libro. Dentro tiene hojas, como las páginas de un cuaderno. Cada hoja es una cuadrícula: las columnas van con letras y las filas con números. Donde se cruzan está la celda, y su nombre es la letra más el número.", ["Abre Excel y elige Libro en blanco.", "Haz clic en la columna B, fila 3.", "Mira el cuadro de nombres, arriba a la izquierda: dirá B3."]],
        ["Texto, números y fechas", "No todo se guarda igual. El texto sirve para nombres, los números para calcular y las fechas para ordenar por tiempo. Excel alinea el texto a la izquierda y los números a la derecha; si un número queda a la izquierda, lo tomó como texto.", ["En A1 escribe Cuaderno y pulsa Enter.", "En B1 escribe 25, sin letras ni símbolos.", "Comprueba hacia qué lado quedó cada uno."]],
        ["Corregir y guardar", "Equivocarse es normal. Puedes corregir solo una parte de la celda sin escribir todo otra vez, y conviene guardar desde el principio.", ["Selecciona la celda y pulsa F2 para editarla.", "Usa Ctrl+Z para deshacer el último cambio.", "Pulsa Ctrl+G (Ctrl+S en Excel en inglés) y ponle nombre al archivo."]]
      ],
      g: [["Libro", "Archivo de Excel."], ["Celda", "Cruce de una columna y una fila."], ["Rango", "Grupo de celdas, por ejemplo A1:B4."], ["Barra de fórmulas", "Muestra el contenido real de la celda activa."]],
      e: ["Lista de compras", "En A1 escribe Producto y en B1 Cantidad. Debajo anota cada artículo con su cantidad como número, sin letras, para poder sumarla después."],
      v: ["grid", [["Producto", "Cantidad"], ["Cuadernos", "5"], ["Lápices", "12"], ["Borradores", "3"]]],
      w: [["Los encabezados van en la fila 1.", ["A1", "B1"]], ["A2 es la columna A, fila 2.", ["A2"], "Cuadernos"], ["El rango B2:B4 reúne todas las cantidades.", ["B2", "B3", "B4"]]],
      p: [["¿Cómo se llama la celda de la columna C y la fila 5?", ["C5"], "Primero la letra."], ["Escribe el rango que va de A1 hasta B4.", ["A1:B4"], "Usa dos puntos."]],
      q: [["¿Qué es una celda?", "El cruce de una columna y una fila", "Un archivo completo", "Una hoja nueva"], ["¿Qué tecla permite editar la celda activa?", "F2", "F5", "Esc"], ["¿Cómo se identifican las columnas?", "Con letras", "Con números romanos", "Con colores"]]
    },
    {
      n: 0, t: "Primeras fórmulas",
      i: "Una fórmula siempre empieza con el signo igual. Con ella Excel calcula y actualiza el resultado cuando cambian los datos.",
      s: [
        ["Cómo se arma una fórmula", "Una fórmula es una cuenta que Excel hace por ti. Siempre empieza con el signo =. En lugar de escribir los números, escribe las celdas donde están: así el resultado cambia solo cuando cambias un dato.", ["Escribe 25 en B2 y 4 en C2.", "En D2 escribe =B2*C2 y pulsa Enter.", "Cambia C2 por 6 y mira cómo cambia D2."]],
        ["Operadores y orden", "Se usa + para sumar, - para restar, * para multiplicar y / para dividir. Excel resuelve primero los paréntesis, después multiplicaciones y divisiones, y al final sumas y restas.", ["=2+3*4 da 14.", "=(2+3)*4 da 20."]],
        ["SUMA, PROMEDIO, MAX y MIN", "Una función es una fórmula que ya viene preparada. Lo que va entre paréntesis es el rango: B2:B4 significa desde B2 hasta B4.", ["=SUMA(B2:B4) suma los valores.", "=PROMEDIO(B2:B4) calcula la media.", "=MAX(B2:B4) da el mayor y =MIN(B2:B4) el menor."]]
      ],
      g: [["Fórmula", "Cálculo que empieza con =."], ["Función", "Fórmula ya preparada, como SUMA."], ["Argumento", "Dato que recibe una función."]],
      e: ["Total de una venta", "Si B2 tiene el precio 25 y C2 la cantidad 4, en D2 escribe =B2*C2 y obtendrás 100."],
      v: ["grid", [["Mes", "Venta"], ["Enero", "1200"], ["Febrero", "1500"], ["Marzo", "1800"], ["Total", ""]]],
      w: [["Selecciona B5, donde irá el total.", ["B5"]], ["Escribe la fórmula con el rango de ventas.", ["B2", "B3", "B4"], "=SUMA(B2:B4)"], ["Pulsa Enter: el total es 4500.", ["B5"], "=SUMA(B2:B4)", { B5: "4500" }]],
      p: [["Escribe la fórmula para sumar de B2 a B10.", ["=SUMA(B2:B10)"], "Empieza con =SUMA("], ["Escribe la fórmula que multiplica A2 por B2.", ["=A2*B2", "=B2*A2"], "Usa el asterisco."]],
      q: [["¿Con qué signo empieza una fórmula?", "=", "#", "@"], ["¿Cuánto da =2+3*4?", "14", "20", "24"], ["¿Qué función calcula la media?", "PROMEDIO", "SUMA", "CONTAR"]]
    },
    {
      n: 1, t: "Referencias, formato y tablas",
      i: "Copiar fórmulas sin errores depende de entender las referencias. También darás formato y convertirás tus datos en tabla.",
      s: [
        ["Referencia relativa", "Al copiar una fórmula hacia abajo, Excel ajusta las celdas solo. Si D2 tiene =B2*C2, al copiarla a D3 queda =B3*C3. Eso se llama referencia relativa.", ["Escribe la fórmula en la primera fila.", "Arrastra el cuadrito de la esquina inferior derecha hacia abajo."]],
        ["Referencia absoluta", "A veces una celda no debe moverse, como una tasa de impuesto. El signo $ la deja fija: $E$1 siempre será E1.", ["Escribe =B2*E1.", "Con el cursor sobre E1, pulsa F4: quedará $E$1.", "Copia la fórmula y revisa que E1 no cambie."]],
        ["Formato y tablas", "El formato cambia cómo se ve un número, no su valor. Convertir los datos en tabla agrega filtros y hace que crezca sola al añadir filas.", ["Selecciona los precios y elige formato Moneda.", "Selecciona los datos y usa Insertar > Tabla.", "Usa la flecha del encabezado para filtrar."]]
      ],
      g: [["Referencia relativa", "Cambia al copiar la fórmula."], ["Referencia absoluta", "Permanece fija gracias al signo $."], ["Filtro", "Muestra solo las filas que cumplen un criterio."]],
      e: ["Impuesto fijo", "Con la tasa 15% en E1, la fórmula =B2*$E$1 puede copiarse a todas las filas y siempre usará E1."],
      v: ["grid", [["Producto", "Precio", "ISV", "", "Tasa"], ["Mouse", "200", "", "", "15%"], ["Teclado", "400", "", "", ""]]],
      w: [["La tasa está en E2 y no debe moverse.", ["E2"]], ["En C2 multiplica el precio por la tasa fija.", ["C2"], "=B2*$E$2", { C2: "30" }], ["Al copiar a C3, B2 cambia a B3 y E2 sigue igual.", ["C3"], "=B3*$E$2", { C3: "60" }]],
      p: [["Escribe la referencia absoluta de la celda D1.", ["$D$1"], "Dos signos de dólar."], ["Multiplica B5 por la celda fija F1.", ["=B5*$F$1", "=$F$1*B5"], "F1 lleva $ en columna y fila."]],
      q: [["¿Qué hace el signo $ en $A$1?", "Fija la referencia", "Convierte a moneda", "Suma la celda"], ["¿Qué tecla alterna los tipos de referencia?", "F4", "F1", "F12"], ["El formato de porcentaje cambia…", "cómo se ve el valor", "el valor guardado", "la fórmula"]]
    },
    {
      n: 1, t: "Decisiones y conteos",
      i: "Las funciones lógicas permiten que la hoja responda según una condición.",
      s: [
        ["La función SI", "SI toma una decisión. Tiene tres partes: la pregunta, qué mostrar si es verdad y qué mostrar si no. Los textos van entre comillas.", ["Escribe una nota en B2.", "En C2 escribe =SI(B2>=70,\"Aprobado\",\"Reprobado\").", "Cambia la nota a 60 y observa el resultado."]],
        ["Y, O", "Sirven para preguntar varias cosas a la vez. Y pide que todas se cumplan; O acepta que se cumpla al menos una. Normalmente van dentro de SI.", ["=SI(Y(B2>=70,C2>=70),\"Aprobado\",\"Repasar\")", "=SI(O(B2>=90,C2>=90),\"Destacado\",\"\")"]],
        ["Contar y sumar con condición", "CONTAR.SI cuenta las celdas que cumplen algo y SUMAR.SI suma solo las que corresponden. Si tu Excel separa con punto y coma, usa ; en vez de la coma.", ["=CONTAR.SI(C2:C10,\"Aprobado\")", "=SUMAR.SI(A2:A10,\"Norte\",B2:B10)"]]
      ],
      g: [["Condición", "Comparación que es verdadera o falsa."], ["Criterio", "Regla que decide qué celdas se cuentan o suman."], ["SI.ERROR", "Muestra un valor alternativo si la fórmula falla."]],
      e: ["Estado de cobro", "=SI(C2>=B2,\"Pagado\",\"Pendiente\") compara lo pagado (C2) con lo facturado (B2)."],
      v: ["grid", [["Alumno", "Nota", "Estado"], ["Ana", "85", ""], ["Luis", "62", ""], ["Marta", "91", ""]]],
      w: [["La nota mínima es 70.", ["B2"]], ["Ana tiene 85: cumple la condición.", ["C2"], "=SI(B2>=70,\"Aprobado\",\"Reprobado\")", { C2: "Aprobado" }], ["Luis tiene 62: no la cumple.", ["C3"], "=SI(B3>=70,\"Aprobado\",\"Reprobado\")", { C3: "Reprobado" }]],
      p: [["Escribe la fórmula que muestre \"Sí\" si A1 es mayor que 10 y \"No\" en otro caso.", ["=SI(A1>10,\"Sí\",\"No\")", "=SI(A1>10,\"Si\",\"No\")"], "=SI(condición,\"Sí\",\"No\")"], ["Cuenta cuántas celdas de B2:B20 dicen Pagado.", ["=CONTAR.SI(B2:B20,\"Pagado\")"], "Usa CONTAR.SI."]],
      q: [["¿Cuántos resultados posibles define SI?", "Dos", "Uno", "Cuatro"], ["¿Cuándo es verdadera Y()?", "Cuando todas las condiciones se cumplen", "Cuando una se cumple", "Siempre"], ["¿Qué función suma según un criterio?", "SUMAR.SI", "CONTAR.SI", "SUMA"]]
    },
    {
      n: 2, t: "Búsquedas",
      i: "Buscar un dato en una lista evita copiarlo a mano y reduce errores.",
      s: [
        ["BUSCARV", "Busca un dato en la primera columna de una lista y trae lo que está en la misma fila. Necesita: qué buscas, dónde está la lista, qué número de columna quieres y FALSO para que sea exacto.", ["Arma una lista con Código, Producto y Precio.", "Escribe un código en E2.", "En F2 escribe =BUSCARV(E2,A2:C10,3,FALSO)."]],
        ["INDICE y COINCIDIR", "Hacen lo mismo en dos pasos: COINCIDIR dice en qué posición está el dato e INDICE trae el valor de esa posición. Funciona aunque el resultado esté a la izquierda.", ["=COINCIDIR(E2,A2:A10,0) da la posición.", "=INDICE(C2:C10,COINCIDIR(E2,A2:A10,0)) da el precio."]],
        ["Cuando no se encuentra", "Si el dato no existe aparece #N/A. Puedes mostrar un mensaje claro en su lugar. En Microsoft 365 y Excel 2021, BUSCARX ya permite indicarlo dentro de la función.", ["=SI.ERROR(BUSCARV(E2,A2:C10,3,FALSO),\"No existe\")", "=BUSCARX(E2,A2:A10,C2:C10,\"No existe\")"]]
      ],
      g: [["Clave", "Valor que se busca."], ["Coincidencia exacta", "Solo acepta un valor idéntico."], ["#N/A", "Error: no se encontró la clave."]],
      e: ["Precio por código", "Con el código en E2, =BUSCARV(E2,A2:C4,3,FALSO) trae el precio sin revisar la lista."],
      v: ["grid", [["Código", "Producto", "Precio", "", "Buscar"], ["P01", "Mouse", "200", "", "P02"], ["P02", "Teclado", "400", "", ""], ["P03", "Monitor", "3500", "", ""]]],
      w: [["El código buscado está en E2.", ["E2"]], ["Excel lo busca en la primera columna.", ["A2", "A3", "A4"]], ["Lo halla en la fila 3 y devuelve la columna 3: 400.", ["C3", "E3"], "=BUSCARV(E2,A2:C4,3,FALSO)", { E3: "400" }]],
      p: [["Busca A1 en D2:E9 y devuelve la 2.ª columna, coincidencia exacta.", ["=BUSCARV(A1,D2:E9,2,FALSO)", "=BUSCARV(A1,D2:E9,2,0)"], "El último argumento es FALSO."], ["¿Qué número indica coincidencia exacta en COINCIDIR?", ["0"], "Es un solo dígito."]],
      q: [["¿Dónde busca BUSCARV la clave?", "En la primera columna del rango", "En la última columna", "En la fila de encabezados"], ["¿Qué ventaja tiene INDICE con COINCIDIR?", "Puede devolver datos a la izquierda", "No necesita rangos", "Crea gráficos"], ["¿Qué significa #N/A?", "No se encontró el valor", "Columna muy angosta", "División entre cero"]]
    },
    {
      n: 2, t: "Análisis: tablas dinámicas y gráficos",
      i: "Con pocos clics puedes resumir miles de filas y mostrarlas de forma clara.",
      s: [
        ["Preparar los datos", "Para analizar, la lista debe estar ordenada: un encabezado por columna, un registro por fila y sin filas vacías ni totales en medio.", ["Revisa que cada columna tenga título.", "Convierte la lista en tabla."]],
        ["Tabla dinámica", "Resume muchas filas sin escribir fórmulas. Tú decides qué agrupar y qué sumar arrastrando los nombres de las columnas.", ["Haz clic en los datos y usa Insertar > Tabla dinámica.", "Arrastra Zona a Filas.", "Arrastra Venta a Valores.", "Si cambian los datos, clic derecho > Actualizar."]],
        ["Sumas con varios criterios y gráficos", "SUMAR.SI.CONJUNTO suma cuando se cumplen varias condiciones. Para mostrar resultados: columnas comparan, líneas muestran cambios en el tiempo y circular reparte un total en pocas partes.", ["=SUMAR.SI.CONJUNTO(C2:C100,A2:A100,\"Norte\",B2:B100,\"Enero\")", "Selecciona el resumen y usa Insertar > Gráfico."]]
      ],
      g: [["Campo", "Columna usada en la tabla dinámica."], ["Actualizar", "Vuelve a leer los datos de origen."], ["Segmentación", "Botones para filtrar una tabla dinámica."]],
      e: ["Ventas por zona", "Zona en Filas y Venta en Valores muestra el total de cada zona sin escribir fórmulas."],
      v: ["grid", [["Zona", "Venta", "", "Zona", "Total"], ["Norte", "500", "", "Norte", ""], ["Sur", "300", "", "Sur", ""], ["Norte", "200", "", "", ""]]],
      w: [["Datos de origen con encabezados.", ["A1", "B1"]], ["La zona se agrupa en Filas.", ["D2", "D3"]], ["Los valores se suman: Norte 700 y Sur 300.", ["E2", "E3"], "Suma de Venta", { E2: "700", E3: "300" }]],
      p: [["¿En qué área colocas el campo que quieres sumar?", ["Valores"], "Empieza con V."], ["¿Qué gráfico usarías para ver la evolución mensual? Una palabra.", ["líneas", "lineas", "línea", "linea"], "Une los puntos."]],
      q: [["¿Para qué sirve una tabla dinámica?", "Resumir datos", "Escribir cartas", "Proteger el libro"], ["Si cambian los datos de origen debes…", "actualizar la tabla dinámica", "borrarla", "cerrar Excel"], ["¿SUMAR.SI.CONJUNTO admite varios criterios?", "Sí", "No", "Solo con texto"]]
    },
    {
      n: 3, t: "Listas automáticas y Power Query",
      i: "Crearás listas que se actualizan solas, controlarás lo que se escribe y limpiarás datos sin repetir el trabajo.",
      s: [
        ["FILTRAR, ORDENAR y UNICOS", "Con una sola fórmula devuelven una lista completa que se actualiza sola. Necesitan Microsoft 365 o Excel 2021, y espacio libre abajo.", ["=UNICOS(A2:A50) lista sin repetidos.", "=ORDENAR(A2:A50) ordena.", "=FILTRAR(A2:C50,C2:C50>1000) muestra solo lo mayor a 1000."]],
        ["Validación de datos", "Evita errores al capturar, porque limita lo que se puede escribir en una celda. Lo más común es una lista desplegable.", ["Selecciona las celdas y usa Datos > Validación de datos.", "En Permitir elige Lista.", "Escribe las opciones o selecciona el rango que las tiene."]],
        ["Power Query", "Limpia archivos y recuerda los pasos. El mes siguiente solo actualizas y repite la limpieza.", ["Usa Datos > Obtener datos y elige el archivo.", "Quita columnas sobrantes y corrige los tipos.", "Pulsa Cerrar y cargar."]]
      ],
      g: [["Desbordamiento", "Resultado que ocupa varias celdas."], ["Consulta", "Pasos guardados de Power Query."], ["#¡DESBORDAMIENTO!", "No hay espacio libre para el resultado."]],
      e: ["Clientes sin repetir", "=ORDENAR(UNICOS(A2:A200)) crea una lista alfabética que se actualiza sola."],
      v: ["grid", [["Ciudad", "", "Únicas"], ["Tela", "", ""], ["La Ceiba", "", ""], ["Tela", "", ""]]],
      w: [["La lista original tiene repetidos.", ["A2", "A4"]], ["Escribe la fórmula en una sola celda.", ["C2"], "=UNICOS(A2:A4)"], ["El resultado se desborda hacia abajo.", ["C2", "C3"], "=UNICOS(A2:A4)", { C2: "Tela", C3: "La Ceiba" }]],
      p: [["Escribe la fórmula que lista sin repetidos B2:B30.", ["=UNICOS(B2:B30)"], "Función UNICOS."], ["Ordena el rango A2:A9 con una fórmula.", ["=ORDENAR(A2:A9)"], "Función ORDENAR."]],
      q: [["¿Qué hace FILTRAR?", "Devuelve las filas que cumplen una condición", "Oculta la hoja", "Imprime el rango"], ["¿Qué guarda Power Query?", "Los pasos de transformación", "Solo capturas", "Las contraseñas"], ["¿Para qué sirve la validación de datos?", "Limitar lo que se puede escribir", "Crear macros", "Imprimir la hoja"]]
    },
    {
      n: 3, t: "Macros y protección",
      i: "Automatiza tareas repetitivas y protege las celdas que no deben cambiarse.",
      s: [
        ["Grabar una macro", "Una macro guarda una serie de pasos para repetirlos con un clic. Empieza con tareas cortas, como dar formato a un encabezado.", ["Activa la ficha Programador en Archivo > Opciones > Personalizar cinta.", "Pulsa Grabar macro, haz los pasos y detén.", "Guarda el libro como .xlsm."]],
        ["Ver el código", "Lo grabado queda escrito en lenguaje VBA. Puedes leerlo para entender qué hace.", ["Pulsa Alt+F11.", "Busca el módulo y la línea como Range(\"A1:D1\").Font.Bold = True."]],
        ["Proteger y cuidarse", "Protege la hoja para que no borren las fórmulas. No habilites macros de archivos que no conoces, porque pueden dañar el equipo.", ["Desbloquea las celdas donde sí se escribe (Formato de celdas > Proteger).", "Usa Revisar > Proteger hoja."]]
      ],
      g: [["Macro", "Serie de acciones grabadas o programadas."], ["VBA", "Lenguaje de programación de Office."], [".xlsm", "Libro habilitado para macros."]],
      e: ["Encabezado de reporte", "Una macro puede dar el mismo formato al encabezado de cada reporte mensual con un clic."],
      v: ["grid", [["Fecha", "Cliente", "Total"], ["01/12", "Comercial A", "900"], ["02/12", "Comercial B", "750"]]],
      w: [["Selecciona los encabezados.", ["A1", "B1", "C1"]], ["La macro aplica el formato.", ["A1", "B1", "C1"], "Range(\"A1:C1\").Font.Bold = True"], ["Guarda como .xlsm para conservarla.", ["A1"]]],
      p: [["¿Qué extensión guarda un libro con macros?", [".xlsm", "xlsm"], "Termina en m."], ["¿Qué atajo abre el editor de VBA?", ["Alt+F11"], "Alt y una tecla de función."]],
      q: [["¿Qué es una macro?", "Acciones automatizadas", "Un tipo de gráfico", "Una hoja oculta"], ["¿Qué formato conserva las macros?", ".xlsm", ".xlsx", ".csv"], ["Ante macros de origen desconocido debes…", "no habilitarlas", "habilitarlas siempre", "enviarlas a otros"]]
    }
  ],
  final: [
    ["¿Qué rango incluye las celdas de A1 a C3?", "A1:C3", "A1-C3", "A1,C3"], ["¿Cuál suma de B2 a B8?", "=SUMA(B2:B8)", "SUMA(B2:B8)", "=SUMA(B2,B8)"], ["¿Cuánto da =(2+3)*4?", "20", "14", "9"],
    ["¿Qué referencia no cambia al copiar?", "$A$1", "A1", "A$"], ["=SI(10>5,\"A\",\"B\") devuelve…", "A", "B", "10"], ["¿Qué función cuenta según un criterio?", "CONTAR.SI", "SUMAR.SI", "PROMEDIO"],
    ["En BUSCARV, FALSO significa…", "coincidencia exacta", "buscar al revés", "ignorar errores"], ["¿Qué resume datos arrastrando campos?", "Tabla dinámica", "Formato condicional", "Comentario"], ["¿Qué gráfico compara mejor varias categorías?", "Columnas", "Ninguno", "Imagen"],
    ["¿Qué función lista valores sin repetir?", "UNICOS", "ORDENAR", "INDICE"], ["¿Qué herramienta guarda pasos de limpieza?", "Power Query", "Pegado especial", "Zoom"], ["¿Qué extensión admite macros?", ".xlsm", ".xlsx", ".txt"]
  ]
});
