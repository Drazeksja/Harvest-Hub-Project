import { supabase } from '../lib/supabaseClient';
import obatData from '../data/obat';
import alatData from '../data/alat';
import { penyakitData } from '../data/penyakit';

export const seedDatabase = async () => {
  console.log('Checking database status...');

  try {
    // 1. Seed Obat
    const { count: obatCount, error: obatCountError } = await supabase
      .from('obat')
      .select('*', { count: 'exact', head: true });

    if (obatCountError) throw obatCountError;

    if (obatCount === 0) {
      console.log('Seeding Obat data...');
      // Clean data: remove ID (let DB generate it) and fix Image key
      const cleanedObat = obatData.map(({ id, Image, ...rest }) => ({
        ...rest,
        foto: Image || rest.foto, // Use Image if foto is missing (fix typo in data)
        created_at: new Date().toISOString()
      }));
      
      const { error: seedError } = await supabase.from('obat').insert(cleanedObat);
      if (seedError) console.error('Error seeding obat:', seedError);
      else console.log('Obat seeded successfully');
    }

    // 2. Seed Alat
    const { count: alatCount, error: alatCountError } = await supabase
      .from('alat')
      .select('*', { count: 'exact', head: true });

    if (alatCountError) throw alatCountError;

    if (alatCount === 0) {
      console.log('Seeding Alat data...');
      const cleanedAlat = alatData.map(({ id, ...rest }) => ({
        ...rest,
        created_at: new Date().toISOString()
      }));
      
      const { error: seedError } = await supabase.from('alat').insert(cleanedAlat);
      if (seedError) console.error('Error seeding alat:', seedError);
      else console.log('Alat seeded successfully');
    }

    // 3. Seed Penyakit
    const { count: penyakitCount, error: penyakitCountError } = await supabase
      .from('penyakit')
      .select('*', { count: 'exact', head: true });

    if (penyakitCountError) throw penyakitCountError;

    if (penyakitCount === 0) {
      console.log('Seeding Penyakit data...');
      const cleanedPenyakit = penyakitData.map(({ id, ...rest }) => ({
        ...rest,
        created_at: new Date().toISOString()
      }));
      
      const { error: seedError } = await supabase.from('penyakit').insert(cleanedPenyakit);
      if (seedError) console.error('Error seeding penyakit:', seedError);
      else console.log('Penyakit seeded successfully');
    }

    console.log('Database check complete.');
  } catch (error) {
    console.error('Error during database seeding:', error);
  }
};
