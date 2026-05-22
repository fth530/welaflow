import { Flame, Hourglass, SendHorizontal, Leaf, Droplets, Disc, Bomb, Aperture, Settings, Rocket, BatteryCharging, Blocks, Building, Snowflake, Mountain, Wind, Beaker, RadioTower, Zap, Box, Waves, Route } from 'lucide-react';
import type { ThemeConfig } from '../types';

export const THEMES: Record<string, ThemeConfig> = {
  candle:       { id: 'candle',       label: 'Eriyen Mum',       desc: 'Sakinlik ve akış',                   icon: Flame },
  hourglass:    { id: 'hourglass',    label: 'Kum Saati',        desc: 'Klasik ve zarif',                    icon: Hourglass },
  origami:      { id: 'origami',      label: 'Origami',          desc: 'Kağıttan bir dönüşüm',               icon: SendHorizontal },
  tree:         { id: 'tree',         label: 'Büyüyen Ağaç',     desc: 'Tohumdan ulu bir ağaca',             icon: Leaf },
  lava:         { id: 'lava',         label: 'Lav Lambası',      desc: 'Ağır çekimde organik sıvı',          icon: Droplets },
  vinyl:        { id: 'vinyl',        label: 'Dönen Plak',       desc: 'Nostaljik ritimler ve akış',         icon: Disc },
  bomb:         { id: 'bomb',         label: 'Saatli Bomba',     desc: 'Yüksek adrenalin',                   icon: Bomb },
  blackhole:    { id: 'blackhole',    label: 'Kara Delik',       desc: 'Derin uzay odaklanması',             icon: Aperture },
  gears:        { id: 'gears',        label: 'Mekanik Çarklar',  desc: 'Kenetlenmiş dişlilerin enerjisi',    icon: Settings },
  space:        { id: 'space',        label: 'Uzay Görevi',      desc: 'Yörüngeye hazırlık ve fırlatma',     icon: Rocket },
  battery:      { id: 'battery',      label: 'Zihinsel Şarj',    desc: 'Enerjini %100 doldur',               icon: BatteryCharging },
  blocks:       { id: 'blocks',       label: 'Düşen Bloklar',    desc: 'Kusursuz birleşen parçalar',         icon: Blocks },
  construction: { id: 'construction', label: 'İzometrik İnşaat', desc: 'Sıfırdan yükselen anıt',            icon: Building },
  icecube:      { id: 'icecube',      label: 'Eriyen Buz',       desc: 'Zihni sakinleştiren ferahlık',       icon: Snowflake },
  volcano:      { id: 'volcano',      label: 'Uyanan Volkan',    desc: 'Derinlerden gelen enerji',           icon: Mountain },
  jellyfish:    { id: 'jellyfish',    label: 'Derin Deniz',      desc: 'Biyolüminesans denizanası',          icon: Wind },
  potion:       { id: 'potion',       label: 'Büyülü İksir',     desc: 'Fokurdayan simya kazanı',            icon: Beaker },
  cyberpunk:    { id: 'cyberpunk',    label: 'Neon Şehir',       desc: 'Yağmurlu distopya gecesi',           icon: RadioTower },
  prism:        { id: 'prism',        label: 'Işık Yansıması',   desc: 'Aynalardan sekerek hedefe',          icon: Zap },
  rubik:        { id: 'rubik',        label: 'Zeka Küpü',        desc: 'Kendi kendine çözülen karmaşa',      icon: Box },
  zen:          { id: 'zen',          label: 'Zen Bahçesi',      desc: 'Kumların üzerindeki huzur',          icon: Waves },
  maze:         { id: 'maze',         label: 'Mini Labirent',    desc: 'Işığın çıkış yolu',                  icon: Route },
};
