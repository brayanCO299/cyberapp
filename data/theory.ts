export interface TheorySlide {
    badge: string;
    heading: string;
    keyIdea: string;
    realExample: string;
    proTip: string;
}

export interface TheoryTopic {
    id: string;
    number: string;
    title: string;
    duration: string;
    xpReward: number;
    slides: TheorySlide[];
    quickCheck: {
        question: string;
        options: string[];
        correctIndex: number;
    };
}

export const THEORY_TOPICS: TheoryTopic[] = [
    {
        id: 'th-phishing',
        number: 'TEMA 01',
        title: 'Ingeniería Social y Phishing',
        duration: '3 min',
        xpReward: 30,
        slides: [
            {
                badge: 'Concepto Clave',
                heading: '¿Qué es la Ingeniería Social?',
                keyIdea: 'Es el arte de manipular tus emociones (miedo, urgencia o ambición) para que entregues tus datos voluntariamente.',
                realExample: 'Un mensaje que dice: "Tu cuenta será eliminada en 2 horas si no entras a este enlace".',
                proTip: 'Los hackers no siempre hackean sistemas; la mayoría de veces "hackean" la confianza de las personas.'
            },
            {
                badge: 'Señal de Alerta',
                heading: 'Cómo detectar un enlace falso (Phishing)',
                keyIdea: 'Los estafadores crean páginas idénticas a Roblox, Instagram o bancos, pero cambian una letra del enlace.',
                realExample: 'Falso: www.instagrarn-ayuda.xyz  |  Real: www.instagram.com',
                proTip: 'Revisa siempre lo que va justo antes del primer "/" y desconfía de terminaciones como .xyz, .net o bit.ly.'
            },
            {
                badge: 'Regla de Oro',
                heading: 'Códigos SMS de 6 dígitos',
                keyIdea: 'Ese código es la llave maestra de tu WhatsApp o correo. Nadie legítimo te lo pedirá por chat.',
                realExample: 'Estafa típica: "Hola, te envié un código por error a tu celular, pásamelo porfa".',
                proTip: 'Si compartes ese código, pierdes el control de tu cuenta en menos de 10 segundos.'
            }
        ],
        quickCheck: {
            question: '¿Cuál es el principal objetivo del Phishing?',
            options: [
                'Acelerar la velocidad de tu internet',
                'Engañarte para robar tus contraseñas, códigos o datos bancarios',
                'Actualizar automáticamente tus videojuegos'
            ],
            correctIndex: 1
        }
    },
    {
        id: 'th-passwords',
        number: 'TEMA 02',
        title: 'Contraseñas Blindadas y 2FA',
        duration: '3 min',
        xpReward: 30,
        slides: [
            {
                badge: 'Vulnerabilidad',
                heading: '¿Por qué fallan las claves cortas?',
                keyIdea: 'Programas automáticos pueden probar millones de combinaciones por segundo hasta adivinar claves simples.',
                realExample: '"juan2010" o "12345678" se descifran en menos de 1 segundo.',
                proTip: 'Nunca uses tu fecha de nacimiento, nombre de mascota ni el nombre de tu colegio.'
            },
            {
                badge: 'Técnica Pro',
                heading: 'Usa Frases-Contraseña (Passphrases)',
                keyIdea: 'Combina 3 palabras aleatorias con números y símbolos. Son fáciles de recordar y casi imposibles de romper.',
                realExample: 'Ejemplo seguro: "Condor#Azul*2026!" (17 caracteres).',
                proTip: 'Nunca repitas la misma contraseña en tu correo principal y en tus juegos.'
            },
            {
                badge: 'Doble Candado',
                heading: 'Autenticación en Dos Pasos (2FA)',
                keyIdea: 'Es una segunda barrera: incluso si alguien descubre tu contraseña, necesitará tu celular para entrar.',
                realExample: 'Actívalo en WhatsApp (PIN de 6 dígitos), Instagram, TikTok y Google.',
                proTip: 'El 99% de robos de cuentas se evitan activando el 2FA.'
            }
        ],
        quickCheck: {
            question: '¿Para qué sirve la verificación en dos pasos (2FA)?',
            options: [
                'Para tener dos cuentas en el mismo celular',
                'Para pedir una segunda clave o código aunque alguien sepa tu contraseña',
                'Para borrar mensajes antiguos automáticamente'
            ],
            correctIndex: 1
        }
    },
    {
        id: 'th-privacy',
        number: 'TEMA 03',
        title: 'Huella Digital y Privacidad',
        duration: '2 min',
        xpReward: 30,
        slides: [
            {
                badge: 'Rastro en Red',
                heading: '¿Qué es tu Huella Digital?',
                keyIdea: 'Es todo el rastro que dejas en internet: fotos, comentarios, likes, ubicación y búsquedas.',
                realExample: 'Aunque borres una foto, alguien pudo haberle tomado captura o guardado el archivo.',
                proTip: 'Antes de publicar algo, pregúntate: "¿Me gustaría que esto lo vea toda mi escuela dentro de 5 años?"'
            },
            {
                badge: 'Cuidado Físico',
                heading: 'Datos que nunca debes exponer',
                keyIdea: 'Publicar fotos con el uniforme del colegio o activar la ubicación en vivo revela dónde estudias y vives.',
                realExample: 'Desactiva la ubicación en tiempo real en Snapchat, Instagram y TikTok para desconocidos.',
                proTip: 'Mantén tus perfiles en modo "Privado" y acepta solo a personas que conoces en la vida real.'
            }
        ],
        quickCheck: {
            question: '¿Qué dato de una foto en redes puede poner en riesgo tu seguridad física?',
            options: [
                'El filtro de color que usaste',
                'El escudo del uniforme de tu colegio o la ubicación en tiempo real',
                'La hora en que editaste la imagen'
            ],
            correctIndex: 1
        }
    },
    {
        id: 'th-convivencia',
        number: 'TEMA 04',
        title: 'Grooming, Sextorsión y Ciberbullying',
        duration: '3 min',
        xpReward: 30,
        slides: [
            {
                badge: 'Alerta Roja',
                heading: '¿Qué es el Grooming?',
                keyIdea: 'Ocurre cuando un adulto se hace pasar por joven en redes o juegos para ganarse tu confianza con fines de abuso.',
                realExample: 'Te ofrece recargas de diamantes/robux a cambio de fotos o te pide mantener la charla "en secreto".',
                proTip: 'Si alguien en internet te pide secretos o fotos íntimas, bloquea y avisa de inmediato.'
            },
            {
                badge: 'Protocolo',
                heading: 'Ciberbullying y Difusión de Imágenes',
                keyIdea: 'Reenviar memes hirientes, rumores o fotos privadas de un compañero también es violencia digital y tiene consecuencias legales.',
                realExample: 'No seas cómplice reenviando contenido que humilla a otros.',
                proTip: 'Si eres víctima: 1) Toma capturas, 2) Bloquea, 3) Habla con un adulto de confianza o repórtalo en SíseVe.'
            }
        ],
        quickCheck: {
            question: 'Si un desconocido en un juego te ofrece premios a cambio de fotos personales, ¿qué debes hacer?',
            options: [
                'Enviar una foto rápida para reclamar el premio',
                'No enviar nada, bloquear al usuario y avisar a tus padres o docente',
                'Darle tu número de WhatsApp para hablar mejor'
            ],
            correctIndex: 1
        }
    }
];