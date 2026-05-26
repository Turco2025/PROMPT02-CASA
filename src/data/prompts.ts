export interface Prompt {
  id: string;
  stage: number;
  stageName: string;
  title: string;
  description: string;
  notes: {
    es: string;
    en: string;
    pt: string;
  };
  es: string;
  en: string;
  pt: string;
}

export const promptsData: Prompt[] = [
  // ETAPA 1
  {
    id: "3.1",
    stage: 1,
    stageName: "Etapa 1: Fotos Estáticas (Base)",
    title: "Prompt para Foto Estática (Imagen Base)",
    description: "Cria a foto aérea inicial em alta altitude do terreno baldio retangular, servindo como base para todo o fluxo de trabalho.",
    notes: {
      es: "Sujeto principal: terreno baldío rectangular. Sin muros ni cercas.",
      en: "Main subject: rectangular vacant lot. No walls or fences.",
      pt: "Sujeito principal: terreno baldio retangular. Sem muros ou cercas."
    },
    es: `Vista aérea cinematográfica con dron desde gran altura, utilizando las fotos de referencia adjuntas como guía estructural obligatoria. El sujeto principal es el terreno baldío rectangular. INSTRUCCIÓN CRÍTICA: Mantener la estructura exacta de la calle, la geometría del camino y la topografía real de las imágenes. No alterar curvas ni trazados viales. DETALLE DEL TERRENO: El lote está completamente abierto, SIN muros perimetrales ni cercas. Los límites son naturales. El vecindario y las casas colindantes deben coincidir perfectamente con la disposición espacial de las fotos. Luz de día brillante, reconstrucción espacial de alta fidelidad, resolución 8k, estilo fotorrealista.`,
    en: `Cinematic ultra-wide-angle aerial drone view from a high altitude, using the attached reference photos as the mandatory structural and visual guide. The main subject is the large, rectangular vacant lot. CRITICAL INSTRUCTION: Maintain the exact street structure, road geometry, and topography as seen in the uploaded reference images. Do not alter the curves or layout of the surrounding roads. LOT DETAIL: The lot is completely open with NO perimeter walls or fences. Boundaries are natural. The background neighborhood and neighboring houses must perfectly match the topography and spatial arrangement of the reference images. Bright daylight, high-fidelity spatial reconstruction, 8k resolution, photorealistic style.`,
    pt: `Vista aérea cinematográfica com drone de grande altitude, utilizando as fotos de referência anexadas como guia estrutural obrigatório. O sujeito principal é o terreno baldio retangular. INSTRUÇÃO CRÍTICA: Manter a estrutura exata da rua, a geometria do caminho e a topografia real das imagens. Não alterar curvas ou traçados de vias. DETALHE DO TERRENO: O lote está completamente aberto, SEM muros perimetrais ou cercas. Os limites são naturais. O bairro e as casas vizinhas devem coincidir perfeitamente com a disposição espacial das fotos. Luz solar brilhante, reconstrução espacial de alta fidelidade, resolução 8k, estilo fotorrealista.`
  },
  {
    id: "3.2",
    stage: 1,
    stageName: "Etapa 1: Fotos Estáticas (Base)",
    title: "Prompt para Foto con Medidas (Medium Shot)",
    description: "Cria uma foto aérea de média altitude, adicionando marcações digitais 3D flutuantes com as dimensões do lote (13m e 10m).",
    notes: {
      es: "Texto 3D flotante '13 m' y '10 m'. Letras blancas con brillo cian.",
      en: "3D floating text '13 m' and '10 m'. White letters with cyan glow.",
      pt: "Texto 3D flutuante '13 m' e '10 m'. Letras brancas com brilho ciano."
    },
    es: `Vista aérea a media altura, descendiendo la cámara significativamente respecto a la toma anterior para un encuadre más cercano y detallado del lote. Utilizar la imagen generada previamente como referencia absoluta. Añadir etiquetas digitales 3D flotantes en estilo de realidad aumentada (AR). Un texto digital nítido que dice '13 m' flotando sobre el lindero frontal y '10 m' flotando sobre el lindero lateral. Las letras deben ser blancas con un brillo cian tecnológico, alineadas con la perspectiva del suelo. La calle y la topografía deben permanecer 100% idénticos a la foto original.`,
    en: `Medium-altitude aerial shot, lowering the camera significantly from the previous view for a closer, more detailed framing of the lot. Use the previously generated image as the absolute reference. Add 3D floating digital labels in Augmented Reality (AR) style. Sharp digital text saying '13 m' floating above the front boundary and '10 m' floating above the side boundary. Letters should be white with a technological cyan glow, aligned with the ground's perspective. The street and topography must remain 100% identical to the original photo.`,
    pt: `Vista aérea de média altitude, descendo a câmera significativamente em relação à tomada anterior para um enquadramento mais próximo e detalhado do lote. Utilizar a imagem gerada anteriormente como referência absoluta. Adicionar etiquetas digitais 3D flutuantes em estilo de realidade aumentada (AR). Um texto digital nítido dizendo '13 m' flutuando sobre o limite frontal e '10 m' flutuando sobre o limite lateral. As letras devem ser brancas com um brilho ciano tecnológico, alinhadas com a perspectiva do solo. A rua e a topografia devem permanecer 100% idênticas à foto original.`
  },
  {
    id: "3.3",
    stage: 1,
    stageName: "Etapa 1: Fotos Estáticas (Base)",
    title: "Prompt para Foto Cenital con Área",
    description: "Cria uma vista de topo (nadir/zenithal) perfeitamente vertical, adicionando o texto 3D flutuante de '130 m²' no centro.",
    notes: {
      es: "Vista top-down de 90 grados. Texto digital '130 m²' plano al suelo.",
      en: "90-degree top-down view. Digital text '130 m²' flat to the ground.",
      pt: "Vista top-down de 90 graus. Texto digital '130 m²' plano ao solo."
    },
    es: `Vista cenital (top-down) completamente perpendicular al suelo, centrando el terreno baldío en el encuadre. Utilizar la imagen de referencia para mantener la topografía y la calle idénticas. Añadir un número digital 3D flotante en el centro del terreno que diga '130 m²'. El texto debe tener un estilo de realidad aumentada (AR), color blanco con un resplandor tecnológico suave, posicionado de forma plana siguiendo la superficie del lote, resolución 8k, estilo fotorrealista.`,
    en: `Top-down zenith view, perfectly perpendicular to the ground, centering the vacant lot in the frame. Use the reference image to keep the topography and street identical. Add a floating 3D digital number in the center of the lot saying '130 m²'. The text should have an Augmented Reality (AR) style, white color with a soft technological glow, positioned flat following the lot's surface. 8k resolution, photorealistic style.`,
    pt: `Vista zenital (top-down) completamente perpendicular ao solo, centralizando o terreno baldio no enquadramento. Utilizar a imagem de referência para manter a topografia e a rua idênticas. Adicionar um número digital 3D flutuante no centro do terreno que diga '130 m²'. O texto deve ter um estilo de realidade aumentada (AR), cor branca com um brilho tecnológico suave, posicionado de forma plana seguindo a superfície do lote, resolução 8k, estilo fotorrealista.`
  },

  // ETAPA 2
  {
    id: "4.1",
    stage: 2,
    stageName: "Etapa 2: Transformación Arquitectónica",
    title: "Prompt para Foto de Fachada CASA",
    description: "Transforma o terreno em uma luxuosa casa moderna de 3 pavimentos com grandes ventanais, madeira e concreto polido.",
    notes: {
      es: "Casa moderna de 3 pisos, ventanales de piso a techo, terrazas, jardín frontal.",
      en: "Modern 3-story house, floor-to-ceiling windows, terraces, front garden.",
      pt: "Casa moderna de 3 andares, janelas do piso ao teto, terraços, jardim frontal."
    },
    es: `Transformación arquitectónica fotorrealista basada en la imagen de referencia de la fachada del terreno. El terreno baldío ha sido limpiado y reemplazado por una impresionante casa moderna de lujo de tres pisos. El diseño includes grandes ventanales de piso a techo, terrazas con barandales de vidrio, acabados en madera cálida y concreto pulido, y un jardín frontal paisajista. INSTRUCCIÓN CRÍTICA: La nueva casa debe estar perfectamente integrada en la perspectiva, ángulo de cámara y condiciones de iluminación exactas de la foto original de la calle. El pavimento, la acera, el cielo y todas las estructuras vecinas deben permanecer 100% idénticos a la imagen de referencia.`,
    en: `Photorealistic architectural transformation based on the reference street view image of the lot. The vacant land is cleared and replaced by a stunning modern three-story luxury house. Design features large floor-to-ceiling windows, terraces with glass railings, warm wood and polished concrete finishes, and a landscaped front garden. CRITICAL INSTRUCTION: The new house must be perfectly integrated into the exact perspective, camera angle, and lighting conditions of the original street photo. The pavement, sidewalk, sky, and all neighboring structures must remain 100% identical to the reference image.`,
    pt: `Transformação arquitetônica fotorrealista baseada na imagem de referência da fachada do terreno. O terreno baldio foi limpo e substituído por uma impressionante casa moderna de luxo de três andares. O design inclui grandes janelas do piso ao teto, terraços com guarda-corpos de vidro, acabamentos em madeira quente e concreto polido, e um jardim frontal paisagístico. INSTRUÇÃO CRÍTICA: A nova casa deve estar perfeitamente integrada na perspectiva, no ângulo da câmera e nas condições exatas de iluminação da foto original da rua. O pavimento, a calçada, o céu e todas as estruturas vizinhas devem permanecer 100% idênticos à imagem de referência.`
  },
  {
    id: "4.2",
    stage: 2,
    stageName: "Etapa 2: Transformación Arquitectónica",
    title: "Prompt para Foto de Fachada (DEPARTAMENTOS)",
    description: "Transforma o terreno em um edifício residencial contemporâneo de 7 andares com varandas de vidro e detalhes em pedra clara.",
    notes: {
      es: "Edificio de 7 pisos, balcones de cristal, fachada de piedra y metal.",
      en: "7-story building, glass balconies, stone and metal facade.",
      pt: "Edifício de 7 andares, varandas de vidro, fachada de pedra e metal."
    },
    es: `Transformación arquitectónica fotorrealista basada en la imagen de referencia de la fachada del terreno. El terreno baldío ha sido reemplazado por un edificio moderno de multidepartamentos de 7 pisos. El diseño arquitectónico cuenta con balcones de cristal en cada nivel, una fachada contemporánea con acabados de piedra clara y paneles metálicos, y grandes ventanales. INSTRUCCIÓN CRÍTICA: El edificio debe respetar la escala de 7 pisos de altura e integrarse perfectamente en la perspectiva, ángulo de cámara y luz de la foto original. La calle, aceras y casas vecinas deben permanecer 100% idénticos, sin alteraciones.`,
    en: `Photorealistic architectural transformation based on the reference street view image of the lot. The vacant land is replaced by a modern 7-story multi-apartment building. The architectural design features glass balconies on each level, a contemporary facade with light stone finishes and metallic panels, and large windows. CRITICAL INSTRUCTION: The building must respect the 7-story scale and be perfectly integrated into the exact perspective, camera angle, and lighting of the original photo. The street, sidewalks, and neighboring houses must remain 100% identical, without any alterations.`,
    pt: `Transformação arquitetônica fotorrealista baseada na imagem de referência da fachada do terreno. O terreno baldio foi substituído por um edifício moderno de apartamentos de 7 andares. O projeto arquitetônico conta com varandas de vidro em cada nível, uma fachada contemporânea com acabamentos de pedra clara e painéis metálicos, e grandes janelas. INSTRUÇÃO CRÍTICA: O edifício deve respeitar a escala de 7 andares de altura e integrar-se perfeitamente na perspectiva, ângulo de câmera e luz da foto original. A rua, as calçadas e as casas vizinhas devem permanecer 100% idênticas, sem alterações.`
  },
  {
    id: "4.3",
    stage: 2,
    stageName: "Etapa 2: Transformación Arquitectónica",
    title: "Prompt para Foto de Clínica Médica",
    description: "Transforma o terreno em uma clínica médica moderna de 5 andares, com fachada de vidro estrutural e uma ambulância estacionada.",
    notes: {
      es: "Clínica de 5 pisos con letrero 'CLÍNICA' y ambulancia con texto 'AMBULANCIA'.",
      en: "5-story clinic with 'CLÍNICA' sign and ambulance with 'AMBULANCIA' text.",
      pt: "Clínica de 5 andares com letreiro 'CLÍNICA' e ambulância com texto 'AMBULANCIA'."
    },
    es: `Transformación arquitectónica fotorrealista del terreno en una clínica médica moderna de 5 pisos. El diseño presenta una fachada de vidrio estructural nítida, paneles blancos de aluminio y una entrada de emergencias bien iluminada. En la parte superior del edificio hay un letrero elegante que dice 'CLÍNICA'. Estacionada frente a la entrada, dentro de los límites del terreno, hay una ambulancia moderna con el texto 'AMBULANCIA' claramente visible en los laterales. INSTRUCCIÓN CRÍTICA: Mantener el ángulo de cámara, la calle, la topografía y las casas vecinas de la foto de referencia 100% intactas. Todos los textos en el edificio y el vehículo deben estar en español. Luz de día clara y profesional.`,
    en: `Photorealistic architectural transformation of the lot into a modern 5-story medical clinic. The design features a sharp structural glass facade, white aluminum panels, and a well-lit emergency entrance. At the top of the building, there is an elegant sign that says 'CLÍNICA'. Parked in front of the entrance, within the lot boundaries, there is a modern ambulance with the text 'AMBULANCIA' clearly visible on its sides. CRITICAL INSTRUCTION: Keep the camera angle, street, topography, and neighboring houses from the reference photo 100% intact. All text on the building and the vehicle must be in Spanish. Clear and professional daylight.`,
    pt: `Transformação arquitetônica fotorrealista do terreno em uma clínica médica moderna de 5 andares. O design apresenta uma fachada de vidro estrutural nítida, painéis brancos de alumínio e uma entrada de emergência bem iluminada. No topo do edifício há um letreiro elegante que diz 'CLÍNICA'. Estacionada em frente à entrada, dentro dos limites do terreno, há uma ambulância moderna com o texto 'AMBULANCIA' claramente visível nas laterais. INSTRUÇÃO CRÍTICA: Manter o ângulo da câmera, a rua, a topografia e as casas vizinhas da foto de referência 100% intactas. Todos os textos no edifício e no veículo devem estar em espanhol. Luz do dia clara e profissional.`
  },

  // ETAPA 3
  {
    id: "5.1",
    stage: 3,
    stageName: "Etapa 3: Fachada Principal e Interiores",
    title: "Prompt para Fachada Principal (Vista Frontal)",
    description: "Gera uma foto frontal detalhada e nítida ao nível da rua focada na fachada principal e detalhes de acabamento da casa.",
    notes: {
      es: "Toma frontal a nivel de calle. Entrada principal, ventanas y revestimientos.",
      en: "Frontal shot at street level. Main entrance, windows, and cladding.",
      pt: "Tomada frontal ao nível da rua. Entrada principal, janelas e revestimentos."
    },
    es: `Fotografía arquitectónica de alta resolución, toma frontal directa de la fachada principal de la casa. Utilizar la imagen de referencia subida como modelo exacto del diseño, materiales y detalles de la fachada. La cámara está a nivel de calle, centrada, mostrando la entrada principal, ventanas y revestimientos de la casa en su totalidad. Luz de día nítida y natural, cielo despejado, enfoque perfecto en toda la estructura. Estilo fotorrealista profesional.`,
    en: `High-resolution architectural photography, direct frontal shot of the main facade of the house. Use the uploaded reference image as the exact model for the design, materials, and details of the facade. The camera is at street level, centered, showing the main entrance, windows, and cladding of the house in its entirety. Sharp and natural daylight, clear sky, perfect focus on the entire structure. Professional photorealistic style.`,
    pt: `Fotografia arquitetônica de alta resolução, tomada frontal direta da fachada principal da casa. Utilizar a imagem de referência enviada como modelo exato do design, materiais e detalhes da fachada. A câmera está no nível da rua, centralizada, mostrando a entrada principal, janelas e revestimentos da casa em sua totalidade. Luz do dia nítida e natural, céu limpo, foco perfeito em toda a estrutura. Estilo fotorrealista profissional.`
  },
  {
    id: "5.2",
    stage: 3,
    stageName: "Etapa 3: Fachada Principal e Interiores",
    title: "Prompt para Foto de Interior",
    description: "Cria uma foto interna olhando a partir do hall de entrada para a sala de estar/jantar. Iluminação por claraboia.",
    notes: {
      es: "Sin ventanas laterales. Iluminación por tragaluces. Suelo gris, detalles en shihuahuaco.",
      en: "No side windows. Light from skylights. Gray floors, shihuahuaco wood accents.",
      pt: "Sem janelas laterais. Iluminação por claraboias. Piso cinza, detalhes em shihuahuaco."
    },
    es: `Fotografía de diseño de interiores profesional, capturada desde el umbral de la puerta principal mirando hacia el interior. El diseño es moderno y funcional, adaptado al contexto urbano de Perú. INSTRUCCIÓN CRÍTICA: La pared de ingreso es sólida y NO tiene ventanas debido a la proximidad de la casa vecina. La iluminación proviene de tragaluces cenitales o patios interiores. Suelos de porcelanato gris mate, paredes blancas nítidas con detalles de madera clara (shihuahuaco). El espacio fluye hacia una sala y comedor integrados con mobiliario contemporáneo elegante pero sobrio. Atmósfera acogedora, nítida y realista. Resolución 8k, fotorrealista.`,
    en: `Professional interior design photography, captured from the main entrance threshold looking inside. The design is modern and functional, adapted to the Peruvian urban context. CRITICAL INSTRUCTION: The entrance wall is solid and has NO windows due to the proximity of the neighboring house. Natural light comes from skylights or internal patios. Matte gray porcelain floors, crisp white walls with light wood (shihuahuaco) accents. The space flows into an integrated living and dining area with elegant yet understated contemporary furniture. Cozy, sharp, and realistic atmosphere. 8k resolution, photorealistic.`,
    pt: `Fotografia de design de interiores profissional, capturada a partir da soleira da porta principal olhando para o interior. O design é moderno e funcional, adaptado ao contexto urbano do Peru. INSTRUÇÃO CRÍTICA: A parede de entrada é sólida e NÃO tem janelas devido à proximidade da casa vizinha. A iluminação provém de claraboias ou pátios internos. Pisos de porcelanato cinza fosco, paredes brancas nítidas com detalhes de madeira clara (shihuahuaco). O espaço flui para uma sala de estar e de jantar integradas com mobiliário contemporâneo elegante mas sóbrio. Atmosfera acolhedora, nítida e realista. Resolução 8k, fotorrealista.`
  },
  {
    id: "5.3",
    stage: 3,
    stageName: "Etapa 3: Fachada Principal e Interiores",
    title: "Prompt para Foto de Cocina",
    description: "Gera a foto de uma cozinha moderna e integrada, com armários cinza, bancadas brancas e uma ilha funcional.",
    notes: {
      es: "Cocina estilo peruano. Armarios gris humo, encimeras de cuarzo blanco, electrodomésticos empotrados.",
      en: "Peruvian style kitchen. Smoke gray cabinets, white quartz countertops, built-in appliances.",
      pt: "Cozinha estilo peruano. Armários cinza grafite, bancadas de quartzo branco, eletrodomésticos embutidos."
    },
    es: `Fotografía profesional de una cocina moderna de estilo peruano contemporáneo. Diseño minimalista con muebles altos y bajos en acabado de melamina gris humo y textura de madera clara. Encimeras de cuarzo blanco brillante con una isla central funcional. INSTRUCCIÓN CRÍTICA: Al ser una casa con colindancias cerradas, la luz entra a través de un tragaluz moderno o un pequeño patio interior lateral con plantas. Electrodomésticos empotrados de acero inoxidable (encimera de inducción, horno y campana decorativa). Ambiente limpio, ordenado y luminoso. Resolución 8k, fotorrealista.`,
    en: `Professional photography of a modern contemporary Peruvian style kitchen. Minimalist design with high and low cabinets in smoke gray melamine and light wood texture. Shiny white quartz countertops with a functional center island. CRITICAL INSTRUCTION: Since the house has shared boundaries, light comes through a modern skylight or a small lateral interior patio with plants. Stainless steel built-in appliances (induction cooktop, oven, and decorative hood). Clean, tidy, and bright atmosphere. 8k resolution, photorealistic.`,
    pt: `Fotografia profissional de uma cozinha moderna de estilo peruano contemporâneo. Design minimalista com armários altos e baixos com acabamento em melamina cinza grafite e textura de madeira clara. Bancadas de quartzo branco brilhante com uma ilha central funcional. INSTRUÇÃO CRÍTICA: Sendo uma casa com divisas fechadas, a luz entra através de uma claraboia moderna ou de um pequeno pátio interno lateral com plantas. Eletrodomésticos embutidos de aço inoxidável (cooktop de indução, forno e coifa decorativa). Ambiente limpo, ordenado e luminoso. Resolução 8k, fotorrealista.`
  },
  {
    id: "5.4",
    stage: 3,
    stageName: "Etapa 3: Fachada Principal e Interiores",
    title: "Prompt para Foto de Estudio",
    description: "Cria uma imagem de um escritório moderno com mesa de madeira clara e iluminação indireta, integrado com um pequeno pátio Zen.",
    notes: {
      es: "Escritorio minimalista, estanterías LED. Sin ventanas laterales. Tragaluz y patio Zen.",
      en: "Minimalist desk, LED shelves. No side windows. Skylight and Zen patio.",
      pt: "Mesa minimalista, estantes com LED. Sem janelas laterais. Claraboia e pátio Zen."
    },
    es: `Fotografía profesional de un cuarto de estudio u oficina en casa de diseño moderno. Cuenta con un escritorio minimalista de madera clara y una silla ergonómica de alta gama. Estanterías empotradas con iluminación LED indirecta. INSTRUCCIÓN CRÍTICA: No hay ventanas laterales debido a la casa vecina; la habitación se ilumina mediante un gran tragaluz (skylight) en el techo y una mampara de vidrio que da a un pequeño patio Zen interior. Ambiente tranquilo, techos altos, colores neutros y plantas decorativas. Resolución 8k, fotorrealista.`,
    en: `Professional photography of a modern home office/study room. It features a minimalist light wood desk and a high-end ergonomic chair. Built-in bookshelves with indirect LED lighting. CRITICAL INSTRUCTION: There are no side windows due to the neighboring house; the room is lit by a large skylight on the ceiling and a glass partition leading to a small interior Zen patio. Quiet atmosphere, high ceilings, neutral colors, and decorative plants. 8k resolution, photorealistic.`,
    pt: `Fotografia profissional de um escritório ou sala de estudos em casa com design moderno. Conta com uma mesa minimalista de madeira clara e uma cadeira ergonômica de alto padrão. Estantes embutidas com iluminação LED indireta. INSTRUÇÃO CRÍTICA: Não há janelas laterais devido à casa vizinha; o ambiente é iluminado por uma grande claraboia no teto e uma divisória de vidro que se abre para um pequeno pátio Zen interno. Ambiente tranquilo, pé-direito alto, cores neutras e plantas decorativas. Resolução 8k, fotorrealista.`
  },

  // ETAPA 4
  {
    id: "6.1",
    stage: 4,
    stageName: "Etapa 4: Prompts de Animación (Video IA)",
    title: "Escena 1: Escaneo de Perímetro + Números",
    description: "Vídeo de 6 segundos onde uma luz estilo laser desenha o perímetro do terreno e surgem as medidas digitais flutuando.",
    notes: {
      es: "Cámara estática. Escaneo láser de 3 segundos, luego emergen números con brillo.",
      en: "Static camera. 3-second laser scan, then glowing numbers emerge.",
      pt: "Câmera estática. Escaneamento laser de 3 segundos, depois surgem os números com brilho."
    },
    es: `FRAME INICIAL: Toma aérea del terreno baldío limpio y despejado, sin textos ni elementos gráficos.
FRAME FINAL: La misma toma aérea con el perímetro del terreno resaltado por líneas de luz cian y los números digitales 3D '10 m' y '13 m' flotando sobre los linderos.
Instrucción de movimiento: Cámara estática. Durante los primeros 3 segundos, unas líneas de luz brillante (estilo láser) recorren el suelo dibujando el perímetro exacto del terreno. Una vez cerrado el rectángulo, los números '10 m' y '13 m' aparecen emergiendo de las líneas con un efecto de brillo tecnológico. El video termina con el perímetro y las medidas brillando sutilmente. Duración: 6 segundos.`,
    en: `INITIAL FRAME: Aerial shot of the clean, vacant lot with no text or graphic elements.
FINAL FRAME: The same aerial shot with the lot’s perimeter highlighted by cyan glowing lines and 3D digital numbers '10 m' and '13 m' floating over the boundaries.
Motion Instruction: Static camera. During the first 3 seconds, glowing laser lines draw the exact perimeter of the lot on the ground. Once the rectangle is closed, the numbers '10 m' and '13 m' emerge from the lines with a technological glow effect. The video ends with the perimeter and measurements glowing subtly. Duration: 6 seconds.`,
    pt: `FRAME INICIAL: Vista aérea do terreno baldio limpo e desobstruído, sem textos ou elementos gráficos.
FRAME FINAL: A mesma vista aérea com o perímetro do terreno destacado por linhas de luz ciano e os números digitais 3D '10 m' e '13 m' flutuando sobre as divisas.
Instrução de movimento: Câmera estática. Durante os primeiros 3 segundos, linhas de luz brilhante (estilo laser) percorrem o chão desenhando o perímetro exato do terreno. Assim que o retângulo se fecha, os números '10 m' e '13 m' aparecem emergindo das linhas com um efeito de brilho tecnológico. O vídeo termina com o perímetro e as medidas brilhando sutilmente. Duração: 6 segundos.`
  },
  {
    id: "6.2",
    stage: 4,
    stageName: "Etapa 4: Prompts de Animación (Video IA)",
    title: "Escena 2: Superficie Total (Aparición de Área)",
    description: "Vídeo onde as linhas de contorno desaparecem e o texto '130 m²' brota do solo com efeito de partículas.",
    notes: {
      es: "Cámara estática. El perímetro se desvanece y brota texto '130 m²' del suelo.",
      en: "Static camera. Perimeter fades and '130 m²' text sprouts from ground.",
      pt: "Câmera estática. O perímetro desaparece e brota o texto '130 m²' do solo."
    },
    es: `FRAME INICIAL: Vista cenital (top-down) del terreno con el perímetro y las medidas ('10 m', '13 m') brillando sutilmente.
FRAME FINAL: La misma toma cenital donde el perímetro ha desaparecido y aparece el número '130 m²' flotando en el centro del terreno.
Instrucción de movimiento: Cámara estática. En los primeros 2 segundos, las líneas y números del perímetro se desvanecen. Inmediatamente después, el texto '130 m²' comienza a emerger desde el centro de la tierra, como si brotara del suelo con un efecto de partículas, hasta quedar flotando.`,
    en: `INITIAL FRAME: Top-down zenith view of the lot with the perimeter and measurements ('10 m', '13 m') glowing subtly.
FINAL FRAME: The same zenith shot where the perimeter has disappeared, and now the number '130 m²' appears floating in the center of the lot.
Motion Instruction: Static camera. In the first 2 seconds, the perimeter lines and numbers fade out. Immediately after, the '130 m²' text begins to emerge from the center of the earth, as if sprouting from the ground with a particle effect, until it is floating.`,
    pt: `FRAME INICIAL: Vista zenital (top-down) do terreno com o perímetro e as medidas ('10 m', '13 m') brilhando sutilmente.
FRAME FINAL: A mesma vista zenital onde o perímetro desapareceu e aparece o número '130 m²' flutuando no centro do terreno.
Instrução de movimento: Cârema estática. Nos primeiros 2 segundos, as linhas e números do perímetro desaparecem. Imediatamente depois, o texto '130 m²' começa a emerger do centro da terra, como se brotasse do solo com um efeito de partículas, até ficar flutuando.`
  },
  {
    id: "6.3",
    stage: 4,
    stageName: "Etapa 4: Prompts de Animación (Video IA)",
    title: "Escena 3: Transición de Cámara (Descenso Directo)",
    description: "Descida rápida e fluida de câmera (drone dive) de 90° até o nível da rua, alinhando com a foto frontal do terreno.",
    notes: {
      es: "Descenso vertical directo de 90 grados a perspectiva frontal de la calle. Duración: 6s.",
      en: "Direct 90-degree vertical descent to frontal street perspective. Duration: 6s.",
      pt: "Descida vertical direta de 90 graus para a perspectiva frontal da rua. Duração: 6s."
    },
    es: `FRAME INICIAL: Vista cenital (top-down) del terreno con el número '130 m²' flotando en el centro.
FRAME FINAL: Foto del terreno baldío real visto desde la calle (perspectiva frontal a nivel de acera), manteniendo la vegetación y el entorno original.
Instrucción de movimiento: La cámara realiza un descenso vertical directo y fluido (drone dive). No hay rotación horizontal ni desplazamiento lateral. El ángulo de la cámara cambia suavemente de 90 grados (cenital) a una perspectiva frontal de calle mientras baja. El número '130 m²' se desvanece al inicio del descenso. El trayecto es una línea recta hacia abajo hasta encajar perfectamente con la foto final. Duración: 6 segundos.`,
    en: `INITIAL FRAME: Top-down zenith view of the lot with the number '130 m²' floating in the center.
FINAL FRAME: Photo of the real vacant lot seen from the street (frontal perspective at sidewalk level), keeping original vegetation and surroundings.
Motion Instruction: The camera performs a direct and smooth vertical descent (drone dive). There is no horizontal rotation or lateral displacement. The camera angle transitions smoothly from 90 degrees (zenith) to a frontal street perspective as it lowers. The '130 m²' number fades out at the start of the descent. The path is a straight line downwards until it perfectly matches the final street-level photo. Duration: 6 seconds.`,
    pt: `FRAME INICIAL: Vista zenital (top-down) do terreno com o número '130 m²' flutuando no centro.
FRAME FINAL: Foto do terreno baldio real visto da rua (perspectiva frontal ao nível da calçada), mantendo a vegetação e o entorno originais.
Instrução de movimento: A câmera realiza um declive vertical direto e fluido (drone dive). Não há rotação horizontal nem deslocamento lateral. O ângulo da câmera muda suavemente de 90 graus (zenital) para uma perspectiva frontal de rua enquanto desce. O número '130 m²' desaparece no início da descida. O trajeto é uma linha reta para baixo até se encaixar perfeitamente com a foto final. Duração: 6 segundos.`
  },
  {
    id: "6.4",
    stage: 4,
    stageName: "Etapa 4: Prompts de Animación (Video IA)",
    title: "Escena 4: Gran Construcción (Construcción Dinámica)",
    description: "Construção acelerada e dinâmica andar por andar (step-by-step) do edifício de 7 andares no terreno.",
    notes: {
      es: "Cámara estática al nivel de la calle. Construcción acelerada piso por piso.",
      en: "Static camera at street level. Fast step-by-step construction floor by floor.",
      pt: "Câmera estática no nível da rua. Construção acelerada andar por andar."
    },
    es: `FRAME INICIAL: Foto del terreno baldío real visto desde la calle.
FRAME FINAL: Foto del edificio de multidepartamentos de 7 pisos terminado y moderno en la misma ubicación.
Instrucción de movimiento: Cámara estática a nivel de calle. Durante los 6 segundos, el edificio se construye de forma dinámica y acelerada piso por piso (step-by-step construction). Se ve cómo emergen las estructuras, paredes y cristales de los 7 niveles secuencialmente hasta completar la obra. Todo el entorno vecino y la calle permanecen 100% idénticos.`,
    en: `INITIAL FRAME: Photo of the real vacant lot seen from the street.
FINAL FRAME: Photo of the finished and modern 7-story multi-apartment building at the same location.
Motion Instruction: Static camera at street level. During the 6 seconds, the building is constructed dynamically and rapidly floor by floor (step-by-step construction). Structures, walls, and glass of the 7 levels emerge sequentially until the work is complete. All neighboring surroundings and the street remain 100% identical.`,
    pt: `FRAME INICIAL: Foto do terreno baldio real visto da rua.
FRAME FINAL: Foto do edifício de apartamentos de 7 andares finalizado e moderno no mesmo local.
Instrução de movimento: Câmera estática no nível da rua. Durante os 6 segundos, o edifício é construído de forma dinâmica e acelerada andar por andar (construção passo a passo). Vê-se como emergem as estruturas, paredes e vidros dos 7 níveis sequencialmente até concluir a obra. Todo o entorno vizinho e a rua permanecem 100% idênticos.`
  },
  {
    id: "6.5",
    stage: 4,
    stageName: "Etapa 4: Prompts de Animación (Video IA)",
    title: "Escena 5: Acercamiento (De la Calle a la Fachada)",
    description: "Aproximação suave (Dolly In / Push In) em direção à fachada da casa de 3 andares, tornando texturas mais nítidas.",
    notes: {
      es: "Movimiento de avance (Dolly In / Push In). Transición fluida a plano detalle.",
      en: "Forward movement (Dolly In / Push In). Smooth transition to close-up.",
      pt: "Movimento de aproximação (Dolly In / Push In). Transição fluida para plano detalhe."
    },
    es: `FRAME INICIAL: Foto de la casa moderna de 3 pisos vista desde la calle (TERRENO CASA.jpg).
FRAME FINAL: Foto de la fachada de la casa en plano frontal directo y detallado (CASA VISTA FRONTAL.jpg).
Instrucción de movimiento: La cámara realiza un movimiento de avance suave y elegante (Dolly In / Push In) hacia la casa. El encuadre pasa de una vista contextual de calle a una vista de retrato arquitectónico frontal. Los materiales como la madera y la piedra se vuelven más nítidos a medida que la cámara se acerca. El entorno se mantiene constante y la transición es fluida. Duración: 6 segundos.`,
    en: `INITIAL FRAME: Photo of the modern 3-story house seen from the street (TERRENO CASA.jpg).
FINAL FRAME: Photo of the house facade in a direct and detailed frontal shot (CASA VISTA FRONTAL.jpg).
Motion Instruction: The camera performs a smooth and elegant forward movement (Dolly In / Push In) towards the house. The framing transitions from a contextual street view to a frontal architectural portrait view. Materials like wood and stone become sharper as the camera approaches. The environment remains constant and the transition is seamless. Duration: 6 seconds.`,
    pt: `FRAME INICIAL: Foto da casa moderna de 3 andares vista da rua (TERRENO CASA.jpg).
FRAME FINAL: Foto da fachada da casa em plano frontal direto e detalhado (CASA VISTA FRONTAL.jpg).
Instrução de movimento: Câmera realiza um movimento de aproximação suave e elegante (Dolly In / Push In) em direção à casa. O enquadramento passa de uma vista contextual de rua para uma vista de retrato arquitetônico frontal. Os materiais como a madeira e a pedra tornam-se mais nítidos à medida que a câmera se aproxima. O entorno mantém-se constante e a transição é fluida. Duração: 6 segundos.`
  },
  {
    id: "6.6",
    stage: 4,
    stageName: "Etapa 4: Prompts de Animación (Video IA)",
    title: "Escena 6: Ingreso al Hogar (Entrada por la Puerta)",
    description: "Câmera avança (Dolly In) atravessando fisicamente a porta de entrada da casa, transicionando para o interior moderno.",
    notes: {
      es: "Dolly In cruzando la puerta abierta. Transición de luz exterior a luz cálida interior.",
      en: "Dolly In crossing the open door. Transition from outdoor light to warm indoor light.",
      pt: "Dolly In cruzando a porta aberta. Transição da luz externa para uma luz interna quente."
    },
    es: `FRAME INICIAL: Foto de la fachada frontal centrada perfectamente en la puerta de ingreso (CASA VISTA FRONTAL.jpg).
FRAME FINAL: Foto del interior de la casa mirando hacia la sala amplia desde el umbral (INTERIOR CASA.jpg).
Instrucción de movimiento: La cámara realiza un movimiento de avance constante directo hacia la puerta principal. Durante 6 segundos, la cámara parece atravesar físicamente la puerta abierta, revelando el interior moderno. La transición es suave y mantiene la alineación del eje central para dar un realismo total al ingreso. La iluminación cambia de luz natural exterior a luz cálida interior de forma fluida.`,
    en: `INITIAL FRAME: Front facade photo of the modern 3-story house perfectly centered on the entrance door (CASA VISTA FRONTAL.jpg).
FINAL FRAME: Interior photo of the house looking towards the spacious living room from the entry threshold (INTERIOR CASA.jpg).
Motion Instruction: The camera performs a steady forward movement (Dolly In / Push In) directly toward the main door. During the 6-second path, the camera appears to physically pass through the open door, revealing the modern interior. The transition is smooth and maintains center-axis alignment to give a realistic entry feel. The lighting transitions seamlessly from natural outdoor light to warm, inviting indoor light.`,
    pt: `FRAME INICIAL: Foto da fachada frontal centralizada perfeitamente na porta de entrada (CASA VISTA FRONTAL.jpg).
FRAME FINAL: Foto do interior da casa olhando para a sala ampla a partir da soleira (INTERIOR CASA.jpg).
Instrução de movimento: A câmera realiza um movimento de aproximação constante e direto em direção à porta principal. Durante 6 segundos, a câmera parece atravessar fisicamente a porta aberta, revelando o interior moderno. A transição é suave e mantém o alinhamento do eixo central para dar um realismo total à entrada. A iluminação muda de luz natural exterior para uma luz quente interior de forma fluida.`
  },
  {
    id: "6.7",
    stage: 4,
    stageName: "Etapa 4: Prompts de Animación (Video IA)",
    title: "Escena 7: Recorrido Interior (Sala a Cocina)",
    description: "Câmera caminha pela sala (Dolly In) e, no meio do trajeto, rotaciona suavemente para a direita (Pan Right) revelando a cozinha.",
    notes: {
      es: "Dolly In en sala, giro Pan Right en segundo 3 hacia la cocina. Transición natural.",
      en: "Dolly In in living room, Pan Right turn at second 3 towards the kitchen. Natural transition.",
      pt: "Dolly In na sala, giro Pan Right no segundo 3 em direção à cozinha. Transição natural."
    },
    es: `FRAME INICIAL: Foto del interior de la casa mostrando la sala moderna (INTERIOR CASA.jpg).
FRAME FINAL: Foto de la cocina moderna con encimeras de cuarzo (COCINA CASA.jpg).
Instrucción de movimiento: La cámara avanza suavemente a través de la sala (Dolly In). A mitad del trayecto (segundo 3), realiza un giro fluido hacia la derecha (Pan Right) para descubrir y entrar en el espacio de la cocina. El movimiento simula a una persona caminando y girando la mirada. La transición entre la sala y la cocina es natural, manteniendo la coherencia de los materiales del piso y la iluminación interior. Duración: 6 segundos.`,
    en: `INITIAL FRAME: Interior photo of the house showing the modern and spacious living room (INTERIOR CASA.jpg).
FINAL FRAME: Photo of the modern kitchen with quartz countertops and elegant finishes (COCINA CASA.jpg).
Motion Instruction: The camera begins by moving smoothly forward through the living room (Dolly In). Midway through (second 3), the camera performs a fluid turn to the right (Pan Right) to reveal and enter the kitchen space. The movement simulates a person walking and turning their gaze. The transition between the living room and the kitchen is natural, maintaining consistency in floor materials and interior lighting. Duration: 6 seconds.`,
    pt: `FRAME INICIAL: Foto do interior da casa mostrando a sala moderna (INTERIOR CASA.jpg).
FRAME FINAL: Foto da cozinha moderna com bancadas de quartzo (COCINA CASA.jpg).
Instrução de movimento: A câmera avança suavemente através da sala (Dolly In). Na metade do caminho (segundo 3), realiza um giro fluido para a direita (Pan Right) para descobrir e entrar no espaço da cozinha. O movimento simula uma pessoa caminhando e virando o olhar. A transição entre a sala e a cozinha é natural, mantendo a coerência dos materiais do piso e da iluminação interna. Duração: 6 segundos.`
  },
  {
    id: "6.8",
    stage: 4,
    stageName: "Etapa 4: Prompts de Animación (Video IA)",
    title: "Escena 8: Recorrido Interior (Cocina al Estudio)",
    description: "Câmera recua da cozinha (Dolly Out) e caminha pelo corredor até entrar no escritório, com foco final na mesa de estudos.",
    notes: {
      es: "Dolly Out sutil, giro suave por el pasillo e ingreso al estudio. Consistencia de piso y paredes.",
      en: "Subtle Dolly Out, gentle turn through hallway to enter the study. Wall and floor consistency.",
      pt: "Dolly Out sutil, giro suave pelo corredor e entrada no escritório. Consistência de piso e paredes."
    },
    es: `FRAME INICIAL: Foto de la cocina moderna (COCINA CASA.jpg).
FRAME FINAL: Foto del cuarto de estudio moderno amueblado pero vacío (ESTUDIO VACIO.jpg).
Instrucción de movimiento: La cámara realiza un movimiento de salida de la cocina (Dolly Out sutil) seguido de un giro suave para avanzar por el pasillo e ingresar al estudio. El movimiento simula a una persona caminando con calma entre habitaciones. Consistencia en materiales de muros y piso durante el trayecto. Duración: 6 segundos.`,
    en: `INITIAL FRAME: Photo of the modern kitchen with quartz countertops and elegant finishes (COCINA CASA.jpg).
FINAL FRAME: Photo of the modern study room furnished but empty, with the light wood desk and overhead lighting (ESTUDIO VACIO.jpg).
Motion Instruction: The camera performs a smooth exit from the kitchen (subtle Dolly Out) followed by a gentle turn to move through the hallway and enter the study room. The movement simulates a person walking calmly between rooms. Consistency in wall materials and flooring is maintained. The transition ends focusing on the study desk. Duration: 6 seconds.`,
    pt: `FRAME INICIAL: Foto da cozinha moderna (COCINA CASA.jpg).
FRAME FINAL: Foto da sala de estudos moderna mobiliada mas vazia (ESTUDIO VACIO.jpg).
Instrução de movimento: A câmera realiza um movimento de saída da cozinha (Dolly Out sutil) seguido por um giro suave para avançar pelo corredor e entrar no escritório. O movimento simula uma pessoa caminhando calmamente entre os cômodos. Consistência nos materiais das paredes e do piso durante o trajeto. Duração: 6 segundos.`
  }
];
