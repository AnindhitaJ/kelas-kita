import type { GradeLevel, Lesson, Subject } from '../../types/lesson';
import { sd1MtkS1BilanganLesson } from './sd/sd1-mtk-s1-bilangan';
import { sd1MtkS1PengukuranLesson } from './sd/sd1-mtk-s1-pengukuran';
import { sd1MtkS2Bilangan20Lesson } from './sd/sd1-mtk-s2-bilangan20';
import { sd1MtkS2WaktuDataLesson } from './sd/sd1-mtk-s2-waktu-data';
import { sd1BindoS1HurufLesson } from './sd/sd1-bindo-s1-huruf';
import { sd1BindoS2CeritaLesson } from './sd/sd1-bindo-s2-cerita';
import { sd1InggrisS1GreetingsLesson } from './sd/sd1-inggris-s1-greetings';
import { sd1InggrisS2ColorsFamilyLesson } from './sd/sd1-inggris-s2-colors-family';
import { sd2MtkS1PuluhanLesson } from './sd/sd2-mtk-s1-puluhan';
import { sd2MtkS1PerkalianLesson } from './sd/sd2-mtk-s1-perkalian';
import { sd2MtkS2PecahanUangLesson } from './sd/sd2-mtk-s2-pecahan-uang';
import { sd2MtkS2BangunPolaLesson } from './sd/sd2-mtk-s2-bangun-pola';
import { sd2BindoS1PerasaanLesson } from './sd/sd2-bindo-s1-perasaan';
import { sd2BindoS2FabelJagaLesson } from './sd/sd2-bindo-s2-fabel-jaga';
import { sd2InggrisS1AnimalsHomeLesson } from './sd/sd2-inggris-s1-animals-home';
import { sd2InggrisS2DailyLesson } from './sd/sd2-inggris-s2-daily';
import { sd3MtkS1Cacah1000Lesson } from './sd/sd3-mtk-s1-cacah1000';
import { sd3MtkS2BangunDataLesson } from './sd/sd3-mtk-s2-bangun-data';
import { sd3IpasS1HewanEkosistemLesson } from './sd/sd3-ipas-s1-hewan-ekosistem';
import { sd3IpasS2EnergiDenahLesson } from './sd/sd3-ipas-s2-energi-denah';
import { sd3BindoS1CeritaLesson } from './sd/sd3-bindo-s1-cerita';
import { sd3BindoS2IdePokokPosterLesson } from './sd/sd3-bindo-s2-idepokok-poster';
import { sd3InggrisS1FoodHobbiesLesson } from './sd/sd3-inggris-s1-food-hobbies';
import { sd3InggrisS2DaysSchoolLesson } from './sd/sd3-inggris-s2-days-school';
import { sd4MtkS1PecahanCacahLesson } from './sd/sd4-mtk-s1-pecahan-cacah';
import { sd4MtkS2LuasVolumeLesson } from './sd/sd4-mtk-s2-luas-volume';
import { sd4IpasS1TumbuhanLesson } from './sd/sd4-ipas-s1-tumbuhan';
import { sd4IpasS2GayaBudayaLesson } from './sd/sd4-ipas-s2-gaya-budaya';
import { sd4BindoS1KalimatHomonimLesson } from './sd/sd4-bindo-s1-kalimat-homonim';
import { sd4BindoS2InfografikMajasLesson } from './sd/sd4-bindo-s2-infografik-majas';
import { sd4InggrisS1DoingNumbersLesson } from './sd/sd4-inggris-s1-doing-numbers';
import { sd4InggrisS2TimeTransportLesson } from './sd/sd4-inggris-s2-time-transport';
import { sd5MtkS1PecahanLesson } from './sd/sd5-mtk-s1-pecahan';
import { sd5MtkS2SudutDataLesson } from './sd/sd5-mtk-s2-sudut-data';
import { sd5IpasS1CahayaEkosistemLesson } from './sd/sd5-ipas-s1-cahaya-ekosistem';
import { sd5IpasS2OrganPetaLesson } from './sd/sd5-ipas-s2-organ-peta';
import { sd5BindoS1SinonimMajasLesson } from './sd/sd5-bindo-s1-sinonim-majas';
import { sd5BindoS2SurelPidatoLesson } from './sd/sd5-bindo-s2-surel-pidato';
import { sd5InggrisS1TastePricesLesson } from './sd/sd5-inggris-s1-taste-prices';
import { sd5InggrisS2HealthCompareLesson } from './sd/sd5-inggris-s2-health-compare';
import { sd6MtkS1PecahanRasioLesson } from './sd/sd6-mtk-s1-pecahan-rasio';
import { sd6MtkS2KubusPeluangLesson } from './sd/sd6-mtk-s2-kubus-peluang';
import { sd6IpasS1TataSuryaLesson } from './sd/sd6-ipas-s1-tatasurya';
import { sd6IpasS2EnergiRangkaLesson } from './sd/sd6-ipas-s2-energi-rangka';
import { sd6BindoS1FormulirEksplanasiLesson } from './sd/sd6-bindo-s1-formulir-eksplanasi';
import { sd6BindoS2BiografiArgumentasiLesson } from './sd/sd6-bindo-s2-biografi-argumentasi';
import { sd6InggrisS1PastTenseLesson } from './sd/sd6-inggris-s1-past-tense';
import { sd6InggrisS2FutureDreamsLesson } from './sd/sd6-inggris-s2-future-dreams';
import { smp7MtkS1AljabarLesson } from './smp7/smp7-mtk-s1-aljabar';
import { smp7MtkS1BilanganLesson } from './smp7/smp7-mtk-s1-bilangan';
import { smp7MtkS1PlsvLesson } from './smp7/smp7-mtk-s1-plsv';
import { smp7IpaS1ZatLesson } from './smp7/smp7-ipa-s1-zat';
import { smp7IpaS1SainsLesson } from './smp7/smp7-ipa-s1-sains';
import { smp7IpaS1SuhuLesson } from './smp7/smp7-ipa-s1-suhu';
import { smp7IpsS1KeluargaLesson } from './smp7/smp7-ips-s1-keluarga';
import { smp7IpsS1InteraksiLesson } from './smp7/smp7-ips-s1-interaksi';
import { smp7BindoS1DeskripsiLesson } from './smp7/smp7-bindo-s1-deskripsi';
import { smp7BindoS1FantasiLesson } from './smp7/smp7-bindo-s1-fantasi';
import { smp7InggrisS1CulinaryLesson } from './smp7/smp7-inggris-s1-culinary';
import { smp7BingS1AboutMeLesson } from './smp7/smp7-bing-s1-aboutme';
import { smp7MtkS2SudutLesson } from './smp7/smp7-mtk-s2-sudut';
import { smp7MtkS2PerbandinganLesson } from './smp7/smp7-mtk-s2-perbandingan';
import { smp7MtkS2DataLesson } from './smp7/smp7-mtk-s2-data';
import { smp7IpaS2EkologiLesson } from './smp7/smp7-ipa-s2-ekologi';
import { smp7IpaS2GerakLesson } from './smp7/smp7-ipa-s2-gerak';
import { smp7IpaS2KlasifikasiLesson } from './smp7/smp7-ipa-s2-klasifikasi';
import { smp7IpaS2TataSuryaLesson } from './smp7/smp7-ipa-s2-tatasurya';
import { smp7IpsS2SdaLesson } from './smp7/smp7-ips-s2-sda';
import { smp7IpsS2FinansialLesson } from './smp7/smp7-ips-s2-finansial';
import { smp7BindoS2ProsedurLesson } from './smp7/smp7-bindo-s2-prosedur';
import { smp7BindoS2BeritaLesson } from './smp7/smp7-bindo-s2-berita';
import { smp7BingS2HomeSchoolLesson } from './smp7/smp7-bing-s2-homeschool';
import { smp8MtkS1PythagorasLesson } from './smp8/smp8-mtk-s1-pythagoras';
import { smp8IpaS2PesawatSederhanaLesson } from './smp8/smp8-ipa-s2-pesawat-sederhana';
import { smp9MtkS2TransformasiLesson } from './smp9/smp9-mtk-s2-transformasi';
import { smp9IpaS2ListrikDinamisLesson } from './smp9/smp9-ipa-s2-listrik-dinamis';
import { sma10MtkS1EksponenLesson } from './sma10/sma10-mtk-s1-eksponen';
import { sma10IpaS1VirusLesson } from './sma10/sma10-ipa-s1-virus';
import { sma10SosS1InteraksiLesson } from './sma10/sma10-sos-s1-interaksi';
import { sma10GeoS1DasarSigLesson } from './sma10/sma10-geo-s1-dasar-sig';
import { sma10JpnS1HajimemashiteLesson } from './sma10/sma10-jpn-s1-hajimemashite';
import { sma11EkoS2InflasiLesson } from './sma11/sma11-eko-s2-inflasi';
import { sma11SosS2MultikulturalLesson } from './sma11/sma11-sos-s2-multikultural';
import { sma11GeoS2MitigasiLesson } from './sma11/sma11-geo-s2-mitigasi';
import { sma12MtkS1KombinatorikaLesson } from './sma12/sma12-mtk-s1-kombinatorika';
import { sma12JpnS1YumeTeLesson } from './sma12/sma12-jpn-s1-yume-te';
import { buildSyllabusPreviewLessons } from '../curriculumMap';

export const SUBJECTS: Subject[] = [
  'Matematika',
  'IPA',
  'IPAS',
  'IPS',
  'Bahasa Indonesia',
  'Bahasa Inggris',
  'Biologi',
  'Fisika',
  'Kimia',
  'Ekonomi',
  'Sejarah',
  'Sosiologi',
  'Geografi',
  'Bahasa Jepang',
];

export const GRADES: GradeLevel[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export const FULL_LESSONS: Lesson[] = [
  // SD Kelas 1 (8 materi lengkap 18 scene · 4 babak — 0 Preview Silabus)
  sd1MtkS1BilanganLesson,
  sd1MtkS1PengukuranLesson,
  sd1MtkS2Bilangan20Lesson,
  sd1MtkS2WaktuDataLesson,
  sd1BindoS1HurufLesson,
  sd1BindoS2CeritaLesson,
  sd1InggrisS1GreetingsLesson,
  sd1InggrisS2ColorsFamilyLesson,
  // SD Kelas 2 (8 materi lengkap 18 scene · 4 babak — 0 Preview Silabus)
  sd2MtkS1PuluhanLesson,
  sd2MtkS1PerkalianLesson,
  sd2MtkS2PecahanUangLesson,
  sd2MtkS2BangunPolaLesson,
  sd2BindoS1PerasaanLesson,
  sd2BindoS2FabelJagaLesson,
  sd2InggrisS1AnimalsHomeLesson,
  sd2InggrisS2DailyLesson,
  // SD Kelas 3 (8 materi lengkap 18 scene · 4 babak — 0 Preview Silabus)
  sd3MtkS1Cacah1000Lesson,
  sd3MtkS2BangunDataLesson,
  sd3IpasS1HewanEkosistemLesson,
  sd3IpasS2EnergiDenahLesson,
  sd3BindoS1CeritaLesson,
  sd3BindoS2IdePokokPosterLesson,
  sd3InggrisS1FoodHobbiesLesson,
  sd3InggrisS2DaysSchoolLesson,
  // SD Kelas 4 (8 materi lengkap 18 scene · 4 babak — 0 Preview Silabus)
  sd4MtkS1PecahanCacahLesson,
  sd4MtkS2LuasVolumeLesson,
  sd4IpasS1TumbuhanLesson,
  sd4IpasS2GayaBudayaLesson,
  sd4BindoS1KalimatHomonimLesson,
  sd4BindoS2InfografikMajasLesson,
  sd4InggrisS1DoingNumbersLesson,
  sd4InggrisS2TimeTransportLesson,
  // SD Kelas 5 (8 materi lengkap 18 scene · 4 babak — 0 Preview Silabus)
  sd5MtkS1PecahanLesson,
  sd5MtkS2SudutDataLesson,
  sd5IpasS1CahayaEkosistemLesson,
  sd5IpasS2OrganPetaLesson,
  sd5BindoS1SinonimMajasLesson,
  sd5BindoS2SurelPidatoLesson,
  sd5InggrisS1TastePricesLesson,
  sd5InggrisS2HealthCompareLesson,
  // SD Kelas 6 (8 materi lengkap 18 halaman · 4 babak — 0 Preview Silabus)
  sd6MtkS1PecahanRasioLesson,
  sd6MtkS2KubusPeluangLesson,
  sd6IpasS1TataSuryaLesson,
  sd6IpasS2EnergiRangkaLesson,
  sd6BindoS1FormulirEksplanasiLesson,
  sd6BindoS2BiografiArgumentasiLesson,
  sd6InggrisS1PastTenseLesson,
  sd6InggrisS2FutureDreamsLesson,
  // SMP Kelas 7 (24 materi lengkap — 0 Preview Silabus!)
  smp7MtkS1AljabarLesson,
  smp7MtkS1BilanganLesson,
  smp7MtkS1PlsvLesson,
  smp7IpaS1ZatLesson,
  smp7IpaS1SainsLesson,
  smp7IpaS1SuhuLesson,
  smp7IpsS1KeluargaLesson,
  smp7IpsS1InteraksiLesson,
  smp7BindoS1DeskripsiLesson,
  smp7BindoS1FantasiLesson,
  smp7InggrisS1CulinaryLesson,
  smp7BingS1AboutMeLesson,
  smp7MtkS2SudutLesson,
  smp7MtkS2PerbandinganLesson,
  smp7MtkS2DataLesson,
  smp7IpaS2EkologiLesson,
  smp7IpaS2GerakLesson,
  smp7IpaS2KlasifikasiLesson,
  smp7IpaS2TataSuryaLesson,
  smp7IpsS2SdaLesson,
  smp7IpsS2FinansialLesson,
  smp7BindoS2ProsedurLesson,
  smp7BindoS2BeritaLesson,
  smp7BingS2HomeSchoolLesson,
  // SMP Kelas 8 (2 materi lengkap 18 scene · 4 babak)
  smp8MtkS1PythagorasLesson,
  smp8IpaS2PesawatSederhanaLesson,
  // SMP Kelas 9 (2 materi lengkap 18 scene · 4 babak)
  smp9MtkS2TransformasiLesson,
  smp9IpaS2ListrikDinamisLesson,
  // SMA Kelas 10, 11, 12 (10 materi lengkap 18 halaman · 4 babak)
  sma10MtkS1EksponenLesson,
  sma10IpaS1VirusLesson,
  sma10SosS1InteraksiLesson,
  sma10GeoS1DasarSigLesson,
  sma10JpnS1HajimemashiteLesson,
  sma11EkoS2InflasiLesson,
  sma11SosS2MultikulturalLesson,
  sma11GeoS2MitigasiLesson,
  sma12MtkS1KombinatorikaLesson,
  sma12JpnS1YumeTeLesson,
];

export const SYLLABUS_PREVIEW_LESSONS: Lesson[] = buildSyllabusPreviewLessons();

export const LESSONS: Lesson[] = [...FULL_LESSONS, ...SYLLABUS_PREVIEW_LESSONS];

export function getLessonById(idOrSlug: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === idOrSlug || l.slug === idOrSlug);
}

export {
  sd1MtkS1BilanganLesson,
  sd1MtkS1PengukuranLesson,
  sd1MtkS2Bilangan20Lesson,
  sd1MtkS2WaktuDataLesson,
  sd1BindoS1HurufLesson,
  sd1BindoS2CeritaLesson,
  sd1InggrisS1GreetingsLesson,
  sd1InggrisS2ColorsFamilyLesson,
  sd2MtkS1PuluhanLesson,
  sd2MtkS1PerkalianLesson,
  sd2MtkS2PecahanUangLesson,
  sd2MtkS2BangunPolaLesson,
  sd2BindoS1PerasaanLesson,
  sd2BindoS2FabelJagaLesson,
  sd2InggrisS1AnimalsHomeLesson,
  sd2InggrisS2DailyLesson,
  sd3MtkS1Cacah1000Lesson,
  sd3MtkS2BangunDataLesson,
  sd3IpasS1HewanEkosistemLesson,
  sd3IpasS2EnergiDenahLesson,
  sd3BindoS1CeritaLesson,
  sd3BindoS2IdePokokPosterLesson,
  sd3InggrisS1FoodHobbiesLesson,
  sd3InggrisS2DaysSchoolLesson,
  sd4MtkS1PecahanCacahLesson,
  sd4MtkS2LuasVolumeLesson,
  sd4IpasS1TumbuhanLesson,
  sd4IpasS2GayaBudayaLesson,
  sd4BindoS1KalimatHomonimLesson,
  sd4BindoS2InfografikMajasLesson,
  sd4InggrisS1DoingNumbersLesson,
  sd4InggrisS2TimeTransportLesson,
  sd5MtkS1PecahanLesson,
  sd5MtkS2SudutDataLesson,
  sd5IpasS1CahayaEkosistemLesson,
  sd5IpasS2OrganPetaLesson,
  sd5BindoS1SinonimMajasLesson,
  sd5BindoS2SurelPidatoLesson,
  sd5InggrisS1TastePricesLesson,
  sd5InggrisS2HealthCompareLesson,
  sd6MtkS1PecahanRasioLesson,
  sd6MtkS2KubusPeluangLesson,
  sd6IpasS1TataSuryaLesson,
  sd6IpasS2EnergiRangkaLesson,
  sd6BindoS1FormulirEksplanasiLesson,
  sd6BindoS2BiografiArgumentasiLesson,
  sd6InggrisS1PastTenseLesson,
  sd6InggrisS2FutureDreamsLesson,
  smp7MtkS1AljabarLesson,
  smp7MtkS1BilanganLesson,
  smp7MtkS1PlsvLesson,
  smp7IpaS1ZatLesson,
  smp7IpaS1SainsLesson,
  smp7IpaS1SuhuLesson,
  smp7IpsS1KeluargaLesson,
  smp7IpsS1InteraksiLesson,
  smp7BindoS1DeskripsiLesson,
  smp7BindoS1FantasiLesson,
  smp7InggrisS1CulinaryLesson,
  smp7BingS1AboutMeLesson,
  smp7MtkS2SudutLesson,
  smp7MtkS2PerbandinganLesson,
  smp7MtkS2DataLesson,
  smp7IpaS2EkologiLesson,
  smp7IpaS2GerakLesson,
  smp7IpaS2KlasifikasiLesson,
  smp7IpaS2TataSuryaLesson,
  smp7IpsS2SdaLesson,
  smp7IpsS2FinansialLesson,
  smp7BindoS2ProsedurLesson,
  smp7BindoS2BeritaLesson,
  smp7BingS2HomeSchoolLesson,
  smp8MtkS1PythagorasLesson,
  smp8IpaS2PesawatSederhanaLesson,
  smp9MtkS2TransformasiLesson,
  smp9IpaS2ListrikDinamisLesson,
  sma10MtkS1EksponenLesson,
  sma10IpaS1VirusLesson,
  sma10SosS1InteraksiLesson,
  sma10GeoS1DasarSigLesson,
  sma10JpnS1HajimemashiteLesson,
  sma11EkoS2InflasiLesson,
  sma11SosS2MultikulturalLesson,
  sma11GeoS2MitigasiLesson,
  sma12MtkS1KombinatorikaLesson,
  sma12JpnS1YumeTeLesson,
};
