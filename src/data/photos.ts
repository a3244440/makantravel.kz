import type { ImageMetadata } from 'astro';

import kaabaIhram from '../assets/photos/kaabaIhram.jpg';
import kaabaDay from '../assets/photos/kaabaDay.jpg';
import haram from '../assets/photos/haram.jpg';
import madinah from '../assets/photos/madinah.jpg';
import maldivesAerial from '../assets/photos/maldivesAerial.jpg';
import maldivesVillas from '../assets/photos/maldivesVillas.jpg';
import cruise from '../assets/photos/cruise.jpg';
import dubai from '../assets/photos/dubai.jpg';
import cappadocia from '../assets/photos/cappadocia.jpg';
import istanbul from '../assets/photos/istanbul.jpg';
import nabawiPiazza from '../assets/photos/nabawiPiazza.jpg';
import flight from '../assets/photos/flight.jpg';
import suite from '../assets/photos/suite.jpg';
import minaret from '../assets/photos/minaret.jpg';

/**
 * Фото — Wikimedia Commons под свободными лицензиями (авторство обязательно, см. /credits).
 * Когда появятся собственные фото компании — замените файлы в src/assets/photos
 * с теми же именами и обновите `credits`.
 */
export const photos = {
  kaabaIhram,
  kaabaDay,
  haram,
  madinah,
  maldivesAerial,
  maldivesVillas,
  cruise,
  dubai,
  cappadocia,
  istanbul,
  nabawiPiazza,
  flight,
  suite,
  minaret,
} satisfies Record<string, ImageMetadata>;

export type PhotoKey = keyof typeof photos;

export const alts: Record<PhotoKey, string> = {
  kaabaIhram: 'Паломники в ихраме у Каабы во время Хаджа, Мекка',
  kaabaDay: 'Кааба и паломники в Заповедной мечети, Мекка',
  haram: 'Заповедная мечеть аль-Харам, Мекка',
  madinah: 'Мечеть Пророка в Медине с высоты',
  maldivesAerial: 'Остров-курорт на Мальдивах с высоты птичьего полёта',
  maldivesVillas: 'Виллы над водой и пирс на Мальдивах',
  cruise: 'Круизный лайнер у причала в окружении гор',
  dubai: 'Небоскрёбы Дубая и Бурдж-Халифа на закате',
  cappadocia: 'Воздушные шары над долинами Каппадокии на рассвете',
  istanbul: 'Закат над мечетями Стамбула',
  nabawiPiazza: 'Раскрытые зонты во дворе Мечети Пророка, Медина',
  flight: 'Крыло самолёта над облаками на рассвете',
  minaret: 'Минарет Мечети Пророка между раскрытыми зонтами, Медина',
  suite: 'Светлый номер отеля с большой кроватью и окном в сад',
};

export const credits: Record<PhotoKey, { author: string; license: string; source: string }> = {
  kaabaIhram: {
    author: 'Saudi Press Agency (SPA)',
    license: 'CC BY-SA 4.0',
    source: "https://commons.wikimedia.org/wiki/File:Pilgrims_begin_this_year%27s_Hajj_rituals_with_a_circumambulation_of_the_Kaaba_(2025).jpg",
  },
  kaabaDay: {
    author: 'Adli Wahid',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:The_Kaaba_during_Hajj_-_edited.jpg',
  },
  haram: {
    author: 'مريم محمد الغلبان',
    license: 'CC0',
    source: 'https://commons.wikimedia.org/wiki/File:Masjid_al-Haram_2022.jpg',
  },
  madinah: {
    author: 'Konevi',
    license: 'CC0',
    source: "https://commons.wikimedia.org/wiki/File:Al-Masjid_An-Nabawi_(Bird's_Eye_View).jpg",
  },
  maldivesAerial: {
    author: 'Matheenfaiz',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Anantara_Kihavah_-_Aerial_Hero_Shot_2024.jpg',
  },
  maldivesVillas: {
    author: 'Martin Falbisoner',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Diamonds_Thudufushi_Beach_and_Water_Villas,_May_2017_-04.jpg',
  },
  cruise: {
    author: 'David Brossard',
    license: 'CC BY-SA 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Ovation_of_the_Seas_in_Juneau,_Alaska.jpg',
  },
  dubai: {
    author: 'Sergei Gussev',
    license: 'CC BY 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Burj_Khalifa_Night_View_01.jpg',
  },
  cappadocia: {
    author: 'MusikAnimal',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Hot_air_balloons_over_valleys_near_G%C3%B6reme,_Cappadocia_at_dawn_2.JPG',
  },
  istanbul: {
    author: 'Hamdigumus',
    license: 'CC0',
    source: 'https://commons.wikimedia.org/wiki/File:G%C3%BCnbat%C4%B1m%C4%B1,_Sultanahmet_2015-2.jpg',
  },
  nabawiPiazza: {
    author: 'King Eliot',
    license: 'CC BY-SA 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Masjid_e_Nabawi_Courtyard_Umbrellas.jpg',
  },
  flight: {
    author: 'U.S. Department of Agriculture',
    license: 'Public domain',
    source: 'https://commons.wikimedia.org/wiki/File:A_wing_tip_of_an_airplane_(40118125441).jpg',
  },
  suite: {
    author: 'Umani.Hotel',
    license: 'CC BY 4.0',
    source: 'https://commons.wikimedia.org/wiki/File:Hotel_Umani_Double_Room_Sea_view_(2).jpg',
  },
  minaret: {
    author: 'Kelantan Jottings',
    license: 'CC BY 2.0',
    source: 'https://commons.wikimedia.org/wiki/File:Nabawi%27s_between_Umbrellas_-_2010_(4252814234).jpg',
  },
};
