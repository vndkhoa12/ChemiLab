import { Chemical, ReactionRule } from './types';

export const CHEMICALS: Chemical[] = [
  // --- 1. METALS ---
  { id: 'K', name: 'Potassium', symbol: 'K', formula: 'K', color: '#D1D5DB', category: 'metal', state: 'solid' },
  { id: 'Na', name: 'Sodium', symbol: 'Na', formula: 'Na', color: '#D1D5DB', category: 'metal', state: 'solid' },
  { id: 'Ba', name: 'Barium', symbol: 'Ba', formula: 'Ba', color: '#E5E7EB', category: 'metal', state: 'solid' },
  { id: 'Ca', name: 'Calcium', symbol: 'Ca', formula: 'Ca', color: '#E5E7EB', category: 'metal', state: 'solid' },
  { id: 'Mg', name: 'Magnesium', symbol: 'Mg', formula: 'Mg', color: '#F3F4F6', category: 'metal', state: 'solid' },
  { id: 'Al', name: 'Aluminum', symbol: 'Al', formula: 'Al', color: '#E5E7EB', category: 'metal', state: 'solid' },
  { id: 'Zn', name: 'Zinc', symbol: 'Zn', formula: 'Zn', color: '#9CA3AF', category: 'metal', state: 'solid' },
  { id: 'Fe', name: 'Iron', symbol: 'Fe', formula: 'Fe', color: '#4B5563', category: 'metal', state: 'solid' },
  { id: 'Cu', name: 'Copper', symbol: 'Cu', formula: 'Cu', color: '#B45309', category: 'metal', state: 'solid' },
  { id: 'Ag', name: 'Silver', symbol: 'Ag', formula: 'Ag', color: '#F9FAFB', category: 'metal', state: 'solid' },
  { id: 'Au', name: 'Gold', symbol: 'Au', formula: 'Au', color: '#FACC15', category: 'metal', state: 'solid' },
  { id: 'Pb', name: 'Lead', symbol: 'Pb', formula: 'Pb', color: '#6B7280', category: 'metal', state: 'solid' },

  // --- 2. NON-METALS & GASES ---
  { id: 'H2', name: 'Hydrogen', symbol: 'H₂', formula: 'H<sub>2</sub>', color: '#FFFFFF', category: 'gas', state: 'gas' },
  { id: 'O2', name: 'Oxygen', symbol: 'O₂', formula: 'O<sub>2</sub>', color: '#FFFFFF', category: 'gas', state: 'gas' },
  { id: 'N2', name: 'Nitrogen', symbol: 'N₂', formula: 'N<sub>2</sub>', color: '#FFFFFF', category: 'gas', state: 'gas' },
  { id: 'Cl2', name: 'Chlorine', symbol: 'Cl₂', formula: 'Cl<sub>2</sub>', color: '#D9F99D', category: 'gas', state: 'gas' }, // Pale yellow-green
  { id: 'NO', name: 'Nitric Oxide', symbol: 'NO', formula: 'NO', color: '#F3F4F6', category: 'oxide', state: 'gas' }, // Colorless
  { id: 'NO2', name: 'Nitrogen Dioxide', symbol: 'NO₂', formula: 'NO<sub>2</sub>', color: '#92400E', category: 'oxide', state: 'gas' }, // Red-brown
  { id: 'N2O', name: 'Nitrous Oxide', symbol: 'N₂O', formula: 'N<sub>2</sub>O', color: '#F3F4F6', category: 'oxide', state: 'gas' },
  { id: 'NH3', name: 'Ammonia', symbol: 'NH₃', formula: 'NH<sub>3</sub>', color: '#F3F4F6', category: 'gas', state: 'gas' }, // Pungent
  { id: 'CO2', name: 'Carbon Dioxide', symbol: 'CO₂', formula: 'CO<sub>2</sub>', color: '#FFFFFF', category: 'oxide', state: 'gas' },
  { id: 'SO2', name: 'Sulfur Dioxide', symbol: 'SO₂', formula: 'SO<sub>2</sub>', color: '#FFFFFF', category: 'oxide', state: 'gas' },
  { id: 'S', name: 'Sulfur', symbol: 'S', formula: 'S', color: '#FEF08A', category: 'non-metal', state: 'solid' },
  { id: 'C', name: 'Carbon', symbol: 'C', formula: 'C', color: '#1F2937', category: 'non-metal', state: 'solid' },
  { id: 'P', name: 'Phosphorus', symbol: 'P', formula: 'P', color: '#B91C1C', category: 'non-metal', state: 'solid' },

  // --- 3. ACIDS ---
  { id: 'HCl', name: 'Hydrochloric Acid', symbol: 'HCl', formula: 'HCl', color: '#FFFFFF', category: 'acid', state: 'liquid' },
  { id: 'H2SO4', name: 'Sulfuric Acid', symbol: 'H₂SO₄', formula: 'H<sub>2</sub>SO<sub>4</sub>', color: '#FFFFFF', category: 'acid', state: 'liquid' },
  { id: 'HNO3', name: 'Nitric Acid', symbol: 'HNO₃', formula: 'HNO<sub>3</sub>', color: '#FFFFFF', category: 'acid', state: 'liquid' },
  { id: 'H3PO4', name: 'Phosphoric Acid', symbol: 'H₃PO₄', formula: 'H<sub>3</sub>PO<sub>4</sub>', color: '#FFFFFF', category: 'acid', state: 'liquid' },

  // --- 4. BASES ---
  { id: 'NaOH', name: 'Sodium Hydroxide', symbol: 'NaOH', formula: 'NaOH', color: '#FFFFFF', category: 'base', state: 'solid' },
  { id: 'KOH', name: 'Potassium Hydroxide', symbol: 'KOH', formula: 'KOH', color: '#FFFFFF', category: 'base', state: 'solid' },
  { id: 'Ba(OH)2', name: 'Barium Hydroxide', symbol: 'Ba(OH)₂', formula: 'Ba(OH)<sub>2</sub>', color: '#FFFFFF', category: 'base', state: 'solid' },
  { id: 'Ca(OH)2', name: 'Calcium Hydroxide', symbol: 'Ca(OH)₂', formula: 'Ca(OH)<sub>2</sub>', color: '#FFFFFF', category: 'base', state: 'liquid' },
  { id: 'Cu(OH)2', name: 'Copper(II) Hydroxide', symbol: 'Cu(OH)₂', formula: 'Cu(OH)<sub>2</sub>', color: '#3B82F6', category: 'base', state: 'solid' }, // Blue
  { id: 'Fe(OH)3', name: 'Iron(III) Hydroxide', symbol: 'Fe(OH)₃', formula: 'Fe(OH)<sub>3</sub>', color: '#B45309', category: 'base', state: 'solid' }, // Red-brown

  // --- 5. SALTS & OXIDES ---
  { id: 'NaCl', name: 'Sodium Chloride', symbol: 'NaCl', formula: 'NaCl', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'KClO3', name: 'Potassium Chlorate', symbol: 'KClO₃', formula: 'KClO<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'MnO2', name: 'Manganese Dioxide', symbol: 'MnO₂', formula: 'MnO<sub>2</sub>', color: '#000000', category: 'oxide', state: 'solid' },
  { id: 'CuO', name: 'Copper(II) Oxide', symbol: 'CuO', formula: 'CuO', color: '#000000', category: 'oxide', state: 'solid' },
  { id: 'Fe2O3', name: 'Iron(III) Oxide', symbol: 'Fe₂O₃', formula: 'Fe<sub>2</sub>O<sub>3</sub>', color: '#991B1B', category: 'oxide', state: 'solid' },
  { id: 'Fe3O4', name: 'Iron(II,III) Oxide', symbol: 'Fe₃O₄', formula: 'Fe<sub>3</sub>O<sub>4</sub>', color: '#1F2937', category: 'oxide', state: 'solid' },
  { id: 'CuSO4', name: 'Copper Sulfate', symbol: 'CuSO₄', formula: 'CuSO<sub>4</sub>', color: '#2563EB', category: 'salt', state: 'solid' },
  { id: 'NH4Cl', name: 'Ammonium Chloride', symbol: 'NH₄Cl', formula: 'NH<sub>4</sub>Cl', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'NH4NO3', name: 'Ammonium Nitrate', symbol: 'NH₄NO₃', formula: 'NH<sub>4</sub>NO<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'AgNO3', name: 'Silver Nitrate', symbol: 'AgNO₃', formula: 'AgNO<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'AgCl', name: 'Silver Chloride', symbol: 'AgCl', formula: 'AgCl', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'BaSO4', name: 'Barium Sulfate', symbol: 'BaSO₄', formula: 'BaSO<sub>4</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'CaCO3', name: 'Calcium Carbonate', symbol: 'CaCO₃', formula: 'CaCO<sub>3</sub>', color: '#F3F4F6', category: 'salt', state: 'solid' },
  { id: 'Cu(NO3)2', name: 'Copper(II) Nitrate', symbol: 'Cu(NO₃)₂', formula: 'Cu(NO<sub>3</sub>)<sub>2</sub>', color: '#3B82F6', category: 'salt', state: 'solid' },
  { id: 'FeCl3', name: 'Iron(III) Chloride', symbol: 'FeCl₃', formula: 'FeCl<sub>3</sub>', color: '#FCD34D', category: 'salt', state: 'solid' },
  
  // --- ADDITIONAL REQUIRED PRODUCTS ---
  { id: 'KCl', name: 'Potassium Chloride', symbol: 'KCl', formula: 'KCl', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'CaO', name: 'Calcium Oxide', symbol: 'CaO', formula: 'CaO', color: '#FFFFFF', category: 'oxide', state: 'solid' },
  { id: 'FeCl2', name: 'Iron(II) Chloride', symbol: 'FeCl₂', formula: 'FeCl<sub>2</sub>', color: '#86EFAC', category: 'salt', state: 'solid' },
  { id: 'Na2SO4', name: 'Sodium Sulfate', symbol: 'Na₂SO₄', formula: 'Na<sub>2</sub>SO<sub>4</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'Fe(NO3)3', name: 'Iron(III) Nitrate', symbol: 'Fe(NO₃)₃', formula: 'Fe(NO<sub>3</sub>)<sub>3</sub>', color: '#FED7AA', category: 'salt', state: 'solid' },

  // --- NEW ADDITIONS (SO3 & Reagents) ---
  { id: 'H2O', name: 'Water', symbol: 'H₂O', formula: 'H<sub>2</sub>O', color: '#FFFFFF', category: 'liquid', state: 'liquid' },
  { id: 'SO3', name: 'Sulfur Trioxide', symbol: 'SO₃', formula: 'SO<sub>3</sub>', color: '#F3F4F6', category: 'oxide', state: 'liquid' },
  { id: 'V2O5', name: 'Vanadium(V) Oxide', symbol: 'V₂O₅', formula: 'V<sub>2</sub>O<sub>5</sub>', color: '#F97316', category: 'catalyst', state: 'solid' },

  // --- NEW REDOX ADDITIONS (Oxides, Salts, Sulfides) ---
  { id: 'Na2O', name: 'Sodium Oxide', symbol: 'Na₂O', formula: 'Na<sub>2</sub>O', color: '#FFFFFF', category: 'oxide', state: 'solid' },
  { id: 'MgO', name: 'Magnesium Oxide', symbol: 'MgO', formula: 'MgO', color: '#FFFFFF', category: 'oxide', state: 'solid' },
  { id: 'ZnO', name: 'Zinc Oxide', symbol: 'ZnO', formula: 'ZnO', color: '#FFFFFF', category: 'oxide', state: 'solid' },
  { id: 'Al2O3', name: 'Aluminum Oxide', symbol: 'Al₂O₃', formula: 'Al<sub>2</sub>O<sub>3</sub>', color: '#FFFFFF', category: 'oxide', state: 'solid' },

  { id: 'AlCl3', name: 'Aluminum Chloride', symbol: 'AlCl₃', formula: 'AlCl<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'ZnCl2', name: 'Zinc Chloride', symbol: 'ZnCl₂', formula: 'ZnCl<sub>2</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'MgCl2', name: 'Magnesium Chloride', symbol: 'MgCl₂', formula: 'MgCl<sub>2</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'CuCl2', name: 'Copper(II) Chloride', symbol: 'CuCl₂', formula: 'CuCl<sub>2</sub>', color: '#0D9488', category: 'salt', state: 'solid' }, // Teal/Blue-Green

  { id: 'Al2(SO4)3', name: 'Aluminum Sulfate', symbol: 'Al₂(SO₄)₃', formula: 'Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'Fe2(SO4)3', name: 'Iron(III) Sulfate', symbol: 'Fe₂(SO₄)₃', formula: 'Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>', color: '#FEF08A', category: 'salt', state: 'solid' }, // Yellowish
  { id: 'ZnSO4', name: 'Zinc Sulfate', symbol: 'ZnSO₄', formula: 'ZnSO<sub>4</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'FeSO4', name: 'Iron(II) Sulfate', symbol: 'FeSO₄', formula: 'FeSO<sub>4</sub>', color: '#86EFAC', category: 'salt', state: 'solid' }, // Green

  { id: 'Ba(NO3)2', name: 'Barium Nitrate', symbol: 'Ba(NO₃)₂', formula: 'Ba(NO<sub>3</sub>)<sub>2</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'FeS', name: 'Iron(II) Sulfide', symbol: 'FeS', formula: 'FeS', color: '#1F2937', category: 'salt', state: 'solid' }, // Black

  { id: 'KMnO4', name: 'Potassium Permanganate', symbol: 'KMnO₄', formula: 'KMnO<sub>4</sub>', color: '#7E22CE', category: 'salt', state: 'solid' }, // Purple
  { id: 'K2MnO4', name: 'Potassium Manganate', symbol: 'K₂MnO₄', formula: 'K<sub>2</sub>MnO<sub>4</sub>', color: '#15803D', category: 'salt', state: 'solid' }, // Green
];

export const REACTIONS: ReactionRule[] = [
  // --- 1. METAL + NON-METAL ---
  { inputs: [{ id: 'Na' }, { id: 'O2' }], outputs: ['Na2O'], conditions: { heat: true }, log: '4Na + O₂ → 2Na₂O (Lửa vàng sáng chói)' },
  { inputs: [{ id: 'Na' }, { id: 'Cl2' }], outputs: ['NaCl'], conditions: { heat: true }, log: '2Na + Cl₂ → 2NaCl (Khói trắng)' },
  { inputs: [{ id: 'Mg' }, { id: 'O2' }], outputs: ['MgO'], conditions: { heat: true }, log: '2Mg + O₂ → 2MgO (Ánh sáng trắng chói lòa)' },
  { inputs: [{ id: 'Al' }, { id: 'O2' }], outputs: ['Al2O3'], conditions: { heat: true }, log: '4Al + 3O₂ → 2Al₂O₃ (Tỏa nhiệt mạnh)' },
  { inputs: [{ id: 'Al' }, { id: 'Cl2' }], outputs: ['AlCl3'], conditions: { heat: true }, log: '2Al + 3Cl₂ → 2AlCl₃ (Cháy tạo sản phẩm trắng)' },
  { inputs: [{ id: 'Zn' }, { id: 'O2' }], outputs: ['ZnO'], conditions: { heat: true }, log: '2Zn + O₂ → 2ZnO (Tạo ra khói trắng)' },
  { inputs: [{ id: 'Fe' }, { id: 'O2' }], outputs: ['Fe3O4'], conditions: { heat: true }, log: '3Fe + 2O₂ → Fe₃O₄ (Phản ứng cháy với tia lửa)' },
  { inputs: [{ id: 'Fe' }, { id: 'Cl2' }], outputs: ['FeCl3'], conditions: { heat: true }, log: '2Fe + 3Cl₂ → 2FeCl₃ (Khói nâu)' },
  { inputs: [{ id: 'Fe' }, { id: 'S' }], outputs: ['FeS'], conditions: { heat: true }, log: 'Fe + S → FeS (Chất rắn đen)' },
  { inputs: [{ id: 'Cu' }, { id: 'O2' }], outputs: ['CuO'], conditions: { heat: true }, log: '2Cu + O₂ → 2CuO (Chuyển thành màu đen)' },
  { inputs: [{ id: 'Cu' }, { id: 'Cl2' }], outputs: ['CuCl2'], conditions: { heat: true }, log: 'Cu + Cl₂ → CuCl₂ (Tạo tinh thể xanh)' },

  // --- 2. METAL + ACID (Dilute/Standard) -> H2 ---
  { inputs: [{ id: 'Na' }, { id: 'HCl' }], outputs: ['NaCl', 'H2'], conditions: {}, log: '2Na + 2HCl → 2NaCl + H₂↑ (Phản ứng mạnh mẽ)' },
  { inputs: [{ id: 'Mg' }, { id: 'HCl' }], outputs: ['MgCl2', 'H2'], conditions: {}, log: 'Mg + 2HCl → MgCl₂ + H₂↑' },
  { inputs: [{ id: 'Al' }, { id: 'H2SO4' }], outputs: ['Al2(SO4)3', 'H2'], conditions: {}, log: '2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂↑' },
  { inputs: [{ id: 'Fe' }, { id: 'HCl' }], outputs: ['FeCl2', 'H2'], conditions: {}, log: 'Fe + 2HCl → FeCl₂ + H₂↑' },
  { inputs: [{ id: 'Zn' }, { id: 'H2SO4' }], outputs: ['ZnSO4', 'H2'], conditions: {}, log: 'Zn + H₂SO₄ → ZnSO₄ + H₂↑' },

  // --- 3. METAL + OXIDIZING ACID (HNO3, H2SO4 Conc) ---
  { inputs: [{ id: 'Cu' }, { id: 'HNO3' }], outputs: ['Cu(NO3)2', 'NO', 'H2O'], conditions: {}, log: '3Cu + 8HNO₃(loãng) → 3Cu(NO₃)₂ + 2NO↑ + 4H₂O (Khí không màu hóa nâu)' },
  { inputs: [{ id: 'Cu' }, { id: 'H2SO4' }], outputs: ['CuSO4', 'SO2', 'H2O'], conditions: { heat: true }, log: 'Cu + 2H₂SO₄(đặc) → CuSO₄ + SO₂↑ + 2H₂O (Khí mùi hắc)' },
  { inputs: [{ id: 'Fe' }, { id: 'HNO3' }], outputs: ['Fe(NO3)3', 'NO2', 'H2O'], conditions: { heat: true }, log: 'Fe + 6HNO₃(đặc) → Fe(NO₃)₃ + 3NO₂↑ + 3H₂O (Khí màu nâu đỏ)' },
  { inputs: [{ id: 'Fe' }, { id: 'H2SO4' }], outputs: ['Fe2(SO4)3', 'SO2', 'H2O'], conditions: { heat: true }, log: '2Fe + 6H₂SO₄(đặc) → Fe₂(SO₄)₃ + 3SO₂↑ + 6H₂O' },
  { inputs: [{ id: 'Ag' }, { id: 'HNO3' }], outputs: ['AgNO3', 'NO2', 'H2O'], conditions: {}, log: 'Ag + 2HNO₃(đặc) → AgNO₃ + NO₂↑ + H₂O (Khí màu nâu đỏ)' },

  // --- 4. PYROMETALLURGY & DISPLACEMENT ---
  { inputs: [{ id: 'CuO' }, { id: 'H2' }], outputs: ['Cu', 'H2O'], conditions: { heat: true }, log: 'CuO + H₂ → Cu + H₂O (Khử oxit kim loại)' },
  { inputs: [{ id: 'Fe2O3' }, { id: 'H2' }], outputs: ['Fe', 'H2O'], conditions: { heat: true }, log: 'Fe₂O₃ + 3H₂ → 2Fe + 3H₂O (Khử oxit sắt)' },
  { inputs: [{ id: 'Al' }, { id: 'Fe2O3' }], outputs: ['Al2O3', 'Fe'], conditions: { heat: true }, log: '2Al + Fe₂O₃ → Al₂O₃ + 2Fe (Phản ứng nhiệt nhôm)' },
  { inputs: [{ id: 'Fe' }, { id: 'CuSO4' }], outputs: ['FeSO4', 'Cu'], conditions: {}, log: 'Fe + CuSO₄ → FeSO₄ + Cu (Kim loại mạnh đẩy yếu)' },
  { inputs: [{ id: 'Cu' }, { id: 'AgNO3' }], outputs: ['Cu(NO3)2', 'Ag'], conditions: {}, log: 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag (Tạo tinh thể bạc)' },
  { inputs: [{ id: 'Zn' }, { id: 'FeCl2' }], outputs: ['ZnCl2', 'Fe'], conditions: {}, log: 'Zn + FeCl₂ → ZnCl₂ + Fe' },

  // --- 5. GAS/DECOMPOSITION REDOX ---
  { inputs: [{ id: 'H2' }, { id: 'O2' }], outputs: ['H2O'], conditions: { heat: true }, log: '2H₂ + O₂ → 2H₂O (Phản ứng nổ)' },
  { inputs: [{ id: 'H2' }, { id: 'Cl2' }], outputs: ['HCl'], conditions: { heat: true }, log: 'H₂ + Cl₂ → 2HCl' },
  { inputs: [{ id: 'N2' }, { id: 'H2' }], outputs: ['NH3'], conditions: { heat: true, catalyst: 'Fe' }, log: 'N₂ + 3H₂ ⇌ 2NH₃ (Tổng hợp Amoniac)' },
  { inputs: [{ id: 'KClO3' }], outputs: ['KCl', 'O2'], conditions: { heat: true, catalyst: 'MnO2' }, log: '2KClO₃ → 2KCl + 3O₂↑ (Điều chế Oxi)' },
  { inputs: [{ id: 'KMnO4' }], outputs: ['K2MnO4', 'MnO2', 'O2'], conditions: { heat: true }, log: '2KMnO₄ → K₂MnO₄ + MnO₂ + O₂↑ (Điều chế Oxi)' }
];

export const CATALYSTS = CHEMICALS.filter(c => c.category === 'catalyst');