(function(){
  'use strict';

  const UNIVERSES = {
    omega: {
      label: 'El Criterio Omega', sigil: 'Ω', color: '#e64040',
      pitch: 'Control, vigilancia, sacrificio y decisiones imposibles.',
      keywords: ['control','vigilancia','sacrificio','ciudad']
    },
    puerta404: {
      label: 'Puerta 404', sigil: '404', color: '#00d6ff',
      pitch: 'Glitches, bucles, archivos imposibles y realidad corrupta.',
      keywords: ['glitch','archivo','bucle','señal']
    },
    mono: {
      label: 'Los hijos del Mono', sigil: 'VHS', color: '#ff8a3d',
      pitch: 'Cinta magnética, instinto, mutación y paranoia ochentera.',
      keywords: ['vhs','mutación','sangre','instinto']
    },
    evangelio: {
      label: 'El Evangelio del Nombre Devorado', sigil: '✝', color: '#d6b35f',
      pitch: 'Fe oscura, nombres prohibidos, culpa y posesión.',
      keywords: ['fe','nombre','culpa','ritual']
    }
  };

  const BASE = {
    omega: [
      ['Fiscal Robles','personaje','Ω',['control','ley','testigo'],120,1,0,0,'rara','Dobla el eco si hay otra carta de control.','Robles no buscaba justicia; buscaba el punto exacto donde la verdad se rompe.'],
      ['Oficina con Mar','lugar','Ω',['ciudad','vigilancia','cristal'],95,2,0,0,'común','Gana +35 impacto si se juega con un personaje.','El mar parecía una pantalla apagada.'],
      ['Cruce 3:12 AM','lugar','Ω',['ciudad','noche','sacrificio'],110,1,1,0,'común','+60 impacto si tu cordura es 5 o menos.','A las 3:12, Barcelona aprendía a contener la respiración.'],
      ['Libreta Negra','símbolo','Ω',['archivo','prueba','secreto'],75,3,0,0,'poco común','Aumenta el multiplicador de combos Omega.','La tinta no registraba hechos; los condenaba.'],
      ['Protocolo Omega','evento','Ω',['control','orden','sacrificio'],150,1,1,-1,'rara','Si resuelve capítulo, gana 2 fragmentos extra.','Toda orden perfecta exige una víctima imperfecta.'],
      ['Ambulancia Lejana','evento','Ω',['ciudad','noche','ruido'],70,1,0,1,'común','Recupera 1 cordura si falla la escena.','La sirena llegó tarde, como todas las respuestas.'],
      ['Búnker Sant Adrià','lugar','Ω',['archivo','subsuelo','máquina'],135,0,1,0,'rara','+100 impacto con Archivo o Máquina.','Bajo la ciudad había otra ciudad que no figuraba en los mapas.'],
      ['Presentación Pública','evento','Ω',['control','multitud','prueba'],125,1,0,0,'poco común','+25 por cada carta de personaje jugada.','La verdad, puesta ante las cámaras, parecía una mentira muy cara.'],
      ['Traición Calculada','evento','Ω',['sacrificio','sangre','secreto'],140,0,2,-1,'rara','Gran impacto; alto riesgo de corrupción.','La traición no dolió. Dolió que estuviera bien diseñada.'],
      ['Dron sobre Barcelona','símbolo','Ω',['vigilancia','máquina','ciudad'],85,2,0,0,'común','Activa combos de vigilancia.','El cielo ya no era cielo: era una cámara.'],
      ['Sala de Cristal','lugar','Ω',['vigilancia','cristal','control'],100,2,0,0,'poco común','+40 si no hay cartas malditas.','Todo era transparente salvo la intención.'],
      ['Copia de Seguridad','símbolo','Ω',['archivo','prueba','máquina'],60,3,0,0,'común','Protege una carta aleatoria del mazo al fallar.','Nada se borra; solo cambia de dueño.'],
      ['Firma Roja','símbolo','Ω',['nombre','control','sangre'],105,1,1,0,'poco común','Cuenta como Nombre para combos.','Firmar era aceptar que el papel respiraba.'],
      ['Comité Invisible','personaje','Ω',['control','multitud','secreto'],130,1,1,0,'rara','+80 si es la única carta de personaje jugada.','Nadie mandaba. Precisamente por eso obedecían todos.'],
      ['Servidor Sellado','lugar','Ω',['máquina','archivo','señal'],90,2,0,0,'común','+35 con cartas 404.','El servidor no guardaba datos: guardaba versiones de Dios.'],
      ['Cámara sin Lente','símbolo','Ω',['vigilancia','glitch','ojo'],80,2,1,0,'poco común','Activa vigilancia y glitch.','Miraba mejor precisamente porque no veía.'],
      ['Testigo Anulado','personaje','Ω',['testigo','culpa','secreto'],100,1,0,1,'común','Recupera cordura con Evangelio.','Recordar era su última forma de resistencia.'],
      ['Orden de Silencio','evento','Ω',['control','nombre','secreto'],115,2,1,0,'poco común','Silencia una maldición durante esta escena.','El silencio no fue ausencia; fue una tecnología.'],
      ['Sacrificio Legal','evento','Ω',['ley','sacrificio','culpa'],155,0,2,-1,'rara','+150 si la escena supera el objetivo.','La ley encontró la forma limpia de ensuciarse.'],
      ['Ω Roja','símbolo','Ω',['omega','control','sangre'],170,2,1,0,'mítica','Cuenta doble para combos Omega.','El símbolo no era una marca; era una decisión tomada antes de nacer.'],
      ['Ascensor al Piso 13','lugar','Ω',['ciudad','bucle','noche'],95,2,0,0,'poco común','+50 si el capítulo es múltiplo de 3.','El ascensor subía, pero la ciudad bajaba.'],
      ['Informe Censurado','símbolo','Ω',['archivo','secreto','prueba'],65,3,0,0,'común','Roba una carta al resolver si hay combo.','Lo más importante estaba debajo del negro.'],
      ['Operador Nocturno','personaje','Ω',['máquina','noche','vigilancia'],85,2,0,0,'común','+30 por cada símbolo jugado.','Alguien mantenía despierta la noche.'],
      ['Decisión Imposible','evento','Ω',['sacrificio','control','culpa'],180,0,3,-2,'mítica','Impacto enorme; si fallas, pierdes 2 cordura.','No eliges entre bien y mal. Eliges qué versión del mal podrá explicarse.'],
      ['Azotea del Testigo','lugar','Ω',['ciudad','ojo','testigo'],120,2,0,0,'poco común','+50 si hay Vigilancia o Secreto.','Desde allí Barcelona parecía una prueba presentada demasiado tarde.'],
      ['Contrato sin Firma','símbolo','Ω',['ley','nombre','secreto'],90,3,0,0,'común','Cuenta como Nombre y Ley.','El contrato obligaba incluso sin haber sido firmado.'],
      ['Comisaría Sumergida','lugar','Ω',['archivo','subsuelo','agua'],135,1,1,0,'rara','+70 con Archivo o Ruina.','Los expedientes flotaban con una paciencia obscena.'],
      ['Doble de Robles','personaje','Ω',['doble','ley','vigilancia'],145,1,2,-1,'rara','+80 si hay otra carta de Ley.','No era Robles. Era la versión que sí había aceptado todo.'],
      ['Ciudad bajo Escucha','evento','Ω',['vigilancia','señal','ciudad'],110,2,0,0,'poco común','+25 por cada carta de Ciudad.','Cada ventana aprendió a susurrar al mismo tiempo.'],
      ['Llave de Sant Adrià','símbolo','Ω',['puerta','subsuelo','archivo'],125,2,1,0,'rara','Activa Puerta y Archivo.','La llave no abría el búnker: abría lo que el búnker recordaba.'],
      ['Minuta Prohibida','símbolo','Ω',['archivo','ley','control'],80,4,0,0,'poco común','Mucho eco para escenas de Control.','El acta estaba fechada antes de la reunión.'],
      ['Última Rueda de Prensa','evento','Ω',['multitud','prueba','sacrificio'],165,0,2,-1,'mítica','Si hay tres universos, +120 impacto.','La verdad salió al micrófono con olor a funeral.']
    ],
    puerta404: [
      ['Puerta 404','símbolo','404',['glitch','puerta','señal'],160,2,1,0,'mítica','Cuenta doble para combos 404.','No llevaba a otra habitación, sino a otro error.'],
      ['Archivo Corrupto','símbolo','404',['archivo','glitch','secreto'],90,3,0,0,'común','+40 con otra carta de archivo.','El documento se defendía de ser leído.'],
      ['Ciudad sin Texturas','lugar','404',['ciudad','glitch','vacío'],105,1,0,0,'común','+25 por cada glitch jugado.','Las fachadas cargaban tarde, como recuerdos enfermos.'],
      ['Usuario Fantasma','personaje','404',['señal','ojo','bucle'],95,2,1,0,'poco común','Copia el símbolo de otra carta seleccionada.','Alguien había iniciado sesión desde dentro de la pared.'],
      ['Error de Continuidad','evento','404',['bucle','glitch','tiempo'],125,1,1,0,'rara','Repite el eco de la carta anterior.','La escena ocurrió dos veces y solo una dejó sangre.'],
      ['Ventana Prohibida','lugar','404',['puerta','ojo','secreto'],80,3,0,0,'común','+60 si hay una carta de Ángel.','Abrirla era aceptar que algo te había abierto antes.'],
      ['Reflejo 404','símbolo','404',['ojo','glitch','doble'],100,2,1,0,'poco común','+50 por cada tipo duplicado.','El espejo devolvió una versión con menos misericordia.'],
      ['Terminal de Medianoche','lugar','404',['máquina','noche','señal'],110,2,0,0,'poco común','+35 con Máquina o Señal.','El cursor parpadeaba como un corazón pequeño.'],
      ['Contraseña de Nadie','símbolo','404',['nombre','secreto','máquina'],75,3,0,0,'común','Cuenta como Nombre y Archivo.','La clave era correcta porque nadie debía saberla.'],
      ['Bucle de Ascensor','evento','404',['bucle','ciudad','noche'],105,2,1,0,'poco común','Si se juega con Ascensor, x1.5.','Subía al mismo sótano.'],
      ['Mapa que Sangra','símbolo','404',['ciudad','sangre','archivo'],130,0,1,0,'rara','+90 si hay lugar y símbolo.','Las calles no estaban dibujadas: estaban heridas.'],
      ['Carpeta Vacía','símbolo','404',['archivo','vacío','secreto'],50,4,0,0,'común','Mucho eco, bajo impacto.','Dentro no había nada. Por eso pesaba tanto.'],
      ['Niño Pixelado','personaje','404',['glitch','testigo','ojo'],105,1,0,1,'poco común','Recupera cordura si hay Puerta.','Su cara todavía no había terminado de cargarse.'],
      ['Pantalla Negra','evento','404',['máquina','vacío','noche'],100,2,0,0,'común','Anula el castigo menor de jefe una vez.','La oscuridad tenía resolución perfecta.'],
      ['Código del Ángel','símbolo','404',['ángel','máquina','nombre'],145,1,1,0,'rara','Activa combos de Ángel y Nombre.','El ángel no cantaba: compilaba.'],
      ['Ruta Inexistente','lugar','404',['puerta','ciudad','vacío'],115,1,1,0,'poco común','+80 si el mazo tiene menos de 24 cartas.','El GPS insistía en una calle que solo existía de noche.'],
      ['Servidor de Sueños','lugar','404',['máquina','sueño','archivo'],120,2,1,0,'rara','+30 por cada carta Sueño descubierta.','Dormir era aceptar las condiciones de uso.'],
      ['Notificación Muerta','evento','404',['señal','nombre','vacío'],70,3,0,0,'común','Roba 1 carta si no hay combo.','El mensaje llegó desde una fecha borrada.'],
      ['Copia de Ti Mismo','personaje','404',['doble','bucle','ojo'],135,1,2,-1,'rara','Duplica impacto de personajes.','Tu doble sonrió antes que tú.'],
      ['Página 404','símbolo','404',['glitch','archivo','puerta'],155,2,1,0,'mítica','Si falla la escena, conserva la mitad del impacto.','La página no existía, pero te estaba leyendo.'],
      ['Lluvia Digital','evento','404',['señal','ciudad','glitch'],85,2,0,0,'común','+20 a todas las cartas 404 jugadas.','Cada gota traía un dato equivocado.'],
      ['Habitación Sin Render','lugar','404',['vacío','glitch','bucle'],115,1,1,0,'poco común','+100 si solo juegas cartas 404.','Los muebles eran una promesa incumplida.'],
      ['Ojo del Monitor','símbolo','404',['ojo','máquina','vigilancia'],95,2,0,0,'común','Sinergia con Omega.','El monitor no reflejaba luz; reflejaba intención.'],
      ['Reinicio de Dios','evento','404',['glitch','fe','máquina'],190,0,3,-2,'mítica','Gran impacto; añade una maldición temporal.','Alguien pulsó reiniciar y el cielo obedeció.'],
      ['Puerto 404','lugar','404',['puerta','señal','agua'],120,2,1,0,'poco común','+45 con Señal o Agua.','Los barcos llegaban sin pasajeros y con demasiados nombres.'],
      ['Copia sin Sombra','personaje','404',['doble','vacío','ojo'],115,2,1,0,'poco común','+60 si hay otra carta Doble.','Su sombra no se perdió. Decidió no venir.'],
      ['Cache del Infierno','símbolo','404',['archivo','fuego','máquina'],135,1,1,0,'rara','+70 con Fuego o Máquina.','El navegador guardó una versión local del castigo.'],
      ['Error de Ángel','evento','404',['ángel','glitch','fe'],150,1,2,-1,'rara','Activa Ángel, Fe y Glitch.','El milagro mostró un mensaje de error.'],
      ['Página Madre','símbolo','404',['archivo','bucle','nombre'],100,3,0,0,'poco común','+40 por cada carta de Archivo.','Todas las páginas volvían a ella para pedir permiso.'],
      ['Ciudad en Baja Resolución','lugar','404',['ciudad','glitch','ruina'],105,2,0,0,'común','+30 si hay Ruina o Vacío.','La ciudad perdió definición antes de perder alma.'],
      ['Operador Fantasma','personaje','404',['señal','máquina','secreto'],130,1,1,0,'rara','+80 si hay Terminal o Servidor.','Contestaba llamadas hechas desde teléfonos apagados.'],
      ['Pantallazo Celeste','evento','404',['máquina','fe','vacío'],175,0,2,-1,'mítica','Gran impacto si tu cordura es 4 o menos.','El cielo se volvió azul y mostró una línea de error.']
    ],
    mono: [
      ['Cinta VHS Maldita','símbolo','VHS',['vhs','archivo','sangre'],150,2,1,0,'mítica','Cuenta doble para combos VHS.','La cinta no se veía. Se contagiaba.'],
      ['El Mono Blanco','personaje','VHS',['mono','instinto','mutación'],165,0,2,-1,'mítica','Mucho impacto, poca cordura.','No era un animal. Era una idea con dientes.'],
      ['Videoclub Cerrado','lugar','VHS',['vhs','noche','ciudad'],85,2,0,0,'común','+30 por cada carta VHS.','Las carátulas seguían mirando desde dentro.'],
      ['Carátula Quemada','símbolo','VHS',['vhs','fuego','archivo'],80,3,0,0,'común','+60 si hay sangre.','El título se había derretido antes de ser leído.'],
      ['Patio de Colegio','lugar','VHS',['niñez','ciudad','testigo'],95,1,0,1,'común','Recupera cordura con Testigo o Niño.','Allí aprendieron que correr no siempre servía.'],
      ['Grito en Estéreo','evento','VHS',['ruido','sangre','instinto'],130,1,1,0,'poco común','+45 por cada Evento jugado.','El grito venía por los dos canales.'],
      ['Piel Magnética','símbolo','VHS',['mutación','vhs','cuerpo'],125,1,1,0,'rara','+90 con otra Mutación.','La piel recordó la forma de la cinta.'],
      ['Niño del Pasillo','personaje','VHS',['niñez','testigo','noche'],90,2,0,1,'poco común','+40 si hay lugar de noche.','No sabía qué había visto, pero sabía que también lo había visto a él.'],
      ['Bosque de Antenas','lugar','VHS',['señal','ruido','noche'],105,2,0,0,'poco común','Sinergia con Señal.','Los árboles captaban emisoras muertas.'],
      ['Rebobinar Sangre','evento','VHS',['vhs','sangre','bucle'],145,0,2,-1,'rara','Si fallas, repite una carta seleccionada.','La sangre volvió hacia la herida.'],
      ['Máscara de Simio','símbolo','VHS',['mono','instinto','secreto'],115,1,1,0,'poco común','+35 por cada Mono.','La máscara sudaba por dentro.'],
      ['Nieve Analógica','evento','VHS',['ruido','vhs','vacío'],75,3,0,0,'común','Baja la corrupción de la escena en 1.','La nieve en la pantalla tapaba algo peor.'],
      ['Casa de Verano','lugar','VHS',['niñez','familia','secreto'],100,1,0,1,'común','+60 si hay Culpa o Secreto.','Las vacaciones también pueden pudrirse.'],
      ['Padre Ausente','personaje','VHS',['familia','culpa','secreto'],105,1,1,0,'poco común','+70 con Niño.','Su ausencia hacía más ruido que sus pasos.'],
      ['Risa Animal','evento','VHS',['mono','ruido','instinto'],120,2,1,0,'poco común','Activa combo de instinto.','La risa era demasiado humana para ser de un mono.'],
      ['Laboratorio VHS','lugar','VHS',['máquina','vhs','mutación'],130,1,1,0,'rara','+50 con Máquina o Mutación.','Alguien intentó editar la evolución.'],
      ['Dientes en la Cinta','símbolo','VHS',['sangre','vhs','cuerpo'],140,0,2,-1,'rara','Alto impacto; aumenta corrupción.','La cinta mordía cuando la rebobinabas.'],
      ['Amigo Desaparecido','personaje','VHS',['niñez','testigo','culpa'],95,2,0,0,'común','+40 si la cordura es par.','Lo buscaron donde todavía podía ser encontrado. Mal sitio.'],
      ['Canal 13','símbolo','VHS',['señal','vhs','noche'],110,2,1,0,'poco común','+50 en capítulos 3, 6, 9 o 12.','El canal no emitía programas. Emitía advertencias.'],
      ['Mutación Doméstica','evento','VHS',['mutación','familia','cuerpo'],160,0,2,-1,'mítica','+100 si hay Lugar familiar.','La casa empezó a parecerse a sus habitantes.'],
      ['Cuchillo de Cocina','símbolo','VHS',['sangre','familia','instinto'],90,1,1,0,'común','+70 con Familia.','No era un arma. Era un utensilio que recordó otra función.'],
      ['Último Rebobinado','evento','VHS',['vhs','bucle','sacrificio'],155,1,2,-1,'rara','Si superas objetivo, limpia una carta común del mazo.','La cinta volvió al principio. Ellos no.'],
      ['Mono en el Tejado','personaje','VHS',['mono','ciudad','ojo'],115,2,1,0,'poco común','Sinergia con Ojo y Ciudad.','Miraba desde arriba como si recordara haber sido niño.'],
      ['Emisión Pirata','evento','VHS',['señal','ruido','secreto'],125,2,1,0,'rara','Roba 1 carta tras resolver combo.','Alguien secuestró la señal para pedir ayuda desde 1987.'],
      ['Cámara Super 8','símbolo','VHS',['vhs','ojo','archivo'],90,3,0,0,'común','Activa VHS, Ojo y Archivo.','La película no grabó el viaje. Grabó lo que venía detrás.'],
      ['Piscina Vacía','lugar','VHS',['familia','vacío','noche'],105,2,0,1,'común','Recupera cordura con Familia.','Nadie nadaba allí desde el verano que no terminó.'],
      ['Mono bajo la Cama','personaje','VHS',['mono','niñez','noche'],135,1,1,0,'rara','+80 con Niño o Noche.','Aprendió a respirar al ritmo del niño dormido.'],
      ['Anuncio de Juguetes','evento','VHS',['señal','niñez','ruido'],100,3,0,0,'poco común','+40 por cada carta de Niñez.','El anuncio prometía felicidad con una voz equivocada.'],
      ['Familia Rebobinada','evento','VHS',['familia','bucle','culpa'],145,1,2,-1,'rara','+100 si hay Casa o Patio.','La familia volvió a sentarse a la mesa. Faltaban los vivos.'],
      ['Antena Oxidada','símbolo','VHS',['señal','ruina','ciudad'],85,3,0,0,'común','+35 con Señal o Ruina.','La antena captaba recuerdos de barrios demolidos.'],
      ['Carne de Cinta','símbolo','VHS',['cuerpo','vhs','mutación'],155,0,2,-1,'mítica','+90 con Mutación o Sangre.','La cinta aprendió la textura de la carne.'],
      ['Fiesta del 87','lugar','VHS',['multitud','vhs','noche'],125,2,1,0,'poco común','+50 si juegas Evento y Personaje.','La fiesta seguía sonando en una casa ya vendida.']
    ],
    evangelio: [
      ['Nombre Devorado','símbolo','✝',['nombre','fe','vacío'],170,1,2,-1,'mítica','Cuenta doble para combos de Nombre.','El nombre desapareció y dejó hambre.'],
      ['Sacerdote Agotado','personaje','✝',['fe','culpa','testigo'],105,2,0,1,'poco común','Recupera cordura si hay Ritual.','Su fe no murió: se cansó de sostenerlo.'],
      ['Iglesia Quemada','lugar','✝',['fe','fuego','ruina'],115,1,1,0,'común','+45 con Fuego o Culpa.','Las llamas no destruyeron la iglesia. La revelaron.'],
      ['Libro sin Vocales','símbolo','✝',['nombre','archivo','secreto'],95,3,0,0,'común','Cuenta como Archivo y Nombre.','Leerlo era aprender a respirar mal.'],
      ['Procesión Vacía','evento','✝',['fe','multitud','vacío'],100,2,0,0,'común','+35 por cada Fe jugada.','La procesión avanzaba sin cuerpos, pero con pasos.'],
      ['Ángel Dormido','símbolo','✝',['ángel','sueño','ruina'],150,1,1,0,'rara','Activa combos de Ángel.','Dormía para no tener que perdonarnos.'],
      ['Confesionario Negro','lugar','✝',['culpa','secreto','fe'],95,2,0,1,'común','+60 con Secreto.','La madera escuchaba demasiado bien.'],
      ['Niña de Ceniza','personaje','✝',['testigo','fuego','vacío'],110,1,0,1,'poco común','+40 si hay Ruina.','La ceniza conservaba mejor la memoria que la carne.'],
      ['Campana sin Torre','símbolo','✝',['ruido','fe','vacío'],85,3,0,0,'común','+25 por cada Lugar.','La campana sonó desde donde ya no había iglesia.'],
      ['Ritual de Invierno','evento','✝',['ritual','fe','sangre'],140,0,2,-1,'rara','Gran impacto con Sangre y Nombre.','El frío era parte de la oración.'],
      ['Santo Invertido','símbolo','✝',['fe','ruina','ojo'],115,1,1,0,'poco común','+80 si hay Ojo.','El santo miraba hacia dentro del muro.'],
      ['Casa del Ángel','lugar','✝',['ángel','sueño','familia'],135,1,1,0,'rara','Sinergia con Ángel, Sueño y Familia.','La casa no estaba abandonada. Estaba conteniendo algo.'],
      ['Rosario de Hueso','símbolo','✝',['fe','cuerpo','culpa'],120,1,1,0,'poco común','+35 por cada Culpa.','Cada cuenta recordaba una articulación.'],
      ['Carta al Obispo','evento','✝',['archivo','fe','secreto'],75,3,0,0,'común','+50 si hay Archivo.','La carta pedía permiso para tener miedo.'],
      ['Elías en la Puerta','personaje','✝',['puerta','fe','secreto'],125,2,1,0,'rara','Puente entre 404 y Evangelio.','Elías nunca entraba. Eso era lo peor.'],
      ['Lengua de Sal','símbolo','✝',['nombre','cuerpo','ritual'],130,1,1,-1,'rara','+80 con Nombre Devorado.','Pronunciarlo dejaba sal bajo la lengua.'],
      ['Cementerio de Olivos','lugar','✝',['ruina','familia','noche'],100,2,0,0,'común','+35 con Noche o Familia.','Los olivos parecían ancianos inclinados hacia una culpa.'],
      ['Milagro Equivocado','evento','✝',['fe','glitch','culpa'],145,0,2,-1,'rara','Sinergia con cartas 404.','El milagro funcionó. Por eso empezó el horror.'],
      ['Himno al Revés','evento','✝',['ruido','ritual','nombre'],115,2,1,0,'poco común','+50 con Ruido o Nombre.','Cantarlo corregía algo que no debía corregirse.'],
      ['Reliquia sin Santo','símbolo','✝',['fe','archivo','vacío'],90,3,0,0,'común','Mucho eco para combos de Fe.','La reliquia estaba vacía, pero todavía exigía rodillas.'],
      ['Monja sin Sombra','personaje','✝',['fe','vacío','ojo'],120,1,1,0,'poco común','+60 con Vacío.','Su sombra llegó un minuto después.'],
      ['Evangelio Falso','símbolo','✝',['archivo','nombre','fe'],155,2,2,-1,'mítica','Cuenta como Archivo, Nombre y Fe.','No mentía sobre Dios. Mentía como Dios.'],
      ['Oración de Ceniza','evento','✝',['fuego','fe','sacrificio'],135,1,1,0,'rara','+100 si la cordura es 3 o menos.','La oración subió en humo y volvió en forma de respuesta.'],
      ['Puerta del Coro','lugar','✝',['puerta','ruido','ángel'],105,2,0,0,'poco común','Activa Puerta y Ángel.','El coro seguía cantando detrás de una puerta clavada.'],
      ['Novena de los Muertos','evento','✝',['ritual','fe','noche'],130,1,1,0,'rara','+70 con Ritual o Noche.','Rezaron nueve días; al décimo contestó alguien.'],
      ['Ángel con Hambre','personaje','✝',['ángel','vacío','cuerpo'],160,0,2,-1,'mítica','+100 con Vacío o Cuerpo.','El ángel no cayó: bajó a comer.'],
      ['Sótano del Seminario','lugar','✝',['subsuelo','archivo','secreto'],115,2,0,0,'poco común','+50 con Archivo o Secreto.','Allí guardaban lo que la fe no podía explicar.'],
      ['Nombre en la Pared','símbolo','✝',['nombre','ruina','ojo'],100,3,0,0,'común','Cuenta como Nombre y Ojo.','La pared escribió primero. Luego aprendió a mirar.'],
      ['Misa para Nadie','evento','✝',['fe','vacío','multitud'],120,2,1,0,'poco común','+45 si hay Vacío o Multitud.','Todos los bancos estaban llenos de ausencia.'],
      ['Olivo Torcido','símbolo','✝',['ruina','familia','cuerpo'],95,2,0,1,'común','Recupera cordura con Familia o Ruina.','El árbol parecía recordar una postura humana.'],
      ['Obispo de Ceniza','personaje','✝',['fe','fuego','control'],145,1,1,-1,'rara','+80 con Fuego o Control.','Bendecía con la mano que aún humeaba.'],
      ['Evangelio del Hueco','símbolo','✝',['nombre','vacío','archivo'],180,1,3,-2,'mítica','Gran impacto; activa Nombre, Vacío y Archivo.','El libro no decía nada. Eso era la revelación.']
    ]
  };

  const allCards = [];
  Object.entries(BASE).forEach(([universe, list])=>{
    list.forEach((row,index)=>{
      const [name,type,symbol,tags,impact,eco,corruption,sanity,rarity,text,quote] = row;
      allCards.push({
        id: `${universe}-${String(index+1).padStart(2,'0')}`,
        name, universe, universeName: UNIVERSES[universe].label, type, symbol, tags,
        impact, eco, corruption, sanity, rarity, text, quote
      });
    });
  });

  const STARTER_DECKS = {
    omega: {
      id:'omega', name:'Mazo Omega', universe:'omega', sigil:'Ω',
      description:'Juego estable: control, archivos y multiplicadores de precisión.',
      difficulty:'Media',
      startSanity:12,
      cards:['omega-01','omega-02','omega-03','omega-04','omega-06','omega-07','omega-08','omega-10','omega-11','omega-12','omega-16','omega-17','omega-18','omega-22','puerta404-23','evangelio-14']
    },
    puerta404: {
      id:'puerta404', name:'Mazo Puerta 404', universe:'puerta404', sigil:'404',
      description:'Flexible y extraño: glitches, copias, bucles y cartas de eco alto.',
      difficulty:'Alta',
      startSanity:10,
      cards:['puerta404-01','puerta404-02','puerta404-03','puerta404-04','puerta404-05','puerta404-06','puerta404-08','puerta404-09','puerta404-12','puerta404-13','puerta404-14','puerta404-18','puerta404-21','puerta404-23','omega-15','evangelio-18']
    },
    mono: {
      id:'mono', name:'Mazo VHS Mono', universe:'mono', sigil:'VHS',
      description:'Agresivo y peligroso: mucho impacto, sangre, mutación y corrupción.',
      difficulty:'Media-alta',
      startSanity:12,
      cards:['mono-01','mono-02','mono-03','mono-04','mono-05','mono-06','mono-07','mono-08','mono-09','mono-11','mono-12','mono-14','mono-18','mono-26','mono-28','mono-30']
    },
    evangelio: {
      id:'evangelio', name:'Mazo Evangelio', universe:'evangelio', sigil:'✝',
      description:'Resistente y oscuro: fe, culpa, nombres prohibidos y recuperación de cordura.',
      difficulty:'Media',
      startSanity:11,
      cards:['evangelio-01','evangelio-02','evangelio-03','evangelio-04','evangelio-05','evangelio-06','evangelio-07','evangelio-08','evangelio-09','evangelio-10','evangelio-12','evangelio-14','evangelio-15','evangelio-20','puerta404-09','omega-17']
    }
  };

  window.U404 = window.U404 || {};
  window.U404.UNIVERSES = UNIVERSES;
  window.U404.CARDS = allCards;
  window.U404.CARD_BY_ID = Object.fromEntries(allCards.map(card => [card.id, card]));
  window.U404.STARTER_DECKS = STARTER_DECKS;
})();
