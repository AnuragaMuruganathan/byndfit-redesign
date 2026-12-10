// Resizes and compresses the original BYND photos into small WebP files in public/img.
// Usage: node scripts/optimize-images.mjs <folder-with-originals>
// Originals are never copied into the repo; only the optimised WebP output is.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const src = process.argv[2];
if (!src) throw new Error('Pass the folder that holds the original photos');
const out = path.resolve('public/img');
fs.mkdirSync(out, { recursive: true });

// name -> [original file, widths]
const HERO = [1920, 1280, 768];
const WIDE = [1440, 960, 640];
const TILE = [960, 640];
const THUMB = [720, 480];

const map = {
  'hero-gym': ['115da519763a9693c21bed9fb475ab49_6ed62352b0.jpeg', HERO],
  'hero-team': ['BYND_Acticity_026_d84ee5563d.JPG', HERO],
  'hero-run': ['BYND_Acticity_087_f2f2e9dc69.JPG', HERO],
  'hero-pool': ['BYND_Acticity_304_25feb6b10d.jpg', HERO],
  'about-bikes': ['2216972e3e2ec2ba6b48f1cdd8b7cced_7010f96a85.jpeg', TILE],
  'about-team': ['98a5305998a515e00de0d81bf0896380_a5198cdaef.jpeg', WIDE],
  'about-rings': ['BYND_Acticity_011_d1b17945c2.JPG', TILE],
  'about-wall': ['BYND_Acticity_055_8818f5b803.jpg', TILE],
  'train-open': ['BYND_Acticity_048_f49b486025.JPG', WIDE],
  'train-class': ['BYND_Acticity_070_e807133765.JPG', WIDE],
  'train-pt': ['BYND_Acticity_035_76a997834c.JPG', WIDE],
  'train-fit': ['BYND_Acticity_082_0e3b68f660.JPG', WIDE],
  'fac-lap': ['BYND_Acticity_184_c1e0ded72d.JPG', WIDE],
  'fac-ice': ['5ef5ec9c505b3c746e9e07c2af2f6a35_3b2c336b52.jpeg', WIDE],
  'fac-magnesium': ['8_23e9380955.jpg', WIDE],
  'fac-chill': ['BYND_Acticity_095_4684cbba34.JPG', WIDE],
  'fac-poolside': ['7d741fdbfff13df6ec45a85b305e76c2_8c5c2a869c.jpeg', WIDE],
  'member-bell': ['BYND_Acticity_134_8f45b34705.JPG', WIDE],
  'visit-wall': ['BYND_Acticity_019_24adf0c0fd.JPG', HERO],
  'g-01': ['BYND_Acticity_003_436059ed34.JPG', THUMB],
  'g-02': ['BYND_Acticity_024_bdfc7eaf43.JPG', THUMB],
  'g-03': ['BYND_Acticity_049_6fbef221ce.JPG', THUMB],
  'g-04': ['BYND_Acticity_060_ad5d96a515.JPG', THUMB],
  'g-05': ['BYND_Acticity_091_dedd127e31.JPG', THUMB],
  'g-06': ['BYND_Acticity_111_3eff956d56.JPG', THUMB],
  'g-07': ['BYND_Acticity_112_c5a4be80b6.JPG', THUMB],
  'g-08': ['BYND_Acticity_124_124d05cdd1.JPG', THUMB],
  'g-09': ['BYND_Acticity_139_a0e64cbcbf.JPG', THUMB],
  'g-10': ['BYND_Acticity_150_1a6a33aa51.JPG', THUMB],
  'g-11': ['BYND_Acticity_152_5f2956af3f.JPG', THUMB],
  'g-12': ['BYND_Acticity_181_e179e472e0.JPG', THUMB],
  'g-13': ['BYND_Acticity_176_15589d49b1.JPG', THUMB],
  'g-14': ['BYND_Acticity_191_4ae3d426ad.JPG', THUMB],
  'g-15': ['BYND_Acticity_199_f9dbb26721.JPG', THUMB],
  'g-16': ['BYND_Acticity_200_c5287048be.JPG', THUMB],
  'g-17': ['BYND_Acticity_057_93c2992dcd.JPG', THUMB],
  'g-18': ['BYND_Acticity_010_75fbbb3904.JPG', THUMB],
};

// Portrait crops for phones, so a 390px-wide screen never downloads a landscape 1280px file.
const MOBILE = {
  'hero-gym-m': ['115da519763a9693c21bed9fb475ab49_6ed62352b0.jpeg', 0.5],
  'hero-team-m': ['BYND_Acticity_026_d84ee5563d.JPG', 0.5],
  'hero-run-m': ['BYND_Acticity_087_f2f2e9dc69.JPG', 0.5],
  'hero-pool-m': ['BYND_Acticity_304_25feb6b10d.jpg', 0.42],
};
const MOBILE_W = [900, 600];

const manifest = {};
let total = 0;
for (const [name, [file, widths]] of Object.entries(map)) {
  const input = sharp(path.join(src, file)).rotate();
  const meta = await input.metadata();
  const ratio = meta.height / meta.width;
  const done = [];
  for (const w of widths) {
    const width = Math.min(w, meta.width);
    const dest = path.join(out, `${name}-${width}.webp`);
    const info = await sharp(path.join(src, file)).rotate().resize({ width }).webp({ quality: 68, effort: 6 }).toFile(dest);
    total += info.size;
    done.push(width);
  }
  const [w0] = done;
  manifest[name] = { widths: done, w: w0, h: Math.round(w0 * ratio) };
}
for (const [name, [file, fx]] of Object.entries(MOBILE)) {
  const meta = await sharp(path.join(src, file)).rotate().metadata();
  const H = meta.height, W = Math.round(H * 9 / 16);
  const left = Math.max(0, Math.min(meta.width - W, Math.round(meta.width * fx - W / 2)));
  const done = [];
  for (const w of MOBILE_W) {
    const info = await sharp(path.join(src, file)).rotate().extract({ left, top: 0, width: W, height: H }).resize({ width: w }).webp({ quality: 66, effort: 6 }).toFile(path.join(out, `${name}-${w}.webp`));
    total += info.size; done.push(w);
  }
  manifest[name] = { widths: done, w: done[0], h: Math.round(done[0] * 16 / 9) };
}
fs.writeFileSync('src/lib/images.json', JSON.stringify(manifest, null, 1));
console.log('files:', Object.values(manifest).reduce((n, m) => n + m.widths.length, 0), 'total KB:', Math.round(total / 1024));
