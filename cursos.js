(function () {
  "use strict";

  const NIVELES = ["Básico", "Medio", "Intermedio", "Avanzado"];
  const MINIMO = 70;
  const CLAVE = "lensystem-cursos-v1";
  const CURSOS = window.CURSOS;
  const app = document.getElementById("app");
  let timer = null;

  let estado = {};
  try { estado = JSON.parse(localStorage.getItem(CLAVE)) || {}; } catch { estado = {}; }
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(estado)); } catch { /* sin almacenamiento */ } };
  const avance = (id) => (estado[id] = estado[id] || { ok: [] });

  function el(tag, attrs, ...hijos) {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v === true ? "" : v);
    });
    n.append(...hijos.flat(Infinity).filter((h) => h != null && h !== false));
    return n;
  }
  const btn = (texto, onclick, clase) => el("button", { type: "button", class: clase || "btn", onclick }, texto);
  const enlace = (texto, href, clase) => el("a", { href, class: clase || "btn" }, texto);
  const mezclar = (a) => {
    const b = a.slice();
    for (let i = b.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b[i], b[j]] = [b[j], b[i]];
    }
    return b;
  };
  const normal = (t) => t.trim().toUpperCase().replace(/\s+/g, "").replace(/;/g, ",").replace(/[“”]/g, "\"");

  /* ---------- Imagen de cada capítulo ---------- */
  function figura(v) {
    const [tipo, datos] = v;
    const partes = new Map();
    let caja;
    if (tipo === "grid") {
      const cols = Math.max(...datos.map((f) => f.length));
      const letra = (i) => String.fromCharCode(65 + i);
      const cabeza = el("tr", {}, el("th"), [...Array(cols).keys()].map((i) => el("th", {}, letra(i))));
      const filas = datos.map((f, r) => el("tr", {}, el("th", {}, String(r + 1)), [...Array(cols).keys()].map((c) => {
        const td = el("td", {}, f[c] || "");
        partes.set(letra(c) + (r + 1), td);
        return td;
      })));
      caja = el("div", { class: "scroll" }, el("table", { class: "hoja" }, cabeza, filas));
    } else if (tipo === "doc") {
      caja = el("div", { class: "papel" }, datos.map((t, i) => {
        const p = el("p", {}, t);
        partes.set(i, p);
        return p;
      }));
    } else {
      caja = el("div", { class: "diapos" }, datos.map((d, i) => {
        const s = el("div", { class: "diapo" }, el("strong", {}, d[0]), d.slice(1).map((t) => el("span", {}, t)));
        partes.set(i, s);
        return s;
      }));
    }
    const nombres = { grid: "Hoja de cálculo de ejemplo", doc: "Documento de ejemplo", slides: "Diapositivas de ejemplo" };
    caja.setAttribute("aria-label", nombres[tipo]);
    return { caja, partes };
  }

  /* ---------- Recorrido animado ---------- */
  function recorrido(c) {
    const { caja, partes } = figura(c.v);
    const originales = new Map([...partes].map(([k, n]) => [k, n.textContent]));
    const texto = el("p", { class: "paso", "aria-live": "polite" }, "Pulsa Reproducir para ver el paso a paso.");
    const barra = el("code", { class: "formula" }, "");
    let i = -1;
    const ir = (k) => {
      i = k;
      if (c.v[0] === "grid") partes.forEach((n, ref) => { n.textContent = originales.get(ref); });
      c.w.slice(0, k + 1).forEach((p) => Object.entries(p[3] || {}).forEach(([ref, val]) => { partes.get(ref).textContent = val; }));
      partes.forEach((n) => n.classList.remove("activo"));
      const [t, marcas, formula] = c.w[k];
      marcas.forEach((m) => partes.get(m) && partes.get(m).classList.add("activo"));
      texto.textContent = `Paso ${k + 1} de ${c.w.length}: ${t}`;
      barra.textContent = formula || "";
    };
    const siguiente = () => ir((i + 1) % c.w.length);
    const play = btn("Reproducir", () => {
      if (timer) { detener(); play.textContent = "Reproducir"; return; }
      play.textContent = "Pausar";
      siguiente();
      timer = setInterval(() => {
        if (i >= c.w.length - 1) { detener(); play.textContent = "Repetir"; return; }
        siguiente();
      }, 2600);
    });
    return el("div", { class: "recorrido" }, barra, caja, texto, el("div", { class: "fila" }, play, btn("Siguiente paso", () => { detener(); play.textContent = "Reproducir"; siguiente(); }, "btn sec")));
  }
  const detener = () => { clearInterval(timer); timer = null; };

  /* ---------- Preguntas ---------- */
  function examen(preguntas, alCalificar) {
    const lista = mezclar(preguntas).map((q) => ({ texto: q[0], correcta: q[1], opciones: mezclar(q.slice(1)) }));
    const salida = el("p", { class: "resultado", role: "status" });
    const bloques = lista.map((q, i) => el("fieldset", {}, el("legend", {}, `${i + 1}. ${q.texto}`),
      q.opciones.map((o) => el("label", {}, el("input", { type: "radio", name: `p${i}`, value: o }), " " + o)),
      el("p", { class: "nota" })));
    const enviar = btn("Calificar", () => {
      const resp = bloques.map((b) => b.querySelector("input:checked"));
      if (resp.some((r) => !r)) { salida.textContent = "Responde todas las preguntas."; return; }
      let buenas = 0;
      lista.forEach((q, i) => {
        const bien = resp[i].value === q.correcta;
        if (bien) buenas++;
        bloques[i].className = bien ? "bien" : "mal";
        bloques[i].querySelector(".nota").textContent = bien ? "Correcto." : `Incorrecto. La respuesta es: ${q.correcta}`;
        bloques[i].querySelectorAll("input").forEach((x) => { x.disabled = true; });
      });
      enviar.hidden = true;
      alCalificar(Math.round((buenas / lista.length) * 100), salida);
    });
    return el("div", {}, bloques, enviar, salida);
  }

  function practica(p) {
    const [pregunta, validas, pista] = p;
    const campo = el("input", { type: "text", "aria-label": pregunta, autocomplete: "off", spellcheck: "false" });
    const res = el("span", { role: "status" });
    const revisar = () => {
      const bien = validas.some((v) => normal(v) === normal(campo.value));
      res.textContent = bien ? "Correcto." : `Todavía no. Pista: ${pista}`;
      res.className = bien ? "bien" : "mal";
    };
    campo.addEventListener("keydown", (e) => { if (e.key === "Enter") revisar(); });
    return el("div", { class: "practica" }, el("p", {}, pregunta), el("div", { class: "fila" }, campo, btn("Revisar", revisar)), res);
  }

  /* ---------- Vistas ---------- */
  const abierto = (curso, i) => i === 0 || avance(curso.id).ok.includes(i - 1);

  function pestanas(partes, inicial, conPasos) {
    let actual = inicial || 0;
    const botones = partes.map(([nombre], k) => el("button", { type: "button", class: "pestana", onclick: () => ver(k) }, nombre));
    const paneles = partes.map(([, contenido]) => el("div", { class: "panel" }, contenido));
    const antes = btn("← Anterior", () => ver(actual - 1, true), "btn sec");
    const sigue = btn("Siguiente →", () => ver(actual + 1, true));
    const caja = el("div", { class: "pestanas" }, el("div", { class: "barra" }, botones), paneles,
      conPasos ? el("div", { class: "fila pasos" }, antes, sigue) : null);
    function ver(k, subir) {
      actual = k;
      detener();
      caja.querySelectorAll(".recorrido button:first-child").forEach((b) => { if (b.textContent === "Pausar") b.textContent = "Reproducir"; });
      paneles.forEach((p, i) => { p.hidden = i !== k; });
      botones.forEach((b, i) => b.setAttribute("aria-pressed", String(i === k)));
      antes.disabled = k === 0;
      sigue.disabled = k === partes.length - 1;
      if (subir) caja.scrollIntoView({ behavior: "smooth" });
    }
    ver(actual);
    return caja;
  }

  const corto = (c) => c.nombre.replace("Microsoft ", "");
  function reiniciar(c) {
    if (!window.confirm(`¿Reiniciar ${corto(c)}? Se borran los capítulos aprobados, la nota y el certificado.`)) return;
    delete estado[c.id];
    guardar();
    pintar();
  }
  const siguienteCap = (c) => {
    const i = c.capitulos.findIndex((_, k) => !avance(c.id).ok.includes(k));
    return i < 0 ? `#${c.id}/final` : `#${c.id}/${i}`;
  };
  const bajar = (id) => () => document.getElementById(id).scrollIntoView({ behavior: "smooth" });

  function portada(curso, segundo) {
    const hechos = avance(curso.id).ok.length;
    return el("div", { class: `portada ${curso.id}` },
      el("div", { class: "letra", "aria-hidden": "true" }, corto(curso)[0]),
      el("p", { class: "serie" }, "CURSO"),
      el("h1", {}, corto(curso)),
      el("p", { class: "sinopsis" }, curso.resumen),
      el("div", { class: "fila" }, enlace("▶ Reproducir", siguienteCap(curso), "btn"), segundo),
      el("p", { class: "ficha" }, "Niveles: Básico a Avanzado"),
      el("p", { class: "ficha" }, `Progreso: ${hechos} de ${curso.capitulos.length} capítulos`));
  }

  const afiche = (c) => el("a", { class: `afiche ${c.id}`, href: `#${c.id}` },
    el("span", { class: "inicial", "aria-hidden": "true" }, corto(c)[0]),
    el("span", { class: "titulo" }, corto(c)),
    el("progress", { max: c.capitulos.length, value: avance(c.id).ok.length, "aria-label": "Avance" }));

  function inicio() {
    return [
      el("h1", {}, "Elige tu curso"),
      el("div", { class: "lista" }, CURSOS.map((c) => el("div", { class: "fila-curso" },
        el("span", { class: "inicial", "aria-hidden": "true" }, corto(c)[0]),
        el("span", { class: "datos" },
          el("span", { class: "titulo" }, corto(c)),
          el("span", {}, c.resumen),
          el("small", {}, `${avance(c.id).ok.length} de ${c.capitulos.length} capítulos aprobados`),
          el("progress", { max: c.capitulos.length, value: avance(c.id).ok.length, "aria-label": "Avance" })),
        el("span", { class: "acciones" },
          el("a", { class: "entrar", href: `#${c.id}` }, "▶ Entrar"),
          btn("↺ Reiniciar", () => reiniciar(c), "btn sec")))))
    ];
  }

  function indice(curso) {
    const a = avance(curso.id);
    const listo = a.ok.length === curso.capitulos.length;
    return [
      portada(curso, btn("≡ Capítulos", bajar("capitulos"), "btn sec")),
      el("div", { id: "capitulos" }),
      pestanas(NIVELES.map((nombre, n) => [nombre, el("div", { class: "carrusel" },
        curso.capitulos.map((c, i) => {
          if (c.n !== n) return null;
          const libre = abierto(curso, i);
          return el(libre ? "a" : "div", { class: `episodio ${curso.id}${libre ? "" : " cerrado"}`, href: libre ? `#${curso.id}/${i}` : null },
            el("span", { class: "numero" }, String(i + 1)),
            el("span", { class: "nombre" }, c.t),
            el("small", {}, a.ok.includes(i) ? "✓ Aprobado" : libre ? "▶ Ver" : "Bloqueado"));
        }))]), Math.max(0, curso.capitulos.findIndex((c, i) => !a.ok.includes(i)) >= 0 ? curso.capitulos[curso.capitulos.findIndex((c, i) => !a.ok.includes(i))].n : 0)),
      el("section", {}, el("h2", {}, "Examen final"),
        el("p", {}, `${curso.final.length} preguntas. Se aprueba con ${MINIMO}%.`),
        listo ? enlace("▶ Hacer el examen final", `#${curso.id}/final`) : el("p", { class: "cerrado" }, "Se abre al aprobar todos los capítulos."),
        a.nota != null ? enlace(`Ver certificado (nota ${a.nota}%)`, `#${curso.id}/certificado`, "btn sec") : null),
      el("div", { class: "fila" }, btn("↺ Reiniciar curso", () => reiniciar(curso), "btn sec"))
    ];
  }

  function capitulo(curso, i) {
    const c = curso.capitulos[i];
    if (!c || !abierto(curso, i)) return indice(curso);
    const seccion = (titulo, ...x) => el("section", {}, el("h2", {}, titulo), x);
    const despues = el("div", { class: "fila" });
    return [
      enlace(`← ${curso.nombre}`, `#${curso.id}`, "link"),
      el("p", { class: "etiqueta" }, `Nivel ${NIVELES[c.n]} · Capítulo ${i + 1}`), el("h1", {}, c.t),
      pestanas([
        ["Inicio", [seccion("Introducción", el("p", {}, c.i)), seccion("Ejemplo", el("h3", {}, c.e[0]), el("p", {}, c.e[1]))]],
        ["Temas", seccion("Toca cada tema para abrirlo", c.s.map((s, k) => el("details", { open: k === 0 },
          el("summary", {}, s[0]), el("p", {}, s[1]),
          el("p", { class: "como" }, "Cómo hacerlo"), el("ol", {}, s[2].map((x) => el("li", {}, x))))))],
        ["Recorrido", seccion("Ejercicio muestra", recorrido(c))],
        ["Práctica", seccion("Ejercicios prácticos", c.p.map(practica))],
        ["Glosario", seccion("Glosario", el("dl", {}, c.g.map((g) => [el("dt", {}, g[0]), el("dd", {}, g[1])])))],
        ["Examen", seccion("Examen del capítulo", el("p", {}, "Necesitas 2 de 3 para avanzar."), examen(c.q, (nota, salida) => {
        const paso = nota >= 66;
        salida.textContent = paso ? `Aprobado con ${nota}%.` : `Obtuviste ${nota}%. Repasa e inténtalo otra vez.`;
        const a = avance(curso.id);
        if (paso && !a.ok.includes(i)) { a.ok.push(i); guardar(); }
        const sig = i + 1 < curso.capitulos.length ? `#${curso.id}/${i + 1}` : `#${curso.id}/final`;
        despues.replaceChildren(paso ? enlace("Continuar", sig) : btn("Reintentar", pintar));
      }), despues)]
      ], 0, true)
    ];
  }

  function final(curso) {
    const a = avance(curso.id);
    if (a.ok.length < curso.capitulos.length) return indice(curso);
    const despues = el("div", { class: "fila" });
    return [
      enlace(`← ${curso.nombre}`, `#${curso.id}`, "link"), el("h1", {}, `Examen final de ${curso.nombre}`),
      el("p", {}, `La nota aparece al calificar. Se aprueba con ${MINIMO}%.`),
      examen(curso.final, (nota, salida) => {
        salida.textContent = `Tu nota es ${nota}%. ${nota >= MINIMO ? "Aprobado." : "No aprobado; recibes constancia de participación y puedes repetirlo."}`;
        if (a.nota == null || nota > a.nota) {
          a.nota = nota;
          a.fecha = new Date().toISOString();
          a.folio = "LS-" + Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => b.toString(16).padStart(2, "0")).join("").toUpperCase();
          guardar();
        }
        despues.replaceChildren(enlace("Ver certificado", `#${curso.id}/certificado`), btn("Repetir examen", pintar, "btn sec"));
      }), despues
    ];
  }

  function dibujar(lienzo, curso, a, nombre, logo) {
    const g = lienzo.getContext("2d");
    const W = lienzo.width, H = lienzo.height;
    const aprobado = a.nota >= MINIMO;
    const texto = (t, y, tam, color, peso, fuente) => {
      let px = tam;
      do { g.font = `${peso || 400} ${px}px ${fuente || "Georgia, serif"}`; px -= 2; } while (g.measureText(t).width > W - 220 && px > 14);
      g.fillStyle = color || "#0B1F33";
      g.textAlign = "center";
      g.fillText(t, W / 2, y);
    };
    g.fillStyle = "#fff"; g.fillRect(0, 0, W, H);
    g.strokeStyle = "#0B1F33"; g.lineWidth = 14; g.strokeRect(30, 30, W - 60, H - 60);
    g.strokeStyle = "#B8743A"; g.lineWidth = 3; g.strokeRect(52, 52, W - 104, H - 104);
    if (logo.complete && logo.naturalWidth) g.drawImage(logo, W / 2 - 55, 80, 110, 118);
    texto("ACADEMIA LENSYSTEM", 240, 30, "#0B1F33", 700);
    texto("Soluciones tecnológicas al instante", 272, 20, "#555");
    texto(aprobado ? "CERTIFICADO DE APROBACIÓN" : "CONSTANCIA DE PARTICIPACIÓN", 350, 48, "#B8743A", 700);
    texto("Se otorga a", 405, 24, "#555");
    texto(nombre, 485, 62, "#0B1F33", 700);
    texto(aprobado ? "por completar y aprobar el curso" : "por participar y completar los capítulos del curso", 545, 24, "#555");
    texto(`${curso.nombre}: niveles Básico a Avanzado`, 598, 36, "#0B1F33", 700);
    texto(`Calificación del examen final: ${a.nota}%`, 648, 24);
    const fecha = new Date(a.fecha).toLocaleDateString("es-HN", { day: "numeric", month: "long", year: "numeric" });
    g.strokeStyle = "#0B1F33"; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(W / 2 - 170, 730); g.lineTo(W / 2 + 170, 730); g.stroke();
    texto("Firma de la dirección", 758, 20, "#555");
    texto(`${fecha} · Folio ${a.folio}`, 798, 18, "#555");
  }

  function certificado(curso) {
    const a = avance(curso.id);
    if (a.nota == null) return indice(curso);
    const lienzo = el("canvas", { width: "1200", height: "875", role: "img", "aria-label": "Vista previa del certificado" });
    const campo = el("input", { type: "text", maxlength: "60", placeholder: "Nombre completo", "aria-label": "Nombre completo", value: estado.nombre || "" });
    const logo = new Image();
    const pintarLienzo = () => dibujar(lienzo, curso, a, campo.value.trim() || "Tu nombre completo", logo);
    logo.onload = pintarLienzo;
    logo.src = "logo-lensystem.jpg";
    campo.addEventListener("input", () => { estado.nombre = campo.value; guardar(); pintarLienzo(); });
    pintarLienzo();
    const aviso = el("p", { role: "status" });
    const conNombre = (accion) => () => {
      if (campo.value.trim().length < 3) { aviso.textContent = "Escribe tu nombre completo."; campo.focus(); return; }
      aviso.textContent = "";
      accion();
    };
    return [
      enlace(`← ${curso.nombre}`, `#${curso.id}`, "link"), el("h1", {}, "Tu certificado"),
      el("div", { class: "fila" }, campo,
        btn("Descargar imagen", conNombre(() => {
          el("a", { href: lienzo.toDataURL("image/png"), download: `Certificado LenSystem ${curso.nombre}.png` }).click();
        })),
        btn("Imprimir o guardar PDF", conNombre(() => window.print()), "btn sec")),
      aviso, lienzo,
      el("p", { class: "etiqueta" }, "Certificado de la academia. No es una certificación oficial de Microsoft.")
    ];
  }

  function pintar() {
    detener();
    const [id, sub] = location.hash.slice(1).split("/");
    const curso = CURSOS.find((c) => c.id === id);
    let vista;
    if (!curso) vista = inicio();
    else if (sub === undefined) vista = indice(curso);
    else if (sub === "final") vista = final(curso);
    else if (sub === "certificado") vista = certificado(curso);
    else vista = capitulo(curso, Number(sub));
    app.replaceChildren(...vista.flat(Infinity).filter(Boolean));
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", pintar);
  pintar();
})();
