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
  kaabaIhram: 'Кааба ночью, золотая вышивка кисвы и паломники у её стен, Мекка',
  kaabaDay: 'Паломники в ихраме совершают таваф вокруг Каабы, Мекка',
  haram: 'Кааба и паломники в белом, вид со второго этажа Заповедной мечети, Мекка',
  madinah: 'Зелёный купол и минарет Мечети Пророка, Медина',
  maldivesAerial: 'Пирс к виллам над водой и пальмы на белом пляже, Мальдивы',
  maldivesVillas: 'Деревянный мостик к вилле под соломенной крышей над лагуной, Мальдивы',
  cruise: 'Круизный лайнер выходит в море',
  dubai: 'Небоскрёбы Дубая и Бурдж-Халифа ночью отражаются в воде',
  cappadocia: 'Воздушные шары взлетают над скалами Каппадокии на рассвете',
  istanbul: 'Новая мечеть Стамбула, вид с Босфора',
  nabawiPiazza: 'Раскрытые зонты-навесы во дворе Мечети Пророка, Медина',
  flight: 'Крыло самолёта над облаками в сумерках',
  minaret: 'Минарет Мечети Пророка на фоне неба, Медина',
  suite: 'Гостиная номера-люкс в отеле высокого класса',
};

export const credits: Record<PhotoKey, { author: string; license: string; source: string }> = {
  kaabaIhram: {
    author: "Bjelica",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Kaaba_at_night_in_2024.jpg",
  },
  kaabaDay: {
    author: "Saudi Press Agency (SPA)",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Pilgrims_begin_this_year%27s_Hajj_rituals_with_a_circumambulation_of_the_Kaaba_(2025).jpg",
  },
  haram: {
    author: "Richard Mortel from Riyadh, Saudi Arabia",
    license: "CC BY 2.0",
    source: "https://commons.wikimedia.org/wiki/File:The_Kabah_in_the_Grand_Mosque_of_Makkah_from_the_second_floor,_Saudi_Arabia_(8)_(52501956308).jpg",
  },
  madinah: {
    author: "TheHadiRahim",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Close-up_shot_of_the_Green_Dome_at_The_Prophet%27s_Mosque_(Al_Masjid-e-Nabawi).jpg",
  },
  maldivesAerial: {
    author: "Martin Falbisoner",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Diamonds_Thudufushi_Beach_and_Water_Villas,_May_2017_-09.jpg",
  },
  maldivesVillas: {
    author: "Godot13",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Thatched-roof_villa_in_the_Maldive_Islands.jpg",
  },
  cruise: {
    author: "GRDN711",
    license: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:2025-06-04_01_CARNIVAL_LUMINOSA_-_IMO_9398905_%E2%80%93_Ogden_Point_BC_CAN.jpg",
  },
  dubai: {
    author: "Robert Bock",
    license: "CC0",
    source: "https://commons.wikimedia.org/wiki/File:Dubai_skyline_unsplash.jpg",
  },
  cappadocia: {
    author: "Wolfgang Moroder",
    license: "CC BY-SA 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Hot_air_balloon_start_in_Cappadocia_2014.jpg",
  },
  istanbul: {
    author: "Till Niermann",
    license: "CC BY 3.0",
    source: "https://commons.wikimedia.org/wiki/File:New_Mosque,_Istanbul,_from_Bosphorus.jpg",
  },
  nabawiPiazza: {
    author: "Najamuddin Shahwani",
    license: "CC BY 3.0",
    source: "https://commons.wikimedia.org/wiki/File:Beautiful_View_of_Umbrella%27s_of_Masjid_Nabvi,_Madina_Munawara_-_panoramio.jpg",
  },
  flight: {
    author: "Olga Ernst",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Belt_of_Venus_obove_clouds.jpg",
  },
  minaret: {
    author: "Saleh Al Hussain",
    license: "CC BY 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Prophet%E2%80%99s_Mosque_Minaret_2021.jpg",
  },
  suite: {
    author: "Basile Morin",
    license: "CC BY-SA 4.0",
    source: "https://commons.wikimedia.org/wiki/File:Lobby_lounge_of_Amantaka_Suite_Amantaka_luxury_Resort_%26_Hotel_Luang_Prabang_Laos.jpg",
  },
};
