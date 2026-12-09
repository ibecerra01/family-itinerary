/* Family Itinerary — extra context for the "Guía del viaje".
   GUIDE_DETAILS: key = the first words of a tip in guide.js (must match the start of the tip text exactly);
   value = the "why / details" shown when the tip is opened. Mention the source in the text.
   GUIDE_FOOD: place tiles shown inside "Comer y beber" (photo, website, "Ver dónde" in Google Maps).
   Video sources (research, not official): «3 Days in Paris with Kids», «Disneyland Paris at Christmas – What No One Tells You»,
   «Don't Make These 10 Disneyland Paris Mistakes», «The Ultimate Paris Christmas Guide», «7 Things to Do in Paris at Christmas»,
   «How to Buy Metro Tickets in Paris», «Is Christmas the Best Time to Visit Disneyland Paris?», «Paris with Kids»,
   «The Ultimate Guide to Disneyland Paris», «Everyone Books Christmas in Paris for the Wrong Week», «What Paris Locals Know About the Metro». */
window.GUIDE_DETAILS = {
"Tax free (devolución de IVA)":"Pasos: 1) en la tienda, pedir el formulario de devolución (detaxe) si la compra supera el mínimo del día en esa tienda, mostrando pasaporte y prueba de residencia fuera de la UE; 2) el día que salen de Europa (dom 20, CDG), antes de facturar, validar los formularios en los kioscos PABLO de aduana con los tickets y los artículos sin usar a mano; 3) los formularios de Alemania e Italia también se validan en la última salida de la UE. Fuente: Aduana francesa.",
"Torre Eiffel (dom 6":"Pasos: en toureiffel.paris/en ir a «Tickets», elegir «Ascensor hasta la cima», fecha domingo 6 de diciembre y hora (~10:30), 2 adultos + 1 niña. Si la cima está agotada, elegir «Ascensor al 2.º piso». Llegar ~30 min antes por el control de seguridad. No comprar a revendedores.",
"Sainte-Chapelle (lun 7":"Pasos: en sainte-chapelle.fr ir a «Billetterie», lunes 7 de diciembre a las 10:00, 2 entradas de adulto con tarifa UE/EEE (ciudadanos o residentes; €16) + 1 entrada gratuita para menor de 18. Llevar pasaporte o DNI de la UE. Luego cruzar a Notre-Dame.",
"Louvre (lun 7":"Pasos: en ticket.louvre.fr elegir lunes 7 de diciembre, franja ~13:45, 2 adultos con tarifa UE/EEE (€22) + 1 menor de 18 gratis (también necesita franja). Llevar pasaporte o DNI de la UE. El Louvre cierra los martes y el lunes a las 18:00.",
"Notre-Dame (lun 7)":"Opcional: sin reserva se hace la fila general gratuita. La reserva gratuita solo se hace en el sitio o la app oficial, y abre como máximo 2 días antes (desde el sábado 5). Nunca pagar a terceros.",
"Himmelswerkstatt (mié 9":"Pasos: en kindermuseum-muenchen.de abrir «Himmelswerkstatt» y elegir el miércoles 9 de diciembre, sesión 14:30–16:00 o 16:30–18:00. Gratis, para 6–12 años, los padres esperan fuera. Encuentro 15 min antes en la puerta del Ayuntamiento junto al Fischbrunnen. Plazas limitadas.",
"Deutsches Museum (jue 10)":"Comprar la entrada familiar (€40) online con horario de entrada (~9:30). Dentro, ir directo a Kinderreich (3–8 años).",
"Nymphenburg (vie 11":"En invierno abre 10:00–16:00 y solo con entrada con horario (€10 por adulto, menores gratis). Reservar la franja de las 10:00.",
"Cena bávara (Múnich":"Augustiner-Keller está cerca del hotel; en diciembre se come en los salones interiores. Reservar una noche (mar 8 llegan tarde: mejor mié 9, jue 10 o vie 11).",
"Check-in easyJet (sáb 19)":"Hacer el check-in online y guardar las tarjetas de embarque. En Malpensa T2, entregar las 3 maletas facturadas entre 12:30 y 14:30.",
"Tarjetas Navigo Easy (3)":"Una tarjeta por persona (€2 cada una). Cargar billetes sueltos (€2,55; niña €1,30) o el Navigo Jour (€12,30, solo adultos). El billete al aeropuerto cuesta €14 (niña €7) y debe cargarse en una tarjeta vacía.",
// ---------------- Viaje ----------------
"Vie 4 · Llegada a París CDG":"Al llegar a CDG (11:35) contar 1 a 1,5 h para migración y maletas antes de salir hacia Saint-Mandé. Por eso el viernes solo tiene compras de ropa térmica y descanso. Fuente: reservas e itinerario familiar.",
"Mar 8 · Salir del hotel":"El vuelo a Múnich sale a las 18:20. Salir entre 14:00 y 14:15 deja margen para el tráfico (la hora punta empieza ~16:00) y para entregar maletas. Fuente: itinerario familiar; horas punta según el video «How to Buy Metro Tickets in Paris».",
"Sáb 12 · Tren":"Trayecto de día por Innsbruck, el paso del Brennero y Bolzano: el paisaje alpino es parte del viaje. El cambio de 61 min en Verona Porta Nuova alcanza sin correr. Llevar agua y algo de comer. Fuente: reservas y resumen del viaje.",
"Sáb 19 · Milán Malpensa":"La entrega de maletas cierra a las 14:30, una hora antes del vuelo. El Malpensa Express sale de Cadorna, junto al apartamento. Se llega a CDG T2D: por eso conviene un hotel en Roissypole, conectado con el tren gratuito CDGVAL.",
"Dom 20 · Vuelo de regreso":"United opera en la Terminal 1 (Paris Aéroport). Desde Roissypole se llega en CDGVAL en pocos minutos.",
"París 4–8 · Le Ruisseau":"A pasos de la estación Saint-Mandé (línea 1) y cerca de Vincennes (RER A directo a Disney): buena base para todo el plan de París.",
"CDG 19–20":"Reservado: habitación con cama doble y sofá cama, desayuno incluido. Queda en Roissy-en-France, junto al aeropuerto. Confirmar con el hotel cómo llegar desde la terminal 2D (llegada) y hacia la terminal 1 (vuelo del domingo): traslado del hotel o bus local. Hay una tasa municipal que se paga en el hotel.",
// ---------------- París · Moverse ----------------
"Una tarjeta Navigo Easy":"Cada persona necesita su propia tarjeta: no se puede pasar una tarjeta dos veces para dos personas. Es anónima (sin foto) y se recarga en máquinas o taquillas. Fuente: IDFM y videos «How to Buy Metro Tickets in Paris» y «What Paris Locals Know About the Metro».",
"Comprarlas en CDG":"Ambos videos coinciden: la app IDF Mobilités a menudo no se instala o no acepta números extranjeros. Las máquinas grandes venden tarjetas y billetes; las pequeñas con lector morado solo recargan. Las taquillas con personal también venden.",
"Línea 1 del metro":"Es la línea más sencilla de París (este–oeste) y la mayoría de los paseos del 6 y 7 de diciembre quedan cerca de sus estaciones. Fuente: Bonjour RATP.",
"Disney: RER A":"El RER A tiene dos ramales hacia el este. En las pantallas del andén aparece el destino de cada tren: subir solo si dice Marne-la-Vallée – Chessy. Fuente: RATP.",
"Tarifas 2026":"Desde 2025 se eliminaron las zonas: un mismo billete sirve para toda Île-de-France salvo los aeropuertos. Ejemplo: ida y vuelta a Disney para 2 adultos y la niña ≈ €12,80. Fuente: IDFM, tarifas 2026.",
"Niños de 4 a 9 años":"Como no hay pase diario reducido, para la niña conviene cargar billetes sueltos reducidos en su Navigo Easy. Fuente: IDFM.",
"Navigo Semaine":"Vale de lunes 00:00 a domingo 23:59 sin importar el día de compra: para una estadía de viernes a martes se pagaría una semana casi sin usar. Fuente: IDFM.",
"Validar siempre":"Hay controles frecuentes y multan aunque sea un error honesto. Según los videos, los inspectores ganan comisión si se paga en el acto; se puede pedir el acta (procès-verbal) y pagar o reclamar después (2 meses). Evitar los torniquetes que ya están abiertos o rotos. Mantener la calma. Fuente: videos «How to Buy Metro Tickets» y «What Paris Locals Know».",
"Bonjour RATP":"Los videos la prefieren a Google Maps porque muestra el estado en tiempo real, el vagón ideal para el trasbordo, cuán lleno va el tren y el número de salida exacto. Guardar el hotel como «casa» para volver con un toque.",
"Taxi G7":"Los taxis oficiales usan los carriles de bus; Uber no. En hora punta (7–9 y 16–19) eso ahorra mucho tiempo. G7 se paga en la app, sin riesgo de estafas. Fuente: video «How to Buy Metro Tickets in Paris».",
"Evitar trasbordos en Châtelet":"Consejo de un parisino en el video «What Paris Locals Know»: es enorme, con mucha gente y confuso. También desaconseja Montparnasse por las caminatas largas entre líneas.",
"Carteristas":"Los videos no lo presentan como un gran riesgo, pero recomiendan tocar bolsillos al entrar al metro y llevar el bolso adelante y cerrado, sobre todo en vagones llenos.",
// ---------------- París · Navidad ----------------
"Evitar viernes y sábado":"Los autores del video viven en París: esas noches los parisinos salen en masa. Su consejo: esas noches hacer algo tranquilo con reserva. El plan familiar ya lo respeta (Tullerías el lunes).",
"Muchos mercados cierran":"Los puestos abren desde ~10–11 h y cierran ~20–21 h. Casi todo se paga con tarjeta sin contacto; llevar algo de efectivo para puestos pequeños. Fuente: video «Everyone Books Christmas in Paris for the Wrong Week».",
"Champs-Élysées iluminados":"La mejor vista es de frente por la avenida hacia el Arco del Triunfo. Fuente: paris.fr y video «7 Things to Do».",
"Ruta de luces gratis":"Ruta del video «7 Things to Do»: Champs-Élysées, Avenue Montaigne (las casas de moda decoran fachadas; Dior en el n.º 30), Concorde, rue Royale y Place Vendôme (árboles iluminados y vitrinas de joyerías). Con energía, seguir a la Ópera y los grandes almacenes. Con poco tiempo: Champs-Élysées, Montaigne y Vendôme.",
"Galeries Lafayette, domingo":"La terraza tiene vista a la Torre Eiffel, Sacré-Cœur y la Ópera; ideal al atardecer. Fuente: Galeries Lafayette.",
"Galeries Lafayette (dom 6)":"El video recomienda ver las vitrinas de día, el árbol bajo la cúpula de 1912 (subir a los pisos altos para verlo desde arriba), la terraza al atardecer y volver a las vitrinas de noche. Piso 5: sección infantil. Piso 6: baños limpios, cafetería y recuerdos a buen precio. Fuente: video «The Ultimate Paris Christmas Guide».",
"Pedir reembolso de impuestos":"La devolución de IVA es para quien vive fuera de la UE: pedir el formulario en el mostrador de bienvenida con un pasaporte y prueba de residencia fuera de la UE, y validarlo en aduana al salir de Europa. El monto mínimo aplica por tienda y por día (confirmar en el mostrador).",
"Torre Eiffel: destella":"Buen cierre de una noche, desde Trocadéro o el puente de Iéna: llegar unos minutos antes de la hora en punto. Fuente: Torre Eiffel (sitio oficial).",
"Notre-Dame: entrada gratis":"Sin reserva se hace la fila general; la reserva gratuita solo asigna una franja horaria. La catedral reabrió en diciembre de 2024. Fuente: Notre-Dame de Paris.",
"Sainte-Chapelle":"Los vitrales lucen mejor con luz de día: por eso la visita es a las 10:00. Fuente: Sainte-Chapelle e itinerario familiar.",
// ---------------- París · Comer ----------------
"En los mercados: raclette":"Raclette: queso fundido raspado sobre papas y embutidos. Tartiflette: papas, cebolla, tocino y queso reblochon gratinados (para compartir). Vin chaud: vino caliente con canela y naranja. Para la niña: chocolate caliente espeso, crepe de Nutella y banana, gofre de Lieja o castañas asadas. Fuente: videos de Navidad en París.",
"Platos de invierno en bistró":"Coq au vin (pollo al vino), cassoulet (frijoles blancos con confit de pato y salchicha), choucroute (chucrut con cerdo, de Alsacia), tarte tatin (tarta de manzana caramelizada) y profiteroles con chocolate. Fuente: video «The Ultimate Paris Christmas Guide».",
"Mercados locales":"En los mercados de barrio se come rico y barato: galette-saucisse (crepe bretona salada con salchicha), pollo rostizado, aligot (puré con queso). En Aligre hay mercado al aire libre y el mercado cubierto Beauvau.",
"Comer barato":"Franprix o Monoprix tienen platos listos y a veces microondas: útil para una cena tranquila en el hotel. Fuente: video «3 Days in Paris with Kids».",
// ---------------- París · Avisos ----------------
"En Francia el paracetamol":"Desde 2020 están detrás del mostrador del farmacéutico: no se venden en supermercados ni en tiendas de Disney. Las farmacias se reconocen por la cruz verde. Fuente: ANSM.",
"Baños públicos de pago":"Las «sanisettes» de la calle son gratuitas pero a veces están ocupadas o sucias; los cafés piden consumir. Grandes almacenes y museos son la mejor opción. Fuente: video «3 Days in Paris with Kids».",
// ---------------- Múnich ----------------
"Aeropuerto → Hauptbahnhof":"La S8 entra por Ostbahnhof y Marienplatz; la S1 por el oeste. Ambas paran en Hauptbahnhof, a minutos del hotel. El Airport-City-Day-Ticket cubre el viaje y todo el transporte del resto del día. Fuente: MVV.",
"Con maletas y cansancio":"Tras un día de vuelo con equipaje, el taxi es directo hasta la puerta; decidirlo antes de llegar evita discusiones a las 20:00.",
"Desde 2026, niños de 6 a 14":"Novedad 2026: con la Single-Tageskarte de un adulto, los hijos de 6 a 14 viajan gratis. Para 2 adultos puede salir igual o más barato que la Gruppen-Tageskarte: comparar en la app MVV. Fuente: MVV.",
"Canto navideño frente a San Miguel":"Programa oficial: se reparten cancioneros gratis. Encaja justo antes de ir al mercado de la Residenz.",
"Visitar los mercados después de las 16:00":"En Múnich anochece ~16:20: las luces encendidas cambian todo el ambiente. Fuente: plan de Múnich.",
"Tazas con depósito":"En Alemania se paga un depósito (Pfand) por la taza y se recupera al devolverla. Las tazas cambian cada año: recuerdo barato.",
"Weißwurst":"Tradición bávara: se come antes del mediodía, sin la piel, con mostaza dulce y un Brezel. Fuente: plan de Múnich.",
"Käsespätzle":"Pasta suave de huevo con queso fundido y cebolla frita: la apuesta segura para la niña. Kaiserschmarrn: panqueque esponjoso en trozos, con azúcar y compota.",
"Himmelswerkstatt: gratis":"Mientras la niña está en el taller (90 min), los padres pueden recorrer el Christkindlmarkt de Marienplatz, justo al lado. Fuente: muenchen.de.",
// ---------------- Milán ----------------
"De Milano Centrale a Cadorna":"La línea M2 (verde) conecta ambas estaciones sin cambios; con maletas es más cómoda que un taxi en hora punta del sábado. Fuente: ATM.",
"Malpensa Express desde Cadorna":"Trenes cada 30 min, ~43 min hasta T2 (la terminal de easyJet). Fuente: Malpensa Express.",
// ---------------- Equipaje ----------------
"Abrigo largo impermeable":"Los videos de Disney insisten: mejor un abrigo que no se moje que uno lindo; largo para sentarse en asientos mojados de atracciones y con capucha. Fuente: video «Disneyland Paris at Christmas – What No One Tells You».",
"Guantes táctiles":"La vloguera cuenta que le ardían las manos de frío cada vez que sacaba el teléfono para ver la app. Fuente: video «Disneyland Paris at Christmas».",
"Calzado impermeable":"En noviembre y diciembre hubo hielo en escaleras y muchos charcos; los pies mojados arruinan el día. Fuente: video «Disneyland Paris at Christmas».",
"Gel o toallitas":"En invierno circulan virus estomacales y muchos geles no los eliminan: lavarse las manos con agua y jabón antes de comer. Fuente: video «Disneyland Paris at Christmas».",
"Google Translate":"Con conversación por voz: útil en taquillas, farmacias o con un inspector del metro. Fuente: video «How to Buy Metro Tickets in Paris»."
};

// id, city, name, area/day, why (our context), plus research fields filled in below
window.GUIDE_FOOD = [
{
"id": "carette",
"city": "paris",
"emoji": "☕",
"name": "Carette · Trocadéro",
"when": "Dom 6 · Trocadéro",
"address": "4 Place du Trocadéro, 75016 Paris",
"url": "https://paris-carette.fr/nos-magasins/place-du-trocadero/",
"image": "https://paris-carette.fr/wp-content/uploads/2019/01/190XX1280_DEV_TROCA.jpg",
"desc": "Salón de té desde 1927, famoso por macarons, pasteles y chocolate caliente.",
"why": "Está frente a las fotos de Trocadéro del domingo: opción para desayuno o almuerzo si la fila es corta (plan familiar). En el video «The Ultimate Paris Christmas Guide» queda en su top 3 de chocolates por sabor y ambiente.",
"hours": "Todos los días desde las 7:00–7:30 hasta las 23:30 (sitio oficial)."
},
{
"id": "lignac",
"city": "paris",
"emoji": "🧁",
"name": "La Pâtisserie Cyril Lignac · Chaillot",
"when": "Dom 6 · cerca de Trocadéro",
"address": "2 Rue de Chaillot, 75016 Paris",
"url": "https://lapatisseriecyrillignac.com/en/shops",
"image": "https://lapatisseriecyrillignac.com/img/st/9-stores_default.jpg",
"desc": "Pastelería y chocolatería del chef Cyril Lignac; famosos sus ositos de malvavisco.",
"why": "En el video «The Ultimate Paris Christmas Guide», uno de los autores lo elige como el mejor chocolate caliente de París: «refinado, sin pretensiones». A ~1 km de Trocadéro, para llevar.",
"hours": "Lunes 7:00–19:00; martes a domingo 7:00–20:00 (sitio oficial)."
},
{
"id": "disco",
"city": "paris",
"emoji": "🍔",
"name": "Disco Burgers",
"when": "Dom 6 · Pigalle",
"address": "26 Rue de Douai, 75009 Paris",
"url": "https://www.instagram.com/disco.burgers/",
"image": "",
"desc": "Local pequeño de hamburguesas selladas tipo sándwich, a pasos del Moulin Rouge.",
"why": "El plan familiar lo propone como comida tardía o cena temprana al bajar de Montmartre hacia Pigalle. Es muy pequeño: conviene reservar o ir temprano.",
"hours": "Mediodía y noche, abre domingo (según TheFork; por confirmar)."
},
{"id": "kuna", "city": "paris", "emoji": "🧀", "name": "Kuna Naan · Pigalle", "when": "Dom 6 · Pigalle (junto al Moulin Rouge)", "address": "39 Rue Jean-Baptiste Pigalle, 75009 Paris", "url": "https://kuna-family.com/pages/kuna-naan-pigalle", "image": "", "desc": "Street food india: naans caseros rellenos y cubiertos de raclette fundida (pollo o carne deshilachada); ~€11–12 por naan.", "why": "Elegido por la familia (video en redes: «meilleur qu'avant»). Queda al bajar de Montmartre hacia Pigalle el domingo 6. Ojo con el horario: el domingo solo está confirmado el mediodía (11:30–14:30); si abre el domingo por la noche (desde ~18:30), sirve como cena temprana antes de Galeries Lafayette (cierra 20:00). El lunes abre mediodía y noche. Es una alternativa a Disco Burgers, en la misma zona.", "hours": "Lun–mar 11:30–14:30 y 18:30–22:00 · mié–vie 11:30–14:45 y 18:30–22:00 · sáb 11:30–14:45 y 18:00–22:00 · dom 11:30–14:30, noche por confirmar (listados no oficiales)."},
{
"id": "flanerie",
"city": "paris",
"emoji": "🍮",
"name": "La Flânerie Notre-Dame",
"when": "Lun 7 · junto a Notre-Dame",
"address": "4 Rue du Cloître Notre-Dame, 75004 Paris",
"url": "https://www.instagram.com/__laflanerie__/",
"image": "",
"desc": "Pequeña pastelería-café especializada en flan parisino, con bebidas calientes.",
"why": "Parada rápida opcional del plan familiar entre Notre-Dame y el mercado navideño de Square René Viviani.",
"hours": "Por confirmar."
},
{
"id": "ptitgrec",
"city": "paris",
"emoji": "🥞",
"name": "Au P'tit Grec",
"when": "Lun 7 · Barrio Latino",
"address": "68 Rue Mouffetard, 75005 Paris",
"url": "https://www.auptitgrec.fr/",
"image": "https://cdn.prod.website-files.com/65c7a05bddb7ddfd8d756534/65e346b5af43e88c4fef39a1_WhatsApp%20Image%202024-03-02%20at%2013.32.08%20(2).jpeg",
"desc": "Crepería desde 1981: galettes y crêpes enormes y baratas; de postre, Nutella con plátano.",
"why": "Almuerzo del lunes en el plan familiar, si la fila es razonable. Barato y rápido para comer caminando.",
"hours": "Lunes a sábado (sitio oficial; horario exacto de Mouffetard por confirmar)."
},
{"id": "grolet-opera", "city": "paris", "emoji": "🍓", "name": "Cédric Grolet · Opéra", "when": "Dom 6 · cerca de Galeries Lafayette", "address": "35 Avenue de l'Opéra, 75002 Paris", "url": "https://cedric-grolet.com/opera/en/", "image": "", "desc": "Panadería-pastelería del pastelero más mediático de París: viennoiseries, pasteles y sus famosas creaciones.", "why": "Encaja el domingo entre Pigalle y Galeries Lafayette: ir antes de las 19:00. Ojo: cierra lunes y martes, así que en París solo sirve el vie 4 o el dom 6. Suele haber fila; se puede pedir por internet y retirar (click & collect).", "hours": "Miércoles a domingo 9:00–19:00; cerrado lunes y martes (sitio oficial)."},
{"id": "grolet-meurice", "city": "paris", "emoji": "🍋", "name": "Cédric Grolet · Le Meurice", "when": "Junto a Tullerías · cerrado lun–mar", "address": "6 Rue de Castiglione, 75001 Paris", "url": "https://www.dorchestercollection.com/paris/le-meurice/dining/la-patisserie-du-meurice-par-cedric-grolet", "image": "https://www.dorchestercollection.com/media/mbydpiq1/le-meurice-cedric-grolet-boutique-3.jpg?rxy=0.6052631578947368%2C0.5&width=598&height=370&format=webp&rmode=crop", "desc": "La boutique original (2018) en el hotel Le Meurice, famosa por los pasteles con forma de fruta.", "why": "Es la de las frutas «trompe-l'œil». Está junto a las Tullerías, pero el lun 7 está cerrada; solo abre de miércoles a domingo desde las 12:00 hasta agotar existencias.", "hours": "Miércoles a domingo desde las 12:00 hasta agotar; cerrado lunes y martes (sitio oficial de Le Meurice)."},
{
"id": "angelina",
"city": "paris",
"emoji": "🍫",
"name": "Angelina · Rivoli",
"when": "Lun 7 · junto a Tullerías",
"address": "226 Rue de Rivoli, 75001 Paris",
"url": "https://salon-de-the.angelina-paris.fr/en/pastry-shop/rue-de-rivoli-paris-1/",
"image": "https://salon-de-the.angelina-paris.fr/_astro/normalized_8bQYp.jpg",
"desc": "Salón de té Belle Époque (1903), célebre por su chocolate caliente espeso y el Mont-Blanc.",
"why": "Queda frente a las Tullerías: encaja antes o después del mercado navideño. El video «Paris with Kids» lo recomienda para ir con niños. Suele haber fila.",
"hours": "Todos los días desde las 8:00; cierra 19:30 (lun–jue) o 20:00 (vie–dom) (sitio oficial)."
},
{
"id": "jacobine",
"city": "paris",
"emoji": "🥧",
"name": "La Jacobine",
"when": "Saint-Germain · cerrado lunes",
"address": "59-61 Rue Saint-André des Arts, 75006 Paris",
"url": "https://lajacobine.fr/",
"image": "https://lajacobine.fr/wp-content/uploads/2024/06/JACOBINE-Food-7-scaled.jpg",
"desc": "Restaurante y salón de té en un pasaje histórico: tartas, sopa de cebolla y chocolate muy espeso.",
"why": "En el video «The Ultimate Paris Christmas Guide» es el chocolate caliente favorito de uno de los autores. Ojo: cierra los lunes, así que no sirve el lun 7; solo si se vuelve a la zona otro día.",
"hours": "Cerrado lunes. Mar–dom, mediodía y noche (sitio oficial)."
},
{
"id": "merefamille",
"city": "paris",
"emoji": "🎁",
"name": "À la Mère de Famille · histórica",
"when": "Regalos · Grands Boulevards",
"address": "35 Rue du Faubourg Montmartre, 75009 Paris",
"url": "https://www.lameredefamille.com/pages/store/la-boutique-historique",
"image": "https://www.lameredefamille.com/cdn/shop/files/boutique-interieur-ALMDF-boutique-historique_Alexandre_Guirkinger.jpg?v=1758636282&width=2000",
"desc": "La chocolatería más antigua de París (1761), con decoración de época.",
"why": "El video la recomienda para cajas de regalo de buena calidad sin pagar precios de joyería. Comprar chocolates al final de la estadía para que lleguen frescos.",
"hours": "Lun–sáb 9:30–20:00; dom 10:00–19:30 (sitio oficial)."
},
{
"id": "genin",
"city": "paris",
"emoji": "🍬",
"name": "Jacques Genin · Marais",
"when": "Regalos · Le Marais",
"address": "133 Rue de Turenne, 75003 Paris",
"url": "https://jacquesgenin.fr/",
"image": "https://cdn.sanity.io/images/yp63swce/production/f4140106b1f485ae1b2c439f58b6565b7a820160-1440x1892.jpg?rect=0,241,1440,756&w=1200&h=630",
"desc": "Bombones, caramelos y pâtes de fruits de uno de los grandes chocolateros de París.",
"why": "El video lo llama el mejor chocolatero de París; lo más sorprendente fue el caramelo de mango y maracuyá.",
"hours": "Cerrado lunes; mar–dom ~11:00–19:00 (fuentes no oficiales, por confirmar)."
},
{
"id": "roger",
"city": "paris",
"emoji": "🍫",
"name": "Patrick Roger · Madeleine",
"when": "Regalos · Madeleine",
"address": "3 Place de la Madeleine, 75008 Paris",
"url": "https://www.patrickroger.com/en/pages/boutiques/boutique-patrick-roger-paris-madeleine",
"image": "https://www.patrickroger.com/cdn/shop/files/boutique-patrick-roger-paris-madeleine.jpg?v=1733145423&width=1500",
"desc": "Chocolatero-escultor: bombones y grandes esculturas de chocolate en la vitrina.",
"why": "El video lo describe como «alta costura del chocolate»; probar el cubo de praliné. Cerca de Galeries Lafayette y la Ópera (dom 6).",
"hours": "Todos los días 11:00–19:00 (sitio oficial)."
},
{
"id": "augustiner",
"city": "munich",
"emoji": "🍺",
"name": "Augustiner-Keller",
"when": "Cerca del hotel · reservar",
"address": "Arnulfstraße 52, 80335 München",
"url": "https://www.augustinerkeller.de/en",
"image": "https://upload.wikimedia.org/wikipedia/commons/0/0c/MUC_Augustinerbiergarten.jpg",
"desc": "Taberna bávara desde 1812: cerveza Augustiner de barril de madera y cocina tradicional.",
"why": "Opción del plan de Múnich por estar a pocos minutos a pie del hotel: ideal una noche cansados. En diciembre el jardín está cerrado; se come en los salones interiores. Reservar.",
"hours": "Restaurante abierto en invierno; horario por confirmar. Foto: Wikimedia Commons."
},
{
"id": "schneider",
"city": "munich",
"emoji": "🥨",
"name": "Weisses Bräuhaus im Tal",
"when": "Junto a Marienplatz",
"address": "Tal 7, 80331 München",
"url": "https://www.weisses-brauhaus-tal.de/",
"image": "https://upload.wikimedia.org/wikipedia/commons/8/85/MUC_WeissesBr%C3%A4uhaus_2013-08.jpg",
"desc": "Taberna histórica de la cervecería Schneider (antes «Schneider Bräuhaus»): cerveza de trigo y cocina casera.",
"why": "Encaja después del recorrido del centro (mié 9). Desayuno de Weißwurst con Brezel y mostaza dulce de 9:00 a 12:00: la forma clásica de probarlo.",
"hours": "Weißwurst 9:00–12:00 diario (sitio oficial); horario general por confirmar. Foto: Wikimedia Commons."
}
];

// Christmas market tiles (src: plan = family plan, video = travel videos, plan+video = both)
window.GUIDE_MARKETS = [
{
"id": "tuileries",
"city": "paris",
"emoji": "🎡",
"name": "Tullerías · Magie de Noël",
"src": "plan+video",
"when": "Lun 7 · desde 16:30",
"wiki": "Tuileries Garden",
"address": "Jardin des Tuileries, Rue de Rivoli, 75001 Paris",
"dates": "14 nov 2026 – 3 ene 2027",
"hours": "Todos los días 11:00–23:45 (paris.fr)",
"url": "https://www.paris.fr/evenements/marches-de-noel-2026-le-calendrier-complet-126813",
"desc": "El más grande de París: mitad mercado, mitad feria, con noria, carruseles y comida.",
"why": "Plan familiar: cierre del lunes 7 tras el Louvre, con tiempo para el carrusel y cenar dentro. Video «7 Things to Do»: la noria vale la pena después del atardecer; entrar es gratis, solo se pagan las atracciones; ir un día de semana al final de la tarde para ver encenderse las luces. Video «Wrong Week»: evitarlo viernes y sábado por la noche. Comida típica: raclette, tartiflette, vin chaud y chocolate."
},
{
"id": "notredame",
"city": "paris",
"emoji": "⛪",
"name": "Notre-Dame · Square René Viviani",
"src": "plan+video",
"when": "Lun 7 · 11:15–13:00",
"wiki": "Square René-Viviani",
"address": "Square René Viviani, 75005 Paris",
"dates": "26 nov – 27 dic 2026",
"hours": "Horario por confirmar",
"url": "https://www.paris.fr/evenements/marches-de-noel-2026-le-calendrier-complet-126813",
"desc": "Mercado pequeño y tranquilo de artesanos franceses, frente a la catedral.",
"why": "Plan familiar: junto a la visita a Notre-Dame del lunes 7. Video «7 Things to Do»: artesanos seleccionados, quesos, embutidos, nougat, castañas asadas y vin chaud; suele visitarlo Papá Noel; dentro está el robinia de 1601, el árbol más antiguo de París. Video «Ultimate Paris Christmas Guide»: probar el «cornet» de embutidos."
},
{
"id": "abbesses",
"city": "paris",
"emoji": "🥜",
"name": "Montmartre · Place des Abbesses",
"src": "video",
"when": "Dom 6 · encaja en Montmartre",
"wiki": "Place des Abbesses",
"address": "Place des Abbesses, 75018 Paris",
"dates": "Fechas 2026 por confirmar",
"hours": "Horario por confirmar",
"url": "",
"desc": "Mercado chico en la plaza de Abbesses, a pasos de la ruta Sacré-Cœur → Pigalle.",
"why": "No está en el plan, pero queda en el camino del domingo 6. Video «Ultimate Paris Christmas Guide»: se huele antes de verlo por los frutos secos caramelizados; también champán por copa y caracoles como comida callejera."
},
{
"id": "champs",
"city": "paris",
"emoji": "✨",
"name": "Champs-Élysées · mercado y luces",
"src": "video",
"when": "Al anochecer",
"wiki": "Avenue des Champs-Élysées",
"address": "Avenue des Champs-Élysées, 75008 Paris (ubicación exacta del mercado por confirmar)",
"dates": "Mercado 22 nov 2026 – 4 ene 2027",
"hours": "Luces cada noche desde las 17:00 hasta medianoche (01:00 vie–sáb) (paris.fr)",
"url": "https://www.paris.fr/pages/les-champs-elysees-a-l-heure-des-illuminations-25395",
"desc": "La avenida iluminada y un mercado navideño en la zona.",
"why": "No está en el plan. Video «7 Things to Do»: punto de partida de la ruta de luces (Champs-Élysées → Avenue Montaigne → Concorde → Place Vendôme); la mejor vista es de frente hacia el Arco del Triunfo. Cerca de Tullerías por la línea 1."
},
{
"id": "hoteldeville",
"city": "paris",
"emoji": "🎠",
"name": "Hôtel de Ville",
"src": "video",
"when": "Línea 1, estación Hôtel de Ville",
"wiki": "Hôtel de Ville, Paris",
"address": "Place de l'Hôtel de Ville, 75004 Paris",
"dates": "No figura en el calendario oficial 2026 (en 2025: 5 dic – 4 ene)",
"hours": "Por confirmar",
"url": "https://www.paris.fr/evenements/marches-de-noel-2026-le-calendrier-complet-126813",
"desc": "Carrusel, árboles y puestos frente al Ayuntamiento, cuando se instala.",
"why": "No está en el plan. Video «Ultimate Paris Christmas Guide»: buen ambiente con carrusel y comida callejera; queda en la línea 1 directa desde el hotel. Confirmar si se instala en 2026."
},
{
"id": "stgermain",
"city": "paris",
"emoji": "🍬",
"name": "Saint-Germain-des-Prés",
"src": "video",
"when": "Cerca de Odéon",
"wiki": "Saint-Germain-des-Prés",
"address": "Boulevard Saint-Germain / Place Saint-Germain-des-Prés, 75006 Paris",
"dates": "Fechas 2026 por confirmar",
"hours": "Por confirmar",
"url": "",
"desc": "Puestos a lo largo del bulevar, junto a los cafés literarios.",
"why": "No está en el plan. Video «Ultimate Paris Christmas Guide»: nougat artesanal, quesos de los Pirineos y un sándwich de raclette muy recomendado. Cerca del Barrio Latino (lunes 7)."
},
{
"id": "defense",
"city": "paris",
"emoji": "🏙️",
"name": "La Défense",
"src": "video",
"when": "Opcional · línea 1 directa",
"wiki": "La Défense",
"address": "Parvis de La Défense, 92800 Puteaux",
"dates": "Fechas 2026 por confirmar (suele abrir a mediados de noviembre)",
"hours": "Por confirmar",
"url": "",
"desc": "Uno de los mercados más grandes de la región (~300 casetas) bajo los rascacielos.",
"why": "No está en el plan. Video «7 Things to Do»: gran variedad de productos regionales, raclette y tartiflette, a veces pista de hielo y Papá Noel; luces en todo el barrio al anochecer. Está al final de la línea 1, sin cambios desde Saint-Mandé (trayecto largo). Solo si sobra tiempo."
},
{
"id": "christkindl",
"city": "munich",
"emoji": "🎄",
"name": "Christkindlmarkt · Marienplatz",
"src": "plan",
"when": "Mié 9 · centro",
"wiki": "Marienplatz",
"address": "Marienplatz, 80331 München",
"dates": "20 nov – 24 dic 2026",
"hours": "Lun–sáb 10:00–21:00; dom 10:00–20:00 (oficial)",
"url": "https://www.christkindlmarkt-muenchen.de/en/home",
"desc": "El mercado principal de Múnich, frente al Nuevo Ayuntamiento, con el gran árbol.",
"why": "Plan de Múnich: el recorrido del miércoles 9 pasa por aquí (Glockenspiel, Himmelswerkstatt en el Ayuntamiento). Canto navideño gratuito frente a San Miguel ese día a las 16:30."
},
{
"id": "residenz",
"city": "munich",
"emoji": "🏰",
"name": "Weihnachtsdorf · Residenz",
"src": "plan",
"when": "Mié 9 · primera opción",
"wiki": "Munich Residenz",
"address": "Kaiserhof der Residenz, Residenzstraße 1, 80333 München",
"dates": "16 nov – 22 dic 2026 (muenchen.travel)",
"hours": "Horario por confirmar",
"url": "https://www.muenchen.travel/artikel/maerkte-feste/weihnachtsmaerkte-in-muenchen",
"desc": "Pueblo navideño en el patio del palacio, con ambiente de cuento.",
"why": "Plan de Múnich: primera opción para la niña el miércoles 9, porque está protegido del viento y tiene ambiente de cuento."
},
{
"id": "mittelalter",
"city": "munich",
"emoji": "🛡️",
"name": "Mercado Medieval · Wittelsbacherplatz",
"src": "plan",
"when": "Mié 9 · alternativa",
"wiki": "Wittelsbacherplatz",
"address": "Wittelsbacherplatz, 80333 München",
"dates": "20 nov – 23 dic 2026 (muenchen.travel)",
"hours": "Horario por confirmar",
"url": "https://www.muenchen.travel/artikel/maerkte-feste/weihnachtsmaerkte-in-muenchen",
"desc": "Artesanos, fuego y trajes de época.",
"why": "Plan de Múnich: alternativa a la Residenz el miércoles 9; más ruidoso y con más «show»."
},
{
"id": "tollwood",
"city": "munich",
"emoji": "🎪",
"name": "Tollwood Winter Festival",
"src": "plan",
"when": "Jue 10 · 17:30–20:00",
"wiki": "Theresienwiese",
"address": "Theresienwiese, 80339 München",
"dates": "24 nov – 23 dic 2026",
"hours": "Lun–vie desde las 14:00; sáb–dom desde las 11:00; cierra ~22:30–23:30 (oficial)",
"url": "https://www.tollwood.de/en/besucherinformationen/",
"desc": "Festival de invierno con carpas iluminadas, comida del mundo, artesanía y programa infantil.",
"why": "Plan de Múnich: tarde-noche del jueves 10 después del Deutsches Museum. Entrada libre salvo algunas carpas con espectáculo."
},
{
"id": "maerchen",
"city": "munich",
"emoji": "🎠",
"name": "Märchenbazar",
"src": "plan",
"when": "Vie 11 · desde 16:30",
"wiki": "Olympiapark, Munich",
"address": "Spiridon-Louis-Ring 100, 80809 München (Olympiapark Süd)",
"dates": "26 nov – 28 dic 2026",
"hours": "Vie 14:00–23:00 (oficial); cerrado 24 dic",
"url": "https://maerchenbazar.de/",
"desc": "Mercado familiar con carpas de circo, carrusel, cuentos y talleres.",
"why": "Plan de Múnich: cierre del viernes 11 tras BMW Welt y Olympiapark; «un final más entretenido para la niña que otro museo». Entrada libre."
}
];

// Shopping tiles (owner's light-fabric shopping list; verified against official store pages 2026-11-26 unless noted)
window.GUIDE_SHOPS = [
{
"id": "uniqlo-opera",
"city": "paris",
"emoji": "👕",
"prio": "4",
"name": "UNIQLO Opéra",
"when": "Dom 6 · junto a Galeries Lafayette",
"address": "17 Rue Scribe, 75009 Paris",
"hours": "Lun–sáb 10:00–20:00 · dom 11:00–20:00 (oficial)",
"url": "https://map.uniqlo.com/fr/fr/detail/10800502",
"look": "Camiseta 100% algodón Supima (€19,90). No confundir con la línea Uniqlo U, de algodón más grueso.",
"products": [
[
"Camiseta Supima",
"https://www.uniqlo.com/fr/fr/products/E455365-000/00"
]
],
"why": "Recomendación personal de compras (telas suaves y ligeras). Queda a pasos de Galeries Lafayette, en el plan del domingo 6, y abre el domingo."
},
{
"id": "hast",
"city": "paris",
"emoji": "👔",
"prio": "6",
"name": "HAST Montorgueil",
"when": "Dom 6 (14:30–18:30) o lun 7 · Sentier",
"address": "47 Rue d'Aboukir, 75002 Paris",
"hours": "Lun–sáb 11:00–19:30 · domingo especial 6 dic 14:30–18:30 (oficial)",
"url": "https://www.hastparis.com/pages/hast-montorgueil",
"look": "Camisa de popelina de algodón: pedir la tela más ligera y suave, corte clásico. Útil para la oficina.",
"products": [],
"why": "Recomendación personal de compras (telas suaves y ligeras). Camisero francés especializado. Normalmente cierra los domingos, pero abre el domingo 6 por Navidad; metro Sentier o Étienne Marcel, cerca de los Grands Boulevards."
},
{
"id": "uniqlo-rivoli",
"city": "paris",
"emoji": "👕",
"prio": "4",
"name": "UNIQLO Rivoli (La Samaritaine)",
"when": "Lun 7 · junto al Louvre",
"address": "67-73 Rue de Rivoli, 75001 Paris",
"hours": "Todos los días 10:00–20:00 (oficial)",
"url": "https://map.uniqlo.com/fr/fr/detail/10800527",
"look": "Camiseta 100% algodón Supima (€19,90).",
"products": [
[
"Camiseta Supima",
"https://www.uniqlo.com/fr/fr/products/E455365-000/00"
]
],
"why": "Recomendación personal de compras (telas suaves y ligeras). En el edificio renovado de La Samaritaine, entre Notre-Dame y el Louvre: encaja en el recorrido del lunes 7."
},
{
"id": "mango-rivoli",
"city": "paris",
"emoji": "🧥",
"prio": "5",
"name": "Mango · Rivoli",
"when": "Lun 7 · Hôtel de Ville (línea 1)",
"address": "82 Rue de Rivoli, 75004 Paris",
"hours": "Lun–vie 10:00–20:00 · sáb 10:00–21:00 · dom 11:00–20:00 (oficial)",
"url": "https://shop.mango.com/fr/fr/stores/paris/82-rue-de-rivoli-4eme-hotel-de-ville/10218",
"look": "Camisas casuales de lyocell tejido (Mango Man).",
"products": [],
"why": "Recomendación personal de compras (telas suaves y ligeras). Tiene sección de hombre; queda en la línea 1, cerca de Notre-Dame y el Barrio Latino."
},
{
"id": "calida",
"city": "munich",
"emoji": "🩲",
"prio": "2",
"name": "CALIDA · Rindermarkt",
"when": "Jue 10 · junto a Marienplatz y Viktualienmarkt",
"address": "Rindermarkt 1, 80331 München",
"hours": "Lun–jue 10:00–18:30 · vie 10:00–20:00 · sáb 10:00–18:00 · dom cerrado (listado no oficial, por confirmar)",
"url": "https://www.calida.com/de-de/storefinder",
"look": "Balanced Day (TENCEL Modal y SeaCell: tacto sedoso) y Natural Cooling (TENCEL Lyocell): ropa interior y camisetas ligeras. Tocar ambas.",
"products": [
[
"Balanced Day · slip",
"https://www.calida.com/en-de/p/slip-p-22985/"
],
[
"Natural Cooling · camiseta sin mangas",
"https://www.calida.com/de-de/p/tank-top-p-12446/"
],
[
"Colección hombre",
"https://www.calida.com/de-de/cms/herren-basic-kollektion/"
]
],
"why": "Recomendación personal de compras (telas suaves y ligeras). Primera parada sugerida en Múnich: Balanced Day es de lo más cercano a la recomendación de MicroModal. Parada prevista el jueves 10 por la tarde, entre Marienplatz y Viktualienmarkt."
},
{
"id": "iuman",
"city": "milan",
"emoji": "⭐",
"prio": "1 y 3",
"name": "IUMAN Intimissimi Uomo",
"when": "Centro · Galleria Pattari (Duomo)",
"address": "Galleria Pattari 2, 20122 Milano",
"hours": "Todos los días 10:00–20:30 (oficial)",
"url": "https://www.intimissimi.com/it/negozi/lombardia/milano/milano_galleria_pattari_2/IQ54.html",
"look": "1) Camiseta Soft Silk (81% modal, 14% seda; €35,90). 2) Extrafine Superior Cotton: en el sitio italiano aparece como «T-Shirt in 100% Cotone Superior»; preguntar por ambos nombres. 3) Pima: la versión italiana es Pima elástica (93% algodón, 7% elastano), no 100%.",
"products": [
[
"Soft Silk",
"https://www.intimissimi.com/it/product/t-shirt_in_soft_silk-CMU23A.html"
],
[
"100% Cotone Superior",
"https://www.intimissimi.com/it/product/t-shirt_in_100_cotone_superior-CMU12G.html"
],
[
"Cotone Pima",
"https://www.intimissimi.com/it/product/t-shirt_in_cotone_pima_elasticizzato-CMU12A.html"
]
],
"why": "Recomendación personal de compras (telas suaves y ligeras). La tienda más prometedora del viaje para comparar telas suaves: algodón extrafino (tacto de camiseta gastada) contra modal y seda (tacto liso y sedoso)."
},
{
"id": "uniqlo-cordusio",
"city": "milan",
"emoji": "👕",
"prio": "4",
"name": "UNIQLO Cordusio",
"when": "Centro · Piazza Cordusio",
"address": "Via Cordusio 2, 20123 Milano",
"hours": "Lun–jue 10:00–20:00 · vie–sáb 10:00–21:00 · dom 10:00–20:00 (oficial)",
"url": "https://map.uniqlo.com/it/it/detail/12500801",
"look": "Camiseta 100% algodón Supima.",
"products": [
[
"Camiseta Supima (Francia, referencia)",
"https://www.uniqlo.com/fr/fr/products/E455365-000/00"
]
],
"why": "Recomendación personal de compras (telas suaves y ligeras). Tienda insignia; alternativa si no se compró en París. A pocos minutos de Cadorna."
},
{
"id": "mango-milano",
"city": "milan",
"emoji": "🧥",
"prio": "5",
"name": "Mango · Galleria del Corso",
"when": "Centro · San Babila",
"address": "Galleria del Corso 2, 20122 Milano",
"hours": "Todos los días 10:00–21:00 (oficial)",
"url": "https://shop.mango.com/it/it/stores/milano/galleria-del-corso-2/11851",
"look": "Camisas casuales de lyocell tejido (Mango Man).",
"products": [],
"why": "Recomendación personal de compras (telas suaves y ligeras). Tiene sección de hombre; alternativa a la tienda de París."
},
{
"id": "boggi",
"city": "milan",
"emoji": "👔",
"prio": "6",
"name": "Casa Boggi",
"when": "Centro · San Babila",
"address": "Via Durini 28, 20122 Milano",
"hours": "Lun–sáb 10:00–20:00 · dom 10:30–20:00 (oficial)",
"url": "https://www.boggi.com/it_IT/storedetails?country=IT&id=1050&store=milano-via-durini%2C-28",
"look": "Camisas de vestir de popelina de algodón fino.",
"products": [],
"why": "Recomendación personal de compras (telas suaves y ligeras). Alternativa italiana a HAST para camisas de oficina."
}
];
