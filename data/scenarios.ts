export interface Scenario {
    id: string;
    category: 'phishing' | 'passwords' | 'privacy' | 'grooming';
    platform: 'WhatsApp' | 'Instagram' | 'SMS' | 'Juego Online';
    sender: string;
    senderDetail: string;
    message: string;
    linkPreview?: string;
    isFraud: boolean;
    xpReward: number;
    explanation: string;
    redFlags: string[];
}

export const SCENARIOS: Scenario[] = [
    {
        id: 'sc-01',
        category: 'phishing',
        platform: 'WhatsApp',
        sender: '+51 982 114 009',
        senderDetail: 'Número desconocido',
        message: '¡Hola! Soy tu amigo, se me malogró mi celular y este es mi número nuevo. Porfa reenvíame un código de 6 dígitos que te acaba de llegar por SMS, lo puse en tu número por error 🙏',
        isFraud: true,
        xpReward: 50,
        explanation: '¡Es un robo de cuenta de WhatsApp! Ese código de 6 dígitos es tu código de verificación personal. Si se lo das, secuestrarán tu cuenta para pedir dinero a tus contactos.',
        redFlags: [
            'Pide un código SMS de 6 dígitos con urgencia.',
            'Usa la excusa de "cambié de número" sin llamarte ni enviar audio.',
            'Nunca debes compartir códigos que llegan por SMS.'
        ]
    },
    {
        id: 'sc-02',
        category: 'phishing',
        platform: 'Instagram',
        sender: '@garena.freefire.premios_oficial',
        senderDetail: 'Cuenta creada hace 2 días • 45 seguidores',
        message: '🔥 ¡FELICIDADES! Saliste sorteado para recibir 2,500 Diamantes GRATIS por el aniversario. Reclámalos en los próximos 10 minutos iniciando sesión con tu cuenta aquí:',
        linkPreview: 'http://freefire-diamantes-gratis-2026.xyz/login',
        isFraud: true,
        xpReward: 50,
        explanation: '¡Phishing clásico de videojuegos! Las empresas oficiales nunca te piden tu contraseña en enlaces externos con terminaciones raras (.xyz) ni usan cuentas recién creadas.',
        redFlags: [
            'Enlace sospechoso (.xyz) que no pertenece al dominio oficial.',
            'Crea falsa urgencia ("en los próximos 10 minutos").',
            'La cuenta tiene muy pocos seguidores y es reciente.'
        ]
    },
    {
        id: 'sc-03',
        category: 'passwords',
        platform: 'SMS',
        sender: 'Google',
        senderDetail: 'Alerta de seguridad automática',
        message: 'Tu código de verificación de Google es G-849201. No compartas este código con nadie. Si no lo solicitaste, revisa tu cuenta en myaccount.google.com.',
        isFraud: false,
        xpReward: 40,
        explanation: 'Este mensaje es legítimo y seguro. Es una alerta real de verificación en dos pasos (2FA) que te avisa que alguien intentó entrar a tu correo, pero no te pide que hagas clic en ningún enlace raro.',
        redFlags: [
            'Dominio oficial (myaccount.google.com).',
            'No te pide responder ni ingresar tu clave en ningún formulario.',
            'Te advierte explícitamente que no compartas el código.'
        ]
    },
    {
        id: 'sc-04',
        category: 'privacy',
        platform: 'Instagram',
        sender: 'alex_gamer2009',
        senderDetail: 'Te siguió hace 5 minutos',
        message: 'Holaa vi tu historia en el parque, ¿vives por ahí cerca? Pásame tu ubicación en tiempo real por WhatsApp y dime en qué colegio estudias para ir a saludarte 👀',
        isFraud: true,
        xpReward: 50,
        explanation: '¡Riesgo de privacidad y grooming! Nunca compartas tu ubicación en tiempo real, dirección o nombre de tu colegio con personas desconocidas que acabas de conocer en redes.',
        redFlags: [
            'Cuenta recién creada o desconocida pidiendo datos físicos.',
            'Insiste en obtener tu ubicación en tiempo real.',
            'Intenta sacar la conversación fuera de la plataforma.'
        ]
    },
    {
        id: 'sc-05',
        category: 'phishing',
        platform: 'WhatsApp',
        sender: 'Beca Juvenil Nacional',
        senderDetail: 'Reenviado muchas veces',
        message: '🚨 ÚLTIMO DÍA: El Ministerio está entregando un bono escolar de S/ 350 para estudiantes de secundaria. Regístrate hoy con tu DNI y número de tarjeta de tus padres aquí: bit.ly/bono-escolar-2026',
        linkPreview: 'bit.ly/bono-escolar-2026',
        isFraud: true,
        xpReward: 50,
        explanation: '¡Estafa de ingeniería social! Los organismos oficiales del Estado nunca usan enlaces acortados (bit.ly) ni cadenas de WhatsApp para pedir datos de tarjetas bancarias.',
        redFlags: [
            'Etiqueta de "Reenviado muchas veces".',
            'Usa enlace acortado (bit.ly) en lugar de un dominio oficial (.gob.pe).',
            'Pide datos financieros de tus padres.'
        ]
    },
    {
        id: 'sc-06',
        category: 'privacy',
        platform: 'WhatsApp',
        sender: 'Tutora - 4to A',
        senderDetail: 'Grupo oficial del salón',
        message: 'Chicos, buenas tardes. Les recuerdo que mañana tenemos la charla de orientación vocacional a las 10:00 AM en el auditorio del colegio. No olviden traer su cuaderno.',
        isFraud: false,
        xpReward: 40,
        explanation: 'Es un mensaje completamente seguro. Proviene de un contacto verificado dentro de un grupo oficial conocido y no solicita información sensible ni enlaces externos.',
        redFlags: [
            'Remitente conocido y verificado.',
            'Contexto coherente con tu actividad escolar.',
            'No solicita claves, códigos ni clics en enlaces.'
        ]
    }
];