import cftvImage from '../images/cftv.png';
import catraca from '../images/catraca.jpg';
import acesso from '../images/acesso.jpg';
import interfone from '../images/interfone.jpg';
import relogio from '../images/relogio.jpg';
import motores from '../images/motorPortão.webp';

export const categorys: Array<{
    name: string,
    image: string,
    navigation: string
}> = [
    {
        name: 'CFTV',
        image: cftvImage,
        navigation: 'cftv'
    },    
    {
        name: 'Relógio de ponto',
        image: relogio,
        navigation: 'relogio'
    },
    {
        name: 'Catracas',
        image: catraca,
        navigation: 'acesso'
    },
    {
        name: 'Controle de acesso',
        image: acesso,
        navigation: 'acesso'
    },
    {
        name: 'Interfones',
        image: interfone,
        navigation: 'interfone'
    },
    {
        name: 'Portão automático',
        image: motores,
        navigation: 'motores'
    }
]