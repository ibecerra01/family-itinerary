/* Family Itinerary — Disneyland plan for Dec 5. Ride facts come from the official
   "Attractions Accessibility Map" PDFs (March 2026). The # numbers match those maps,
   so the family can find each ride on the official PDF or app. No Disney artwork is used. */
(() => {
"use strict";
const KEY = "fi_disney_v1";
const OFFICIAL_MAP = "https://www.disneylandparis.com/en-int/maps";
const OFFICIAL_SITE = "https://www.disneylandparis.com/";
// Official PDFs hosted by Disney (linked, never copied)
const PDF_DLP = "https://brochure.disneylandparis.com/HCP/EN/adlp/common/data/catalogue.pdf";
const PDF_DAW = "https://brochure.disneylandparis.com/HCP/EN/awds/common/data/catalogue.pdf";
// Owner-provided recreated park maps (owner decision 2026-11-10/11). Pins: [label, rideId, x%, y%]
const DLP_MAP = "assets/disneyland-park-map.webp";
const DLP_PINS=[["1","p1",52.28,78.91],["2","p2",53.66,74.40],["3","p3",57.67,77.53],["3","p3",50.07,67.77],["4","p4",47.38,59.67],["5","p5",48.62,62.34],["6","p6",37.22,68.14],["7","p7",38.33,62.34],["8","p8",34.88,50.83],["8b","p8b",42.75,52.49],["9","p9",29.49,47.70],["10","p10",19.48,55.25],["11","p11",9.32,48.62],["12","p1",7.73,42.82],["13","p13",31.35,28.82],["14","p14",36.95,27.53],["15","p15",41.23,37.29],["16","p16",22.24,21.36],["17","p17",31.35,24.40],["18","p18",39.30,15.93],["19","p19",52.62,33.15],["20","p20",50.41,35.91],["21","p21",49.24,27.44],["22","p22",49.93,23.76],["23","p23",53.80,20.90],["24","p24",43.09,16.21],["25","p1",52.49,9.48],["26","p26",49.86,10.87],["27","p27",49.38,15.93],["28","p28",55.52,12.15],["29","p29",58.36,17.13],["30","p30",64.78,6.45],["31","p31",70.30,5.89],["32","p32",78.25,18.51],["33","p33",69.48,17.68],["34","p34",57.60,35.91],["35","p35",68.65,41.53],["36","p36",73.34,48.34],["37","p37",76.38,40.52],["38","p1",85.29,34.99],["39","p39",85.15,38.03],["40","p40",84.81,41.99],["41","p41",89.78,47.70],["42","p42",78.87,60.77],["43","p43",77.35,52.49],["44","p44",71.20,56.81]];
const DAW_MAP = "assets/disney-adventure-world-map.webp";
const DAW_PINS=[["1","a1",54.14,72.74],["2","a2",62.36,60.31],["3","a3",64.85,73.11],["4","a4",73.62,72.10],["5","a5",41.71,74.03],["6","a6",32.87,63.35],["7","a7",29.28,69.43],["8","a8",46.69,50.92],["9","a9",36.33,35.82],["10","a10",72.17,57.09],["11","a11",82.18,57.18],["12","a12",82.87,44.48],["13","a13",74.24,28.27],["14","a14",60.70,47.88],["15","a15",71.06,46.13],["16","a16",68.65,36.00],["17","a17",13.05,37.66],["18","a18",33.91,51.84],["19","a19",31.28,40.52],["20","a20",60.77,38.49],["21","a21",55.80,8.66],["22","a22",61.12,11.60]];
const PARKS={dlp:["Disneyland Park",DLP_MAP,DLP_PINS],daw:["Disney Adventure World",DAW_MAP,DAW_PINS]};
function pdfFor(r){return r[0][0]==="a"?PDF_DAW:PDF_DLP;}
const TYPES = {big:["Emociones fuertes","#c75a22"],fam:["Familia","#2a7fbf"],kid:["Pequeños","#c2457f"],show:["Show / personajes","#6b52b3"]};
const PRI = ["Imprescindible","Alta","Opcional","Descartado"];

// [id, #, name, land, type, minutes, height, mayFrighten, defaultPriority, note]
const RIDES = [
// ---------------- Disneyland Park ----------------
["p1","1","Disneyland Railroad (vuelta completa)","Disneyland Park · Main Street, U.S.A.","kid",30,"",0,"Opcional","Tren de vapor; estaciones #1 Main Street, #12 Frontierland, #25 Fantasyland y #38 Discoveryland."],
["p2","2","Horse-Drawn Streetcars","Disneyland Park · Main Street, U.S.A.","kid",7,"",0,"Opcional","Tranvía tirado por caballos por Main Street."],
["p3","3","Main Street Vehicles","Disneyland Park · Main Street, U.S.A.","kid",0,"",0,"Opcional","Paseo en auto antiguo o camión de bomberos."],
["p4","4","Statue of Liberty Tableau","Disneyland Park · Main Street, U.S.A.","fam",0,"",0,"Opcional","Galería corta; zona oscura."],
["p13","13","La Cabane des Robinson","Disneyland Park · Adventureland","fam",15,"",0,"Opcional","Casa del árbol; muchos escalones."],
["p14","14","Pirates' Beach","Disneyland Park · Adventureland","kid",0,"máx. 1,40 m",0,"Opcional","Zona de juegos para 3–6 y 7–9 años."],
["p15","15","Le Passage Enchanté d'Aladdin","Disneyland Park · Adventureland","kid",3,"",0,"Opcional","Escenas en miniatura de Aladdín; sin fila larga."],
["p16","16","Indiana Jones et le Temple du Péril","Disneyland Park · Adventureland","big",5,"1,40 m",1,"Descartado","Montaña rusa con giro completo."],
["p17","17","Adventure Isle","Disneyland Park · Adventureland","fam",0,"",0,"Opcional","Cuevas y puentes colgantes; zonas oscuras y mojadas."],
["p18","18","Pirates of the Caribbean","Disneyland Park · Adventureland","fam",10,"",1,"Alta","Barca con 2 bajadas; oscuro y húmedo."],
["p5","5","Dapper Dan's Hair Cuts","Disneyland Park · Main Street, U.S.A.","fam",0,"",0,"Descartado","Barbería antigua; costo adicional."],
["p8","8","Rustler Roundup Shootin' Gallery","Disneyland Park · Frontierland","fam",0,"",0,"Opcional","Galería de tiro; costo adicional."],
["p6","6","Phantom Manor","Disneyland Park · Frontierland","fam",7,"",1,"Opcional","Casa embrujada; muy oscura."],
["p7","7","Thunder Mesa Riverboat Landing","Disneyland Park · Frontierland","fam",15,"",0,"Opcional","Paseo tranquilo en barco por el río."],
["p8b","8b","Legends of the Wild West","Disneyland Park · Frontierland","fam",0,"",0,"Opcional","Fuerte del Oeste para recorrer a pie; escaleras."],
["p9","9","Big Thunder Mountain","Disneyland Park · Frontierland","big",5,"1,02 m",1,"Alta","Tren minero con giros; la favorita de muchos. Solo si llega a la altura y le interesa."],
["p10","10","Frontierland Playground","Disneyland Park · Frontierland","kid",0,"",0,"Opcional","Zona de juegos (4–8 años)."],
["p11","11","The Lion King: Rhythms of the Pride Lands","Disneyland Park · Frontierland","show",30,"",0,"Opcional","Show de 30 min; horarios en la app."],
["p19","19","Sleeping Beauty Castle","Disneyland Park · Fantasyland","fam",0,"",0,"Alta","Galería del castillo con vitrales; se sube por escaleras."],
["p20","20","La Tanière du Dragon","Disneyland Park · Fantasyland","fam",0,"",1,"Alta","El dragón bajo el castillo; oscuro y con humo."],
["p21","21","Blanche-Neige et les Sept Nains","Disneyland Park · Fantasyland","fam",5,"",1,"Opcional","Paseo oscuro con la bruja."],
["p22","22","Les Voyages de Pinocchio","Disneyland Park · Fantasyland","fam",5,"",1,"Opcional","Paseo oscuro corto."],
["p23","23","Le Carrousel de Lancelot","Disneyland Park · Fantasyland","kid",3,"",0,"Opcional","Carrusel clásico."],
["p24","24","Peter Pan's Flight","Disneyland Park · Fantasyland","kid",5,"",0,"Descartado","Barco volador sobre Londres; fila larga: temprano o tarde."],
["p26","26","Meet Mickey Mouse","Disneyland Park · Fantasyland","show",0,"",0,"Opcional","Foto con Mickey; reserva o fila en la app."],
["p27","27","Dumbo the Flying Elephant","Disneyland Park · Fantasyland","kid",3,"",0,"Opcional","Carrusel aéreo."],
["p28","28","Alice's Curious Labyrinth","Disneyland Park · Fantasyland","kid",0,"",0,"Opcional","Laberinto hasta el castillo de la Reina de Corazones."],
["p29","29","Mad Hatter's Tea Cups","Disneyland Park · Fantasyland","fam",3,"",0,"Opcional","Tazas giratorias."],
["p30","30","Casey Jr. – le Petit Train du Cirque","Disneyland Park · Fantasyland","kid",3,"",0,"Opcional","Trencito con curvas."],
["p31","31","Le Pays des Contes de Fées","Disneyland Park · Fantasyland","kid",5,"",0,"Opcional","Barca tranquila entre cuentos en miniatura."],
["p32","32","\"it's a small world\"","Disneyland Park · Fantasyland","kid",10,"",0,"Descartado","Barca por los países del mundo; desfile de juguetes en la fachada cada 15 min."],
["p33","33","Princess Pavilion","Disneyland Park · Fantasyland","show",0,"",0,"Opcional","Foto con una princesa; reserva en la app."],
["p34","34","Royal Castle Stage","Disneyland Park · Fantasyland","show",0,"",0,"Opcional","Escenario frente al castillo; horarios en la app."],
["p35","35","Buzz Lightyear Laser Blast","Disneyland Park · Discoveryland","fam",5,"",0,"Alta","Disparar con láser y sumar puntos."],
["p36","36","Orbitron","Disneyland Park · Discoveryland","kid",3,"",0,"Opcional","Naves que giran en altura."],
["p37","37","Vidéopolis Theatre","Disneyland Park · Discoveryland","show",0,"",0,"Opcional","Escenario; horarios en la app."],
["p39","39","Star Tours: l'Aventure Continue","Disneyland Park · Discoveryland","big",7,"1,02 m",1,"Opcional","Simulador 3D con movimientos bruscos."],
["p40","40","Starport: Meet a Star Wars character","Disneyland Park · Discoveryland","show",0,"",1,"Opcional","Foto con personaje de Star Wars; reserva en la app."],
["p41","41","Mickey's PhilharMagic","Disneyland Park · Discoveryland","fam",10,"",0,"Opcional","Película 3D con Donald; buena pausa bajo techo."],
["p42","42","Les Mystères du Nautilus","Disneyland Park · Discoveryland","fam",5,"",0,"Opcional","Recorrido por el submarino; oscuro."],
["p43","43","Star Wars Hyperspace Mountain","Disneyland Park · Discoveryland","big",5,"1,20 m",1,"Descartado","Montaña rusa a oscuras con lanzamiento e inversiones."],
["p44","44","Autopia","Disneyland Park · Discoveryland","fam",7,"0,81 m (1,32 m para conducir sola)",0,"Opcional","Manejar un auto en pista; un adulto conduce si no llega a 1,32 m."],
// ---------------- Disney Adventure World ----------------
["a21","21","Frozen Ever After","Disney Adventure World · World of Frozen","fam",5,"",1,"Alta","Barca por Arendelle con Anna, Elsa y Olaf. Nueva: ir a primera hora (sugerencia)."],
["a22","22","Rencontre Royale (Anna y Elsa)","Disney Adventure World · World of Frozen","show",0,"",0,"Alta","Foto con Anna y Elsa en el castillo; reserva necesaria en la app."],
["a20","20","Raiponce Tangled Spin","Disney Adventure World · Adventure Way","fam",3,"",0,"Alta","Barcas con farol que giran; efecto centrífugo."],
["a12","12","Ratatouille: L'Aventure Totalement Toquée de Rémy","Disney Adventure World · Worlds of Pixar","fam",5,"",0,"Alta","Paseo 3D en la cocina de Remy."],
["a11","11","Crush's Coaster","Disney Adventure World · Worlds of Pixar","big",5,"1,07 m",1,"Descartado","Cerrada por reforma; fuera del plan del 5 dic."],
["a13","13","Cars ROAD TRIP","Disney Adventure World · Worlds of Pixar","fam",7,"",1,"Opcional","Paseo con efectos de agua y fuego."],
["a10","10","Cars Quatre Roues Rallye","Disney Adventure World · Worlds of Pixar","kid",3,"",0,"Opcional","Autos que giran."],
["a14","14","Toy Soldiers Parachute Drop","Disney Adventure World · Worlds of Pixar","fam",3,"0,81 m",1,"Opcional","Paracaídas de 28 m."],
["a15","15","Slinky Dog Zigzag Spin","Disney Adventure World · Worlds of Pixar","kid",3,"",0,"Opcional","Vueltas suaves en círculo."],
["a16","16","RC Racer","Disney Adventure World · Worlds of Pixar","big",3,"1,20 m",1,"Descartado","Medio tubo a alta velocidad."],
["a18","18","Spider-Man W.E.B. Adventure","Disney Adventure World · Avengers Campus","fam",5,"",0,"Alta","Juego interactivo en 3D lanzando telarañas."],
["a17","17","Avengers Assemble: Flight Force","Disney Adventure World · Avengers Campus","big",3,"1,20 m",1,"Descartado","Montaña rusa con lanzamiento e inversiones."],
["a19","19","Training Center (Avengers)","Disney Adventure World · Avengers Campus","show",0,"",0,"Opcional","Foto con un Vengador; reserva necesaria."],
["a8","8","The Twilight Zone Tower of Terror","Disney Adventure World · World Premiere Plaza","big",5,"1,02 m",1,"Descartado","Caída libre en ascensor; puede asustar mucho."],
["a4","4","Les Tapis Volants – Flying Carpets Over Agrabah","Disney Adventure World · World Premiere Plaza","kid",3,"",0,"Opcional","Alfombras voladoras (carrusel)."],
["a1","1","World Premiere","Disney Adventure World · World Premiere Plaza","show",0,"",0,"Opcional","Ambiente de estreno de Hollywood en la calle de entrada."],
["a2","2","Animation Celebration","Disney Adventure World · World Premiere Plaza","show",0,"",0,"Opcional","Show de animación; horarios en la app."],
["a7","7","Studio D","Disney Adventure World · World Premiere Plaza","show",10,"",0,"Opcional","Escenario; horarios en la app."],
["a9","9","Theater of the Stars","Disney Adventure World · World Premiere Plaza","show",0,"",0,"Opcional","Escenario al aire libre; horarios en la app."],
["a3","3","Mickey and the Magician (Animagique Theater)","Disney Adventure World · World Premiere Plaza","show",30,"",0,"Opcional","Show de 30 min; horarios en la app."],
["a5","5","Together: une Aventure Musicale Pixar","Disney Adventure World · World Premiere Plaza","show",15,"",0,"Opcional","Musical Pixar; se llena 30 min antes."],
["a6","6","Stitch Live!","Disney Adventure World · World Premiere Plaza","show",15,"",0,"Opcional","Show interactivo con Stitch (inglés o francés)."]
];

// Christmas entertainment (video tips + Disney announcements). Times change daily: always check the app.
const SHOWS = [
["Mickey's Dazzling Christmas Parade!","Disneyland Park · Navidad (oficial)","Desfile navideño, dos veces al día. El momento más concurrido: llegar 30–60 min antes."],
["Magical Christmas Tree Lighting","Disneyland Park · Town Square · Navidad (oficial)","Encendido del árbol al anochecer. Hora en la app."],
["Let's Sing Christmas!","Disneyland Park · Navidad (oficial)","Canto navideño con Mickey y amigos. Muy recomendado en los videos."],
["Momentos navideños de princesas","Disneyland Park · Central Plaza y Castle Courtyard · Navidad (oficial)","Encuentros festivos con princesas; horarios en la app."],
["Coros de Arendelle","Disney Adventure World · World of Frozen · Navidad (oficial)","Nuevo en 2026: villancicos en Arendelle."],
["A Celebration in Arendelle","Disney Adventure World · World of Frozen · show habitual","Show en el fiordo frente al castillo de Arendelle."],
["Disney Tales of Magic","Disneyland Park · castillo · show nocturno habitual","Cierre de la noche con fuegos y proyecciones (todo el año)."],
["Disney Cascade of Lights","Disney Adventure World · lago · show nocturno habitual","Fuegos, agua y drones (todo el año)."],
["Chalets navideños de comida","Detrás del castillo, Worlds of Pixar y Adventure Way","Chocolate caliente, gofres, crepes y dulces de temporada."]
];

const PREP = [
["Entradas compradas para el sáb 5 dic ✓ · 1 día / 2 parques: se puede pasar de un parque al otro", OFFICIAL_SITE],
["Horario sáb 5 dic: ambos parques 9:00–22:00. Llegar a la entrada ~8:30 (abre a las 9:00)", "https://www.disneylandparis.com/en-usd/calendars/park-hours"],
["Si quieren comida con mesa, reservar ya (abre hasta 2 meses antes, web o app). Revisar también turnos de \"almuerzo\" hacia las 17:00", "https://www.disneylandparis.com/en-usd/dining/advance-table-booking"],
["Descargar la app Disneyland Paris y guardar en el teléfono los 2 PDF del mapa oficial (pestaña Mapas)", PDF_DLP],
["Medir la altura de la niña y descartar lo que no aplique", ""],
["Premier Access: \"One\" se compra solo el día, en la app, con franja horaria; \"Ultimate\" antes o el día, sin franja. Comprar One solo si la espera es alta", "https://www.disneylandparis.com/en-usd/attractions/disney-premier-access"],
["Fotos con personajes (incluido Papá Noel): fila virtual en la app el mismo día, cupos limitados", "https://www.disneylandparis.com/en-usd/faq/theme-parks/virtual-queue"],
["Ruta: RER A desde Vincennes, solo trenes con destino Marne-la-Vallée – Chessy (no Boissy). Billete normal €2,55; niña €1,30", "https://www.ratp.fr/visiter-paris/lieux/disneyland"],
["Medicinas desde casa: paracetamol, ibuprofeno, pastillas para la garganta. En los parques solo hay puestos de primeros auxilios; en Francia estos medicamentos se venden solo en farmacia", ""],
["Ropa: abrigo largo impermeable con capucha, guantes táctiles, calzado impermeable con agarre, capas", ""],
["Bolso del día: batería externa, snacks, agua, gel o toallitas, capturas de las entradas", ""],
["El día: revisar horario del parque (puede cerrar antes por eventos privados) y horarios de shows", ""]
];

// Ride notes: o = official accessibility map (PDF, March 2026), v = video opinion (source named)
const RIDE_NOTES={o:{"p1": "Ambientes sonoros, brisa y algunas sacudidas; dos túneles muy oscuros. Vuelta completa ~30 min. En Main Street se sube con ascensor bajo la estación.", "p2": "Paradas en Town Square y Central Plaza; horarios en la app.", "p3": "Paradas en Town Square y Central Plaza; horarios en la app.", "p4": "Galería muy oscura con audio sobre la inauguración de la Estatua de la Libertad.", "p5": "Costo adicional.", "p13": "Muchos escalones hasta arriba; puede dar vértigo.", "p14": "Zona de juegos para 3–6 y 7–9 años; altura máxima 1,40 m; según el clima.", "p15": "Escenas en miniatura de la historia de Aladdín.", "p16": "Restricciones físicas; altura mínima 1,40 m; puede asustar; gran diferencia de nivel al subir.", "p17": "Cuevas y puentes colgantes, escalones, zonas tipo laberinto, muy oscuras y en parte mojadas.", "p18": "Zona muy calurosa y húmeda; posibilidad de mojarse; puede asustar; diferencia de nivel al subir a la barca.", "p6": "Vehículos guiados a oscuras; zonas muy oscuras; puede asustar; cuidado con la cinta móvil al subir.", "p7": "Paseo de ~15 min en barco por el Far West; sin baños a bordo.", "p8": "Costo adicional.", "p8b": "Escaleras con zonas oscuras; recorrido en un solo sentido; pasillos estrechos.", "p9": "Restricciones físicas; altura mínima 1,02 m; movimientos intensos en la oscuridad; sonido fuerte; puede asustar.", "p10": "Zona de juegos (4–8 años), según el clima.", "p11": "Show de ~30 min; horarios en la app.", "p19": "Galería con vitrales y tapices; se sube por escaleras (hay ascensor).", "p20": "Muy oscuro y húmedo; humo teatral; puede asustar. Nivel -1 del castillo, por el camino a la izquierda del puente levadizo.", "p21": "Vehículos guiados a oscuras; puede asustar.", "p22": "Vehículos guiados a oscuras; puede asustar. Se entra por la salida junto a la tienda La Bottega di Geppetto si se usa acceso adaptado.", "p23": "Carrusel clásico; animales de asistencia solo en el carruaje.", "p24": "El barco vuela en altura; zonas oscuras.", "p26": "Foto con Mickey; horarios y reserva en la app.", "p27": "Los elefantes suben y bajan.", "p28": "Pasillos estrechos (sensación de encierro); gotas de agua dentro del laberinto; escalones para subir al castillo de la Reina.", "p29": "Fuerza centrífuga por el giro de las tazas.", "p30": "Trencito con curvas, ~3 min.", "p31": "Barca tranquila, ~5 min; diferencia de nivel al subir.", "p32": "Barca, ~10 min; diferencia de nivel al subir.", "p33": "Foto con una princesa; reserva en la app.", "p34": "Escenario frente al castillo; horarios en la app.", "p35": "Cuidado con la cinta móvil al subir y bajar; efectos de luz estroboscópica.", "p36": "En altura, con fuerza centrífuga bastante fuerte.", "p37": "Escenario; horarios en la app.", "p39": "Restricciones físicas; altura mínima 1,02 m; movimientos bruscos; gafas 3D.", "p40": "Foto con un personaje de Star Wars; reserva en la app; puede asustar.", "p41": "Película 3D de ~10 min con Donald.", "p42": "Zonas muy oscuras; rejillas en el piso que pueden dar miedo a caer; hay ascensor.", "p43": "Restricciones físicas; altura mínima 1,20 m; muy oscuro; luces estroboscópicas; poco espacio para las piernas.", "p44": "Los autos los manejan los visitantes (puede haber choques). Altura mínima 0,81 m acompañada por un adulto; 1,32 m para manejar sola.", "a1": "Calle de entrada con ambiente de estreno de Hollywood.", "a2": "Horarios en la app.", "a3": "Show de ~30 min; horarios en la app.", "a4": "Carrusel aéreo: las alfombras suben, bajan e inclinan.", "a5": "Show de ~15 min; puede marear (efectos visuales intensos); pasillo de entrada con techo bajo.", "a6": "Show interactivo de ~15 min, en inglés o francés según el horario.", "a7": "Escenario; horarios en la app.", "a8": "Restricciones físicas; altura mínima 1,02 m; caída libre en ascensor; puede asustar; fotos con flash.", "a9": "Escenario al aire libre; horarios en la app.", "a10": "Autos que giran; fuerza centrífuga.", "a11": "Restricciones físicas; altura mínima 1,07 m; giros y caídas a oscuras; puede asustar.", "a12": "Paseo 3D; no recomendado para quien se marea.", "a13": "Escenas espectaculares con agua y llamas que pueden impresionar; puede asustar.", "a14": "Altura mínima 0,81 m; paracaídas de 28 m; puede asustar.", "a15": "Cestas que giran rápido; fuerza centrífuga.", "a16": "Restricciones físicas; altura mínima 1,20 m; puede asustar; hay un asiento adaptado a ciertos cuerpos.", "a17": "Restricciones físicas; altura mínima 1,20 m; muy oscuro; luces estroboscópicas; puede asustar.", "a18": "Juego 3D interactivo; no recomendado para quien se marea.", "a19": "Foto con un Vengador; reserva necesaria.", "a20": "Barcas con farol que giran; efecto centrífugo.", "a21": "Puede mojar; cambios de dirección; puede asustar; gran diferencia de altura al subir a la barca.", "a22": "Foto con Anna y Elsa en el castillo; reserva necesaria."},
v:{"p9": "Más larga y con más sorpresas que otras versiones de Big Thunder (video «The Ultimate Guide to Disneyland Paris»). Con lluvia, la vloguera esperó solo 5 min (video «Disneyland Paris at Christmas»).", "p43": "Lanzamiento a ~70 km/h y tres inversiones, muy distinta a otras Space Mountain (video «The Ultimate Guide»).", "p32": "La fachada con reloj es la más vistosa de todas las versiones; cada 15 min sale un desfile de juguetes animados (video «The Ultimate Guide»).", "p18": "Efectos destacados, como Barbossa transformándose en esqueleto; para la vloguera, mejor que la de Florida (videos «The Ultimate Guide» y «10 Mistakes»).", "p6": "La versión más oscura de la casa embrujada, centrada en la novia fantasma (video «The Ultimate Guide»).", "p16": "Vagón desbocado con giros entre ruinas y túneles oscuros (video «The Ultimate Guide»).", "p19": "Se puede subir al balcón del castillo para ver el parque, sin costo (video «The Ultimate Guide»).", "p20": "Único castillo Disney con un dragón escondido debajo (video «The Ultimate Guide»).", "p15": "Ventanas interactivas con la historia de Aladdín; sin fila (video «The Ultimate Guide»).", "p42": "Recorrido a pie estilo steampunk por el submarino del capitán Nemo (video «The Ultimate Guide»).", "p28": "Laberinto de setos «muy loco» hasta el castillo de la Reina de Corazones (video «The Ultimate Guide»).", "p11": "Uno de los shows más recomendados; los teatros se llenan, llegar al menos 30 min antes (video «The Ultimate Guide»).", "p26": "Los encuentros populares usan fila virtual gratuita en la app: hasta 5 al día, una a la vez (video «The Ultimate Guide»).", "p33": "Los encuentros populares usan fila virtual gratuita en la app: hasta 5 al día, una a la vez (video «The Ultimate Guide»).", "a22": "Los encuentros populares usan fila virtual gratuita en la app: hasta 5 al día, una a la vez (video «The Ultimate Guide»).", "a11": "La atracción más popular del parque; los autores pagaron Premier Access solo para esta (video «The Ultimate Guide»).", "a13": "Los habituales la consideran aburrida, salvo la escena del cañón (video «The Ultimate Guide»).", "a8": "Tres secuencias de caída aleatorias: cada viaje puede ser distinto (video «The Ultimate Guide»).", "a17": "Versión con Iron Man de la montaña rusa con lanzamiento; animatrónico de Iron Man en la fila (video «The Ultimate Guide»).", "a20": "Bonita y colorida, pero en el fondo son unas tazas giratorias (video «The Ultimate Guide»).", "a21": "Igual a la de Epcot; World of Frozen es más pequeño que el de Hong Kong, pero vale la pena con Olaf y el show en el fiordo (video «The Ultimate Guide»).", "a5": "Se llena unos 30 min antes y mucha gente queda fuera (video «10 Mistakes»).", "a3": "Uno de los shows más recomendados del parque (video «The Ultimate Guide»)."}};
// ---------------- State ----------------
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{};}catch(e){return {};}}
const state = Object.assign({pri:{},done:{},prep:{},onlyTop:false,tab:"plan"}, load());
const tabBtn=document.getElementById("openDisneyTab");
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
function pri(r){return state.pri[r[0]]||r[8];}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}

// ---------------- UI ----------------
const css = `
.dz{position:fixed;inset:0;z-index:60;background:#f6f4fb;display:flex;flex-direction:column;font-family:Inter,system-ui,sans-serif;color:#1f2a44}
.dz[hidden]{display:none}
.dz-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:16px 18px 10px;background:#2c1f5c;color:#fff}
.dz-kicker{font-size:10px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:#d9cbff}
.dz-head h2{font-family:Georgia,serif;font-size:26px;margin:4px 0 0;font-weight:600}
.dz-close{border:0;background:#fff;color:#2c1f5c;height:40px;padding:0 14px;border-radius:20px;font-size:14px;font-weight:800;line-height:1;flex-shrink:0;white-space:nowrap}
.dz-tabs{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 12px;background:#2c1f5c}
.dz-tabs button{border:1px solid #6c5aa6;background:transparent;color:#e4dcff;border-radius:20px;padding:8px 13px;font-size:12px;font-weight:700;white-space:nowrap}
.dz-tabs button.on{background:#fff;color:#2c1f5c;border-color:#fff}
.dz-body{flex:1;overflow-y:auto;padding:14px 14px 40px;max-width:820px;width:100%;margin:0 auto}
.dz-note{font-size:12px;color:#5d6680;line-height:1.55;background:#fff;border:1px solid #e3e0ef;border-radius:12px;padding:11px 13px;margin-bottom:12px}
.dz-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
.dz-sum{font-size:12px;font-weight:700;color:#3d3270;flex:1;min-width:180px}
.dz-btn{border:1px solid #cbc3e6;background:#fff;color:#3d3270;border-radius:9px;padding:9px 11px;font-size:12px;font-weight:700;text-decoration:none}
.dz-btn.on{background:#3d3270;color:#fff;border-color:#3d3270}
.dz-land{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#6b5fa0;margin:18px 4px 7px}
.dz-row{display:flex;gap:10px;align-items:flex-start;background:#fff;border:1px solid #e6e2f1;border-radius:12px;padding:11px;margin:7px 0}
.dz-row.done{opacity:.55}.dz-row.done .dz-name{text-decoration:line-through}
.dz-row input[type=checkbox]{width:22px;height:22px;margin:2px 0 0;flex-shrink:0;accent-color:#3d3270}
.dz-main{flex:1;min-width:0}
.dz-name{font-size:14px;font-weight:700;line-height:1.3}
.dz-num{text-decoration:none;display:inline-block;min-width:30px;font-size:11px;font-weight:800;color:#fff;background:#3d3270;border-radius:6px;padding:2px 5px;margin-right:5px;text-align:center}
.dz-meta{font-size:11px;color:#69718a;margin-top:4px;line-height:1.5}
.dz-type{font-weight:800}
.dz-warn{color:#a25a00;font-weight:700}
.dz-txt{font-size:12px;color:#4b546c;margin-top:4px;line-height:1.5}
.dz-row select{border:1px solid #cbc3e6;border-radius:8px;padding:7px 4px;font-size:12px;background:#fff;color:#2c1f5c;max-width:118px;flex-shrink:0}
.dz-row select.p0{background:#3d3270;color:#fff}.dz-row select.p1{background:#e9e3fb}
.dz-locate{display:block;width:100%;margin:0 0 10px;background:#1a73e8;color:#fff;border-color:#1a73e8;font-size:13px;padding:11px}.dz-zoom{display:flex;align-items:center;gap:10px;margin:0 0 8px;font-size:12px;font-weight:700;color:#3d3270}.dz-zoom .dz-btn{width:40px;font-size:18px;padding:4px 0}.dz-mapwrap{overflow:auto;max-height:62vh;border-radius:14px;border:1px solid #e3e0ef;background:#fff;-webkit-overflow-scrolling:touch}.dz-mapinner{position:relative;min-width:100%}.dz-mapinner img{display:block;width:100%;height:auto}.dz-pin{position:absolute;width:3%;aspect-ratio:1;min-width:22px;transform:translate(-50%,-50%);border-radius:50%;border:0;background:transparent;padding:0;cursor:pointer}.dz-pin.top{box-shadow:0 0 0 3px #f2b705,0 0 10px 2px #f2b705}.dz-pin.high{box-shadow:0 0 0 3px #6b52b3}.dz-pin.done{background:rgba(46,125,79,.82);box-shadow:0 0 0 2px #fff}.dz-pin.done::after{content:"✓";color:#fff;font-weight:900;font-size:14px}.dz-pin.off{background:rgba(120,120,120,.6)}.dz-sheet{position:fixed;left:0;right:0;bottom:0;z-index:70;padding:10px 12px 18px;background:#2c1f5c;box-shadow:0 -6px 24px #0004}.dz-sheet{max-height:80vh;overflow-y:auto}.dz-sheet[hidden]{display:none}.dz-sheet-in{max-width:820px;margin:0 auto}.dz-sheet .dz-row{margin:0 0 8px}.dz-sheet .dz-btn{width:100%;background:#fff}.dz-o,.dz-v{font-size:12px;line-height:1.5;margin-top:5px;padding:6px 8px;border-radius:8px}.dz-o{background:#eef4fb;color:#2b4a66}.dz-v{background:#fbf3e6;color:#6b4a14}.dz-links{display:flex;gap:12px;margin-top:6px;font-size:12px;font-weight:700}.dz-links a{color:#3d3270}.dz-map{display:flex;align-items:center;gap:12px;background:#fff;border:1px solid #e3e0ef;border-radius:14px;padding:16px;margin:10px 0;text-decoration:none;color:#2c1f5c}.dz-map b{display:block;font-size:16px}.dz-map small{display:block;font-size:12px;color:#69718a;margin-top:3px;line-height:1.4}.dz-map-ico{font-size:30px}.dz-map-go{margin-left:auto;font-size:12px;font-weight:800;white-space:nowrap;color:#3d3270}.dz-show b{font-size:14px}.dz-show small{display:block;font-size:11px;color:#6b5fa0;font-weight:700;margin:2px 0 4px}
.dz-prep label{display:flex;gap:10px;align-items:flex-start;font-size:13px;line-height:1.5;cursor:pointer;flex:1}
.dz-prep a{font-size:12px;font-weight:700;color:#3d3270;white-space:nowrap}
@media(max-width:760px){.dz-head h2{font-size:22px}.dz-row select{max-width:104px}}
`;
const style=document.createElement("style");style.textContent=css;document.head.appendChild(style);
const shell=document.createElement("section");shell.className="dz";shell.hidden=true;shell.setAttribute("aria-label","Plan Disneyland");
shell.innerHTML='<div class="dz-head"><div><div class="dz-kicker">Sáb. 5 dic. · Disneyland París</div><h2>Plan Disneyland</h2></div><button type="button" class="dz-close" aria-label="Volver a París">← Volver</button></div><div class="dz-tabs"><button type="button" data-tab="plan">Itinerario</button><button type="button" data-tab="rides">Atracciones</button><button type="button" data-tab="shows">Navidad y shows</button><button type="button" data-tab="maps">Mapas</button><button type="button" data-tab="prep">Preparación</button></div><div class="dz-body"></div>';
document.body.appendChild(shell);
const body=shell.querySelector(".dz-body");
const sheet=document.createElement("div");sheet.className="dz-sheet";sheet.hidden=true;shell.appendChild(sheet);
function hide(){shell.hidden=true;sheet.hidden=true;document.body.style.overflow="";}
// Phone back button / swipe closes the panel instead of leaving the site
shell.querySelector(".dz-close").onclick=()=>{if(history.state&&history.state.fi==="disney")history.back();else hide();};
window.addEventListener("popstate",()=>{if(!shell.hidden)hide();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!shell.hidden)shell.querySelector(".dz-close").click();});
shell.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{sheet.hidden=true;state.tab=b.dataset.tab;save();draw();});

function rideRow(r){
 const p=pri(r),t=TYPES[r[4]],done=!!state.done[r[0]];
 const meta=['<span class="dz-type" style="color:'+t[1]+'">'+t[0]+'</span>'];
 if(r[5])meta.push(r[5]+" min");
 if(r[6])meta.push("Altura: "+esc(r[6]));
 if(r[7])meta.push('<span class="dz-warn">⚠ puede asustar</span>');
 const opts=PRI.map((x,k)=>'<option value="'+x+'"'+(x===p?" selected":"")+'>'+x+'</option>').join("");
 return '<div class="dz-row'+(done?" done":"")+'"><input type="checkbox" data-done="'+r[0]+'"'+(done?" checked":"")+' aria-label="Hecho: '+esc(r[2])+'"><div class="dz-main"><div class="dz-name"><a class="dz-num" target="_blank" rel="noopener" href="'+pdfFor(r)+'" title="Abrir mapa oficial del parque">#'+r[1]+'</a>'+esc(r[2])+'</div><div class="dz-meta">'+meta.join(" · ")+'</div><div class="dz-txt">'+esc(r[9])+'</div>'+(RIDE_NOTES.o[r[0]]?'<div class="dz-o"><b>Mapa oficial:</b> '+esc(RIDE_NOTES.o[r[0]])+'</div>':'')+(RIDE_NOTES.v[r[0]]?'<div class="dz-v"><b>Opinión:</b> '+esc(RIDE_NOTES.v[r[0]])+'</div>':'')+'<div class="dz-links"><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(r[2]+" Disneyland Paris")+'">⭐ Reseñas en Google</a><a target="_blank" rel="noopener" href="'+pdfFor(r)+'">Mapa PDF</a></div></div><select data-pri="'+r[0]+'" class="p'+PRI.indexOf(p)+'" aria-label="Prioridad">'+opts+'</select></div>';
}

const DAY_PLAN=[["06:40–07:25","Hotel Le Ruisseau","Adultos 06:40; niña 06:55; desayuno 07:00; salida 07:25.",[]],["07:25–08:40","RER A a Disneyland","Caminar a Vincennes; tomar únicamente tren hacia Marne-la-Vallée – Chessy (no Boissy). Llegar sobre 08:30, pasar seguridad.",[]],["09:00–11:45","Disneyland Park · Frontierland y Adventureland","Big Thunder primero si mide 1,02 m y quiere; Phantom Manor y Pirates. Ajustar al horario de Lion King.",["p9","p6","p18"]],["11:45–13:45","Castillo, almuerzo y descanso","Galería del castillo y dragón. Almuerzo bajo techo; si coincide, ver Lion King antes de comer.",["p19","p20","p11"]],["13:45–15:20","Discoveryland y show","Lion King si queda pendiente; Buzz Lightyear o Star Tours (1,02 m), según filas. Autopia solo si sobra tiempo. No Peter Pan ni Small World.",["p11","p35","p39","p44"]],["15:20–16:20","Mickey’s Dazzling Christmas Parade","Buscar sitio en Main Street cerca de Town Square para facilitar la salida. Desfile previsto a las 15:55; confirmar en app.",[]],["16:20–16:40","Cambiar de parque","Ir directamente a Disney Adventure World. No volver al primer parque.",[]],["16:40–18:30","Avengers Campus y Pixar","Spider-Man y Ratatouille; comprar Premier Access One si la espera amenaza el resto del plan.",["a18","a12"]],["18:30–19:15","Cena y descanso","Comer bajo techo; revisar horarios del show y cola de Frozen.",[]],["19:15–20:45","World of Frozen · Arendelle de noche","Frozen Ever After (ideal reservar Premier Access por la mañana para esta franja); pasear por el pueblo iluminado, fotos y show del fiordo si coincide. Anna y Elsa solo con turno disponible.",["a21","a22"]],["20:45–21:15","Adventure Way","Raiponce Tangled Spin si hay poca fila; si no, ir directamente al lago.",["a20"]],["21:15–22:10","Adventure Bay · Disney Cascade of Lights","Buscar sitio a las 21:15; show previsto 21:50. Confirmar hora en app. No intentar también el show del castillo.",[]],["22:10–23:45","Regreso a Le Ruisseau","RER A hacia París, bajar en Vincennes y caminar al hotel. Confirmar último tren; taxi/Uber si están agotados.",[]]];
function drawPlan(){
 let h='<div class="dz-note"><b>Plan familiar · sábado 5 dic.</b><br>Disneyland Park por la mañana → Adventure World por la tarde → Arendelle iluminada y Cascade of Lights. Solo un cambio de parque. Horas orientativas; confirmar shows, cierres y filas en la app. Priorizar Frozen, Big Thunder, Pirates, Ratatouille y Spider-Man. No Peter Pan, Small World ni atracciones de niños pequeños. Crush queda fuera por reforma. Medir a la niña antes de salir.</div>';
 DAY_PLAN.forEach(([time,name,note,ids])=>{h+='<div class="dz-row"><div class="dz-main"><div class="dz-meta" style="color:#5b3fa8;font-weight:800;margin:0 0 4px">'+esc(time)+'</div><div class="dz-name">'+esc(name)+'</div><div class="dz-txt">'+esc(note)+'</div>'+ids.map(id=>{const r=RIDES.find(x=>x[0]===id);return '<button type="button" class="dz-btn" style="margin:6px 5px 0 0" data-plan-ride="'+id+'">'+(state.done[id]?'✓ ':'')+'#'+esc(r[1])+' '+esc(r[2])+'</button>';}).join("")+'</div></div>';});
 h+='<div class="dz-note"><b>Premier Access:</b> comprar Frozen para la tarde/noche si hay turno adecuado; considerar Big Thunder o Ratatouille según las filas. Eliminar opcionales antes de recortar descansos. El desfile de las 15:55 está incluido; si hay retrasos, eliminar Autopia o Star Tours. No intentar el show nocturno del castillo.</div>';
 body.innerHTML=h;body.querySelectorAll("[data-plan-ride]").forEach(b=>b.onclick=()=>openSheet(b.dataset.planRide));
}
function drawRides(){
 const top=RIDES.filter(r=>pri(r)==="Imprescindible").length,high=RIDES.filter(r=>pri(r)==="Alta").length;
 const done=RIDES.filter(r=>state.done[r[0]]).length;
 let h='<div class="dz-note">Los números <b>#</b> son los del mapa oficial de cada parque (versión marzo 2026): <b>toquen el número para abrir el mapa PDF</b> de ese parque. Alturas y avisos según ese mapa. Prioridades y marcas se guardan solo en este teléfono. Las prioridades iniciales son sugerencias: ajústenlas en familia. Peter Pan, Small World y Crush quedan fuera del itinerario.<br><b>Alturas mínimas:</b> 1,02 m (Big Thunder, Star Tours, Tower of Terror) · 1,07 m (Crush) · 1,20 m (Hyperspace, RC Racer, Flight Force) · 1,40 m (Indiana Jones).</div>';
 h+='<div class="dz-bar"><div class="dz-sum">'+top+' imprescindibles · '+high+' altas · '+done+' hechas</div><button type="button" class="dz-btn'+(state.onlyTop?" on":"")+'" data-only>Solo prioridades</button><button type="button" class="dz-btn" data-tab-go="maps">🗺️ Mapas</button></div>';
 let land="";
 RIDES.forEach(r=>{
  const p=pri(r);
  if(state.onlyTop&&p!=="Imprescindible"&&p!=="Alta")return;
  if(r[3]!==land){land=r[3];h+='<div class="dz-land">'+esc(land)+'</div>';}
  h+=rideRow(r);
 });
 body.innerHTML=h;
 body.querySelector("[data-only]").onclick=()=>{state.onlyTop=!state.onlyTop;save();draw();};
 body.querySelector("[data-tab-go]").onclick=()=>{state.tab="maps";save();draw();body.scrollTop=0;};
 body.querySelectorAll("[data-done]").forEach(c=>c.onchange=()=>{if(c.checked)state.done[c.dataset.done]=true;else delete state.done[c.dataset.done];save();draw();});
 body.querySelectorAll("[data-pri]").forEach(s=>s.onchange=()=>{state.pri[s.dataset.pri]=s.value;save();draw();});
}

function drawShows(){
 let h='<div class="dz-note">Temporada de Navidad oficial: <b>7 nov 2026 – 6 ene 2027</b>. Horario del sáb 5 dic: <b>ambos parques 9:00–22:00</b> (Extra Magic Time 8:00–9:00 solo para huéspedes de hoteles Disney). Fuente: calendario de Disney recopilado por Mickey From The UK (2 nov); confirmar en la app el mismo día, puede cerrar antes por eventos privados. <b>Los horarios de shows cambian cada día: confirmarlos en la app</b>. Llegar 30–60 min antes a desfiles y shows populares. Un desfile en un parque y un show nocturno en el otro pueden coincidir: elegir según los horarios del día.</div>';
 SHOWS.forEach(s=>{h+='<div class="dz-row dz-show"><div class="dz-main"><b>'+esc(s[0])+'</b><small>'+esc(s[1])+'</small><div class="dz-txt">'+esc(s[2])+'</div></div></div>';});
 body.innerHTML=h;
}

function drawPrep(){
 const n=PREP.filter((_,i)=>state.prep[i]).length;
 let h='<div class="dz-note">Checklist antes y durante el día. Consejos del mapa oficial y de videos de viajeros; precios y horarios por confirmar. '+n+' de '+PREP.length+' listos.</div>';
 PREP.forEach((x,i)=>{h+='<div class="dz-row dz-prep"><label><input type="checkbox" data-prep="'+i+'"'+(state.prep[i]?" checked":"")+'><span>'+esc(x[0])+'</span></label>'+(x[1]?'<a target="_blank" rel="noopener" href="'+x[1]+'">Abrir ↗</a>':'')+'</div>';});
 body.innerHTML=h;
 body.querySelectorAll("[data-prep]").forEach(c=>c.onchange=()=>{if(c.checked)state.prep[c.dataset.prep]=true;else delete state.prep[c.dataset.prep];save();draw();});
}

function pinClass(id){const r=RIDES.find(x=>x[0]===id);if(!r)return "";if(state.done[id])return " done";const p=pri(r);return p==="Imprescindible"?" top":p==="Alta"?" high":p==="Descartado"?" off":"";}
function refreshPins(){body.querySelectorAll("[data-pin]").forEach(b=>{b.className="dz-pin"+pinClass(b.dataset.pin);});}
function openSheet(id){
 const r=RIDES.find(x=>x[0]===id);if(!r)return;
 sheet.innerHTML='<div class="dz-sheet-in">'+rideRow(r)+'<button type="button" class="dz-btn" data-sheet-close>Cerrar</button></div>';sheet.hidden=false;
 sheet.querySelector("[data-sheet-close]").onclick=()=>{sheet.hidden=true;};
 sheet.querySelector("[data-done]").onchange=e=>{if(e.target.checked)state.done[id]=true;else delete state.done[id];save();openSheet(id);refreshPins();};
 sheet.querySelector("[data-pri]").onchange=e=>{state.pri[id]=e.target.value;save();openSheet(id);refreshPins();};
}
function drawMaps(){
 const z=state.zoom||(window.innerWidth<760?220:100);
 const pk=PARKS[state.park]||PARKS.dlp;
 let m='<button type="button" class="dz-btn dz-locate" data-locate>📍 Dónde estoy · mapa real en satélite</button><div class="dz-zoom">'+Object.keys(PARKS).map(k=>'<button type="button" class="dz-btn'+((state.park||"dlp")===k?" on":"")+'" data-park="'+k+'">'+PARKS[k][0]+'</button>').join("")+'</div><div class="dz-note"><b>'+pk[0]+'</b> · toca un número para ver la atracción, su prioridad y marcarla como hecha. Anillo dorado = imprescindible, morado = alta, verde = hecha, gris = descartada.</div>'
  +'<div class="dz-zoom"><button type="button" class="dz-btn" data-zoom="-1">−</button><span>Zoom</span><button type="button" class="dz-btn" data-zoom="1">+</button></div>'
  +'<div class="dz-mapwrap"><div class="dz-mapinner" style="width:'+z+'%"><img src="'+pk[1]+'" alt="Mapa de '+pk[0]+' con números de atracciones">'
  +pk[2].map(p=>'<button type="button" class="dz-pin'+pinClass(p[1])+'" data-pin="'+p[1]+'" style="left:'+p[2]+'%;top:'+p[3]+'%" aria-label="Atracción '+p[0]+'"></button>').join("")
  +'</div></div><div class="dz-land">Mapas oficiales (PDF)</div>';
 const card=(t,sub,href)=>'<a class="dz-map" target="_blank" rel="noopener" href="'+href+'"><span class="dz-map-ico">🗺️</span><span><b>'+t+'</b><small>'+sub+'</small></span><span class="dz-map-go">Abrir ↗</span></a>';
 body.innerHTML=m+'<div class="dz-note">PDF oficiales de Disney (versión marzo 2026), incluido el de Disney Adventure World. Ábranlos una vez y guárdenlos en el teléfono para verlos sin conexión.</div>'
  +card("Disneyland Park","Castillo · Main Street · Fantasyland · Adventureland · Frontierland · Discoveryland",PDF_DLP)
  +card("Disney Adventure World","World of Frozen · Worlds of Pixar · Avengers Campus · Adventure Way",PDF_DAW)
  +card("Mapa interactivo oficial","Web de Disneyland Paris; horarios y tiempos de espera están en la app",OFFICIAL_MAP);
 body.querySelectorAll("[data-pin]").forEach(b=>b.onclick=()=>openSheet(b.dataset.pin));
 body.querySelector("[data-locate]").onclick=()=>{if(!window.FI_LOCATE){alert("El mapa todavía no ha cargado; inténtalo en unos segundos.");return;}shell.querySelector(".dz-close").click();setTimeout(()=>window.FI_LOCATE(true),350);};
 body.querySelectorAll("[data-park]").forEach(b=>b.onclick=()=>{state.park=b.dataset.park;save();draw();});
 body.querySelectorAll("[data-zoom]").forEach(b=>b.onclick=()=>{const lv=[100,160,220,300];let i=lv.indexOf(z);if(i<0)i=1;i=Math.max(0,Math.min(lv.length-1,i+Number(b.dataset.zoom)));state.zoom=lv[i];save();const w=body.querySelector(".dz-mapwrap"),fx=(w.scrollLeft+w.clientWidth/2)/w.scrollWidth,fy=(w.scrollTop+w.clientHeight/2)/w.scrollHeight;body.querySelector(".dz-mapinner").style.width=lv[i]+"%";w.scrollLeft=fx*w.scrollWidth-w.clientWidth/2;w.scrollTop=fy*w.scrollHeight-w.clientHeight/2;});
 const w=body.querySelector(".dz-mapwrap");if(w&&!state.zoomInit){w.scrollLeft=(w.scrollWidth-w.clientWidth)/2;}
}
function draw(){
 shell.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===state.tab));
 const y=body.scrollTop;
 if(state.tab==="plan")drawPlan();else if(state.tab==="shows")drawShows();else if(state.tab==="prep")drawPrep();else if(state.tab==="maps")drawMaps();else drawRides();
 body.scrollTop=y;
}

if(tabBtn)tabBtn.onclick=()=>window.openDisney();
window.openDisney=()=>{if(shell.hidden)history.pushState({fi:"disney"},"");shell.hidden=false;state.tab="plan";document.body.style.overflow="hidden";draw();body.scrollTop=0;};
})();
