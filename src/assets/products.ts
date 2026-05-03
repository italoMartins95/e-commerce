import camera_hilook from './../images/products/camera_hilook.png';
import camera_bullet from './../images/products/camera_bullet.png';
import camera_bullet_wifi from './../images/products/camera_bullet_wifi.png';
import catraca_idblock from './../images/products/catraca_idblock.png';
import catraca_fit_3_urna from './../images/products/catraca_fit_3_urna.png';
import catraca_fit_3_antipanico from './../images/products/catraca_fit_3_antipanico.png';
import idFlex from './../images/products/idFlex.webp';
import interfone_intelbras from './../images/products/interfone_intelbras.png';
import interfone_video_intelbras from './../images/products/interfone_video_intelbras.png';
import videoporteiro_prox from './../images/products/videoporteiro_prox.png';
import fechadura_eletrica_intelbras from './../images/products/fechadura_eletrica_intelbras.png';
import kdz_tsi from './../images/products/kdz_tsi.png';
import central_de_alarme from './../images/products/central-de-alarme.png';
import controles_radiofrequencia from './../images/products/controles_radiofrequencia.png';
import sensor_infravermelho from './../images/products/sensor_infravermelho.png';
import fechadura_eletromagnetica from './../images/products/fechadura_eletromagnetica.png';
import fechadura_eletronica_intelbras_1 from './../images/products/fechadura_eletronica_intelbras_1.png';
import dvr from './../images/products/dvr.png';

export const products: Array<{
    category: string,
    navigation: string,
    products: Array<{
        id: number,
        name: string,
        image: string
    }>
}> = [
    {
        category: 'CFTV',
        navigation: 'cftv',
        products: [
            {
                id: 1,
                name: "Câmera Dome 720p ambientes internos infravermelho para visão noturna",
                image: camera_hilook
            },
            {
                id: 2,
                name: "Câmera Bullet HD ambientes externos infravermelho para visão noturna",
                image: camera_bullet
            },
            {
                id: 3,
                name: "Câmera IP wi-fi ambientes externos infravermelho para visão noturna",
                image: camera_bullet_wifi
            },
            {
                id: 4,
                name: "DVR’s 8 e 16 canais para manitoramento e armazenamento de vídeo em vários ambientes",
                image: dvr
            }
        ]
    },
    {
        category: "Controladores de acesso",
        navigation: 'acesso',
        products: [
            {
                id: 5,
                name: "Catraca bio/prox para controle de acesso a ambientes empresariais",
                image: catraca_idblock
            },
            {
                id: 6,
                name: "Catraca bio/prox com urna para controle de visitantes",
                image: catraca_fit_3_urna
            },
            {
                id: 7,
                name: "Catraca bio/prox com acionamento antipanico para emergências",
                image: catraca_fit_3_antipanico
            },
            {
                id: 8,
                name: "Controlador de acesso bio/prox para controle de acesso a portas, portões, estacionamentos etc",
                image: idFlex
            },
            {
                id: 9,
                name: "Fechadura eletrônica com acionamento por proximidade ou senha",
                image: fechadura_eletronica_intelbras_1
            },
            {
                id: 10,
                name: "Fechadura com acionamento de eletromagnétismo",
                image: fechadura_eletromagnetica
            },            
            {
                id: 14,
                name: "Fechadura eletromecanica com acionamento eletrônico e por chave",
                image: fechadura_eletrica_intelbras
            }
        ]
    },
    {
        category: "Interfones",        
        navigation: 'interfone',
        products: [
            {
                id: 11,
                name: "Porteiro residêncial eletrônico com acionamento de fechadura",
                image: interfone_intelbras
            },
            {
                id: 12,
                name: "Porteiro eletrônico residêncial com câmera e acionamento de fechadura por botão",
                image: interfone_video_intelbras
            },
            {
                id: 13,
                name: "Porteiro eletrônico residêncial com câmera e acionamento de fechaduras por proximidade",
                image: videoporteiro_prox
            },
        ]
    },
    {
        category: "Motores e alarmes",               
        navigation: 'motores',
        products: [
            {
                id: 15,
                name: "Motor deslizante para pora portões de pequeno e medio porte",
                image: kdz_tsi
            },
            {
                id: 16,
                name: "Controle remoto para acionamento de motores a distância",
                image: controles_radiofrequencia
            },
            {
                id: 17,
                name: "Central de alarme para monitoramento de entradas não autorizadas a propriedades privadas",
                image: central_de_alarme
            },
            {
                id: 18,
                name: "Sensor de presença em infravermelho para acionamento de alarmes",
                image: sensor_infravermelho
            }
        ]
    }
]