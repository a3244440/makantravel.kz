import type { ImageMetadata } from 'astro';

import madinah from '../assets/photos/madinah.jpg';
import nabawiPiazza from '../assets/photos/nabawiPiazza.jpg';
import cruise from '../assets/photos/cruise.jpg';
import istanbul from '../assets/photos/istanbul.jpg';
import flight from '../assets/photos/flight.jpg';
import diving from '../assets/photos/diving.jpg';
import kayaks from '../assets/photos/kayaks.jpg';
import palmDubai from '../assets/photos/palmDubai.jpg';
import desertBalloons from '../assets/photos/desertBalloons.jpg';
import cappadociaSunset from '../assets/photos/cappadociaSunset.jpg';
import kaabaDoor from '../assets/photos/kaabaDoor.jpg';
import kaabaTower from '../assets/photos/kaabaTower.jpg';
import hotelKaaba from '../assets/photos/hotelKaaba.jpg';
import kaabaArch from '../assets/photos/kaabaArch.jpg';
import redSea from '../assets/photos/redSea.jpg';
import maldivesBoat from '../assets/photos/maldivesBoat.jpg';
import lagoonTurtle from '../assets/photos/lagoonTurtle.jpg';

/**
 * Фото с пометкой в `credits` — Wikimedia Commons под свободными лицензиями (авторство на /credits).
 * Остальные прислала компания. Чтобы заменить фото, положите файл с тем же именем в src/assets/photos.
 */
export const photos = {
  madinah,
  nabawiPiazza,
  cruise,
  istanbul,
  flight,
  diving,
  kayaks,
  palmDubai,
  desertBalloons,
  cappadociaSunset,
  kaabaDoor,
  kaabaTower,
  hotelKaaba,
  kaabaArch,
  redSea,
  maldivesBoat,
  lagoonTurtle,
} satisfies Record<string, ImageMetadata>;

export type PhotoKey = keyof typeof photos;

export const alts: Record<PhotoKey, string> = {
  madinah: 'Зелёный купол и минарет Мечети Пророка, Медина',
  nabawiPiazza: 'Раскрытые зонты-навесы во дворе Мечети Пророка, Медина',
  cruise: 'Круизный лайнер выходит в море',
  istanbul: 'Новая мечеть Стамбула, вид с Босфора',
  flight: 'Крыло самолёта над облаками в сумерках',
  diving: 'Дайверы и морская черепаха над коралловым рифом',
  kayaks: 'Каяки выплывают из пещеры между скалами над изумрудной водой',
  palmDubai: 'Прыжок с парашютом над островом Пальма Джумейра, Дубай',
  desertBalloons: 'Воздушные шары взлетают над пустыней на рассвете',
  cappadociaSunset: 'Воздушные шары над Каппадокией на закате, вид с террасы пещерного отеля',
  kaabaDoor: 'Золотая дверь Каабы под вышитым покрывалом, Мекка',
  kaabaTower: 'Паломники в ихраме у Каабы, за ней часовая башня, Мекка',
  hotelKaaba: 'Номер отеля с панорамным окном на Заповедную мечеть и Каабу, Мекка',
  kaabaArch: 'Кааба и паломники в белом через резную арку мечети на закате, Мекка',
  redSea: 'Виллы-капсулы над лазурной водой, соединённые пирсом',
  maldivesBoat: 'Катер у вилл над водой на Мальдивах',
  lagoonTurtle: 'Морская черепаха в прозрачной лагуне у бунгало над водой',
};

/** Только фото с Wikimedia Commons: для них обязательно указать автора и лицензию. */
export const credits: Partial<Record<PhotoKey, { author: string; license: string; source: string }>> = {
  madinah: {
    author: "TheHadiRahim",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Close-up_shot_of_the_Green_Dome_at_The_Prophet%27s_Mosque_(Al_Masjid-e-Nabawi).jpg",
  },
  nabawiPiazza: {
    author: "Najamuddin Shahwani",
    license: "CC BY 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Beautiful_View_of_Umbrella%27s_of_Masjid_Nabvi,_Madina_Munawara_-_panoramio.jpg",
  },
  cruise: {
    author: "GRDN711",
    license: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:2025-06-04_01_CARNIVAL_LUMINOSA_-_IMO_9398905_%E2%80%93_Ogden_Point_BC_CAN.jpg",
  },
  istanbul: {
    author: "Till Niermann",
    license: "CC BY 3.0",
    source: "https://commons.wikimedia.org/wiki/File:New_Mosque,_Istanbul,_from_Bosphorus.jpg",
  },
  flight: {
    author: "Olga Ernst",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Belt_of_Venus_obove_clouds.jpg",
  },
};
