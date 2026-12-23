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
  { id: 'CO', name: 'Carbon Monoxide', symbol: 'CO', formula: 'CO', color: '#F3F4F6', category: 'oxide', state: 'gas' }, // Colorless
  { id: 'CO2', name: 'Carbon Dioxide', symbol: 'CO₂', formula: 'CO<sub>2</sub>', color: '#FFFFFF', category: 'oxide', state: 'gas' },
  { id: 'SO2', name: 'Sulfur Dioxide', symbol: 'SO₂', formula: 'SO<sub>2</sub>', color: '#FFFFFF', category: 'oxide', state: 'gas' },
  { id: 'H2S', name: 'Hydrogen Sulfide', symbol: 'H₂S', formula: 'H<sub>2</sub>S', color: '#F3F4F6', category: 'gas', state: 'gas' }, // Rotten egg odor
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
  { id: 'Mg(OH)2', name: 'Magnesium Hydroxide', symbol: 'Mg(OH)₂', formula: 'Mg(OH)<sub>2</sub>', color: '#F3F4F6', category: 'base', state: 'solid' },
  { id: 'Al(OH)3', name: 'Aluminum Hydroxide', symbol: 'Al(OH)₃', formula: 'Al(OH)<sub>3</sub>', color: '#F3F4F6', category: 'base', state: 'solid' },
  { id: 'Zn(OH)2', name: 'Zinc Hydroxide', symbol: 'Zn(OH)₂', formula: 'Zn(OH)<sub>2</sub>', color: '#F3F4F6', category: 'base', state: 'solid' },
  { id: 'Cu(OH)2', name: 'Copper(II) Hydroxide', symbol: 'Cu(OH)₂', formula: 'Cu(OH)<sub>2</sub>', color: '#3B82F6', category: 'base', state: 'solid' }, // Blue
  { id: 'Fe(OH)2', name: 'Iron(II) Hydroxide', symbol: 'Fe(OH)₂', formula: 'Fe(OH)<sub>2</sub>', color: '#BBF7D0', category: 'base', state: 'solid' }, // Pale green
  { id: 'Fe(OH)3', name: 'Iron(III) Hydroxide', symbol: 'Fe(OH)₃', formula: 'Fe(OH)<sub>3</sub>', color: '#B45309', category: 'base', state: 'solid' }, // Red-brown

  // --- 5. LIQUIDS & CATALYSTS ---
  { id: 'H2O', name: 'Water', symbol: 'H₂O', formula: 'H<sub>2</sub>O', color: '#FFFFFF', category: 'liquid', state: 'liquid' },
  { id: 'H2O2', name: 'Hydrogen Peroxide', symbol: 'H₂O₂', formula: 'H<sub>2</sub>O<sub>2</sub>', color: '#EFF6FF', category: 'liquid', state: 'liquid' },
  { id: 'V2O5', name: 'Vanadium(V) Oxide', symbol: 'V₂O₅', formula: 'V<sub>2</sub>O<sub>5</sub>', color: '#F97316', category: 'catalyst', state: 'solid' },

  // --- 6. OXIDES ---
  { id: 'MnO2', name: 'Manganese Dioxide', symbol: 'MnO₂', formula: 'MnO<sub>2</sub>', color: '#000000', category: 'oxide', state: 'solid' },
  { id: 'CuO', name: 'Copper(II) Oxide', symbol: 'CuO', formula: 'CuO', color: '#000000', category: 'oxide', state: 'solid' },
  { id: 'Fe2O3', name: 'Iron(III) Oxide', symbol: 'Fe₂O₃', formula: 'Fe<sub>2</sub>O<sub>3</sub>', color: '#991B1B', category: 'oxide', state: 'solid' },
  { id: 'Fe3O4', name: 'Iron(II,III) Oxide', symbol: 'Fe₃O₄', formula: 'Fe<sub>3</sub>O<sub>4</sub>', color: '#1F2937', category: 'oxide', state: 'solid' },
  { id: 'K2O', name: 'Potassium Oxide', symbol: 'K₂O', formula: 'K<sub>2</sub>O', color: '#F3F4F6', category: 'oxide', state: 'solid' },
  { id: 'Na2O', name: 'Sodium Oxide', symbol: 'Na₂O', formula: 'Na<sub>2</sub>O', color: '#FFFFFF', category: 'oxide', state: 'solid' },
  { id: 'BaO', name: 'Barium Oxide', symbol: 'BaO', formula: 'BaO', color: '#F3F4F6', category: 'oxide', state: 'solid' },
  { id: 'CaO', name: 'Calcium Oxide', symbol: 'CaO', formula: 'CaO', color: '#FFFFFF', category: 'oxide', state: 'solid' },
  { id: 'MgO', name: 'Magnesium Oxide', symbol: 'MgO', formula: 'MgO', color: '#FFFFFF', category: 'oxide', state: 'solid' },
  { id: 'ZnO', name: 'Zinc Oxide', symbol: 'ZnO', formula: 'ZnO', color: '#FFFFFF', category: 'oxide', state: 'solid' },
  { id: 'Al2O3', name: 'Aluminum Oxide', symbol: 'Al₂O₃', formula: 'Al<sub>2</sub>O<sub>3</sub>', color: '#FFFFFF', category: 'oxide', state: 'solid' },
  { id: 'SO3', name: 'Sulfur Trioxide', symbol: 'SO₃', formula: 'SO<sub>3</sub>', color: '#F3F4F6', category: 'oxide', state: 'liquid' },
  { id: 'P2O5', name: 'Phosphorus Pentoxide', symbol: 'P₂O₅', formula: 'P<sub>2</sub>O<sub>5</sub>', color: '#FFFFFF', category: 'oxide', state: 'solid' },

  // --- 7. SALTS ---
  { id: 'NaCl', name: 'Sodium Chloride', symbol: 'NaCl', formula: 'NaCl', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'NaClO', name: 'Sodium Hypochlorite', symbol: 'NaClO', formula: 'NaClO', color: '#FEF9C3', category: 'salt', state: 'liquid' },
  { id: 'KCl', name: 'Potassium Chloride', symbol: 'KCl', formula: 'KCl', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'KClO3', name: 'Potassium Chlorate', symbol: 'KClO₃', formula: 'KClO<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'CaCl2', name: 'Calcium Chloride', symbol: 'CaCl₂', formula: 'CaCl<sub>2</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'BaCl2', name: 'Barium Chloride', symbol: 'BaCl₂', formula: 'BaCl<sub>2</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'MgCl2', name: 'Magnesium Chloride', symbol: 'MgCl₂', formula: 'MgCl<sub>2</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'AlCl3', name: 'Aluminum Chloride', symbol: 'AlCl₃', formula: 'AlCl<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'ZnCl2', name: 'Zinc Chloride', symbol: 'ZnCl₂', formula: 'ZnCl<sub>2</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'FeCl2', name: 'Iron(II) Chloride', symbol: 'FeCl₂', formula: 'FeCl<sub>2</sub>', color: '#86EFAC', category: 'salt', state: 'solid' },
  { id: 'FeCl3', name: 'Iron(III) Chloride', symbol: 'FeCl₃', formula: 'FeCl<sub>3</sub>', color: '#FCD34D', category: 'salt', state: 'solid' },
  { id: 'CuCl2', name: 'Copper(II) Chloride', symbol: 'CuCl₂', formula: 'CuCl<sub>2</sub>', color: '#0D9488', category: 'salt', state: 'solid' }, // Teal/Blue-Green
  { id: 'PbCl2', name: 'Lead(II) Chloride', symbol: 'PbCl₂', formula: 'PbCl<sub>2</sub>', color: '#F3F4F6', category: 'salt', state: 'solid' },
  { id: 'AgCl', name: 'Silver Chloride', symbol: 'AgCl', formula: 'AgCl', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'NH4Cl', name: 'Ammonium Chloride', symbol: 'NH₄Cl', formula: 'NH<sub>4</sub>Cl', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'NH4NO3', name: 'Ammonium Nitrate', symbol: 'NH₄NO₃', formula: 'NH<sub>4</sub>NO<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'NaNO3', name: 'Sodium Nitrate', symbol: 'NaNO₃', formula: 'NaNO<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'KNO3', name: 'Potassium Nitrate', symbol: 'KNO₃', formula: 'KNO<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'Ca(NO3)2', name: 'Calcium Nitrate', symbol: 'Ca(NO₃)₂', formula: 'Ca(NO<sub>3</sub>)<sub>2</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'Ba(NO3)2', name: 'Barium Nitrate', symbol: 'Ba(NO₃)₂', formula: 'Ba(NO<sub>3</sub>)<sub>2</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'Zn(NO3)2', name: 'Zinc Nitrate', symbol: 'Zn(NO₃)₂', formula: 'Zn(NO<sub>3</sub>)<sub>2</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'Cu(NO3)2', name: 'Copper(II) Nitrate', symbol: 'Cu(NO₃)₂', formula: 'Cu(NO<sub>3</sub>)<sub>2</sub>', color: '#3B82F6', category: 'salt', state: 'solid' },
  { id: 'Fe(NO3)3', name: 'Iron(III) Nitrate', symbol: 'Fe(NO₃)₃', formula: 'Fe(NO<sub>3</sub>)<sub>3</sub>', color: '#FED7AA', category: 'salt', state: 'solid' },
  { id: 'Pb(NO3)2', name: 'Lead(II) Nitrate', symbol: 'Pb(NO₃)₂', formula: 'Pb(NO<sub>3</sub>)<sub>2</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'AgNO3', name: 'Silver Nitrate', symbol: 'AgNO₃', formula: 'AgNO<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'Na2SO4', name: 'Sodium Sulfate', symbol: 'Na₂SO₄', formula: 'Na<sub>2</sub>SO<sub>4</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'K2SO4', name: 'Potassium Sulfate', symbol: 'K₂SO₄', formula: 'K<sub>2</sub>SO<sub>4</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'CaSO4', name: 'Calcium Sulfate', symbol: 'CaSO₄', formula: 'CaSO<sub>4</sub>', color: '#F3F4F6', category: 'salt', state: 'solid' },
  { id: 'BaSO4', name: 'Barium Sulfate', symbol: 'BaSO₄', formula: 'BaSO<sub>4</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'MgSO4', name: 'Magnesium Sulfate', symbol: 'MgSO₄', formula: 'MgSO<sub>4</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'Al2(SO4)3', name: 'Aluminum Sulfate', symbol: 'Al₂(SO₄)₃', formula: 'Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'ZnSO4', name: 'Zinc Sulfate', symbol: 'ZnSO₄', formula: 'ZnSO<sub>4</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'FeSO4', name: 'Iron(II) Sulfate', symbol: 'FeSO₄', formula: 'FeSO<sub>4</sub>', color: '#86EFAC', category: 'salt', state: 'solid' }, // Green
  { id: 'Fe2(SO4)3', name: 'Iron(III) Sulfate', symbol: 'Fe₂(SO₄)₃', formula: 'Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub>', color: '#FEF08A', category: 'salt', state: 'solid' }, // Yellowish
  { id: 'CuSO4', name: 'Copper Sulfate', symbol: 'CuSO₄', formula: 'CuSO<sub>4</sub>', color: '#2563EB', category: 'salt', state: 'solid' },
  { id: 'Na2SO3', name: 'Sodium Sulfite', symbol: 'Na₂SO₃', formula: 'Na<sub>2</sub>SO<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'Na2CO3', name: 'Sodium Carbonate', symbol: 'Na₂CO₃', formula: 'Na<sub>2</sub>CO<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'NaHCO3', name: 'Sodium Bicarbonate', symbol: 'NaHCO₃', formula: 'NaHCO<sub>3</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'CaCO3', name: 'Calcium Carbonate', symbol: 'CaCO₃', formula: 'CaCO<sub>3</sub>', color: '#F3F4F6', category: 'salt', state: 'solid' },
  { id: 'BaCO3', name: 'Barium Carbonate', symbol: 'BaCO₃', formula: 'BaCO<sub>3</sub>', color: '#F3F4F6', category: 'salt', state: 'solid' },
  { id: 'Na3PO4', name: 'Sodium Phosphate', symbol: 'Na₃PO₄', formula: 'Na<sub>3</sub>PO<sub>4</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'NaAlO2', name: 'Sodium Aluminate', symbol: 'NaAlO₂', formula: 'NaAlO<sub>2</sub>', color: '#FFFFFF', category: 'salt', state: 'solid' },
  { id: 'FeS', name: 'Iron(II) Sulfide', symbol: 'FeS', formula: 'FeS', color: '#1F2937', category: 'salt', state: 'solid' }, // Black
  { id: 'CuS', name: 'Copper(II) Sulfide', symbol: 'CuS', formula: 'CuS', color: '#111827', category: 'salt', state: 'solid' }, // Black
  { id: 'PbS', name: 'Lead(II) Sulfide', symbol: 'PbS', formula: 'PbS', color: '#111827', category: 'salt', state: 'solid' }, // Black
  { id: 'KMnO4', name: 'Potassium Permanganate', symbol: 'KMnO₄', formula: 'KMnO<sub>4</sub>', color: '#7E22CE', category: 'salt', state: 'solid' }, // Purple
  { id: 'K2MnO4', name: 'Potassium Manganate', symbol: 'K₂MnO₄', formula: 'K<sub>2</sub>MnO<sub>4</sub>', color: '#15803D', category: 'salt', state: 'solid' }, // Green
];

export const REACTIONS: ReactionRule[] = [
  // --- 1. METAL + NON-METAL ---
  { inputs: [{ id: 'K' }, { id: 'O2' }], outputs: ['K2O'], conditions: { heat: true }, log: '4K + O₂ → 2K₂O (Lửa tím nhạt)' },
  { inputs: [{ id: 'K' }, { id: 'Cl2' }], outputs: ['KCl'], conditions: { heat: true }, log: '2K + Cl₂ → 2KCl (Khói trắng)' },
  { inputs: [{ id: 'Na' }, { id: 'O2' }], outputs: ['Na2O'], conditions: { heat: true }, log: '4Na + O₂ → 2Na₂O (Lửa vàng sáng chói)' },
  { inputs: [{ id: 'Na' }, { id: 'Cl2' }], outputs: ['NaCl'], conditions: { heat: true }, log: '2Na + Cl₂ → 2NaCl (Khói trắng)' },
  { inputs: [{ id: 'Ba' }, { id: 'Cl2' }], outputs: ['BaCl2'], conditions: { heat: true }, log: 'Ba + Cl₂ → BaCl₂ (Tạo muối trắng)' },
  { inputs: [{ id: 'Ca' }, { id: 'O2' }], outputs: ['CaO'], conditions: { heat: true }, log: '2Ca + O₂ → 2CaO (Ngọn lửa đỏ cam)' },
  { inputs: [{ id: 'Ca' }, { id: 'Cl2' }], outputs: ['CaCl2'], conditions: { heat: true }, log: 'Ca + Cl₂ → CaCl₂' },
  { inputs: [{ id: 'Mg' }, { id: 'O2' }], outputs: ['MgO'], conditions: { heat: true }, log: '2Mg + O₂ → 2MgO (Ánh sáng trắng chói lòa)' },
  { inputs: [{ id: 'Mg' }, { id: 'Cl2' }], outputs: ['MgCl2'], conditions: { heat: true }, log: 'Mg + Cl₂ → MgCl₂' },
  { inputs: [{ id: 'Al' }, { id: 'O2' }], outputs: ['Al2O3'], conditions: { heat: true }, log: '4Al + 3O₂ → 2Al₂O₃ (Tỏa nhiệt mạnh)' },
  { inputs: [{ id: 'Al' }, { id: 'Cl2' }], outputs: ['AlCl3'], conditions: { heat: true }, log: '2Al + 3Cl₂ → 2AlCl₃ (Cháy tạo sản phẩm trắng)' },
  { inputs: [{ id: 'Zn' }, { id: 'O2' }], outputs: ['ZnO'], conditions: { heat: true }, log: '2Zn + O₂ → 2ZnO (Tạo ra khói trắng)' },
  { inputs: [{ id: 'Zn' }, { id: 'Cl2' }], outputs: ['ZnCl2'], conditions: { heat: true }, log: 'Zn + Cl₂ → ZnCl₂' },
  { inputs: [{ id: 'Fe' }, { id: 'O2' }], outputs: ['Fe3O4'], conditions: { heat: true }, log: '3Fe + 2O₂ → Fe₃O₄ (Phản ứng cháy với tia lửa)' },
  { inputs: [{ id: 'Fe' }, { id: 'Cl2' }], outputs: ['FeCl3'], conditions: { heat: true }, log: '2Fe + 3Cl₂ → 2FeCl₃ (Khói nâu)' },
  { inputs: [{ id: 'Fe' }, { id: 'S' }], outputs: ['FeS'], conditions: { heat: true }, log: 'Fe + S → FeS (Chất rắn đen)' },
  { inputs: [{ id: 'Cu' }, { id: 'O2' }], outputs: ['CuO'], conditions: { heat: true }, log: '2Cu + O₂ → 2CuO (Chuyển thành màu đen)' },
  { inputs: [{ id: 'Cu' }, { id: 'Cl2' }], outputs: ['CuCl2'], conditions: { heat: true }, log: 'Cu + Cl₂ → CuCl₂ (Tạo tinh thể xanh)' },
  { inputs: [{ id: 'Cu' }, { id: 'S' }], outputs: ['CuS'], conditions: { heat: true }, log: 'Cu + S → CuS (Chất rắn đen)' },

  // --- 2. NON-METAL & GAS SYNTHESIS / OXIDATION ---
  { inputs: [{ id: 'H2' }, { id: 'O2' }], outputs: ['H2O'], conditions: { heat: true }, log: '2H₂ + O₂ → 2H₂O (Phản ứng nổ)' },
  { inputs: [{ id: 'H2' }, { id: 'Cl2' }], outputs: ['HCl'], conditions: { heat: true }, log: 'H₂ + Cl₂ → 2HCl' },
  { inputs: [{ id: 'H2' }, { id: 'S' }], outputs: ['H2S'], conditions: { heat: true }, log: 'H₂ + S → H₂S↑ (Khí mùi trứng thối)' },
  { inputs: [{ id: 'N2' }, { id: 'H2' }], outputs: ['NH3'], conditions: { heat: true, catalyst: 'Fe' }, log: 'N₂ + 3H₂ ⇌ 2NH₃ (Tổng hợp Amoniac)' },
  { inputs: [{ id: 'S' }, { id: 'O2' }], outputs: ['SO2'], conditions: { heat: true }, log: 'S + O₂ → SO₂↑ (Ngọn lửa xanh lam)' },
  { inputs: [{ id: 'C' }, { id: 'O2' }], outputs: ['CO2'], conditions: { heat: true }, log: 'C + O₂ → CO₂↑ (Tỏa nhiệt)' },
  { inputs: [{ id: 'P' }, { id: 'O2' }], outputs: ['P2O5'], conditions: { heat: true }, log: '4P + 5O₂ → 2P₂O₅ (Khói trắng dày đặc)' },
  { inputs: [{ id: 'CO' }, { id: 'O2' }], outputs: ['CO2'], conditions: { heat: true }, log: '2CO + O₂ → 2CO₂↑ (Ngọn lửa xanh nhạt)' },
  { inputs: [{ id: 'SO2' }, { id: 'O2' }], outputs: ['SO3'], conditions: { heat: true, catalyst: 'V2O5' }, log: '2SO₂ + O₂ ⇌ 2SO₃ (Sản xuất H₂SO₄)' },
  { inputs: [{ id: 'NH3' }, { id: 'O2' }], outputs: ['NO', 'H2O'], conditions: { heat: true, catalyst: 'Pt' }, log: '4NH₃ + 5O₂ → 4NO↑ + 6H₂O (Điều chế HNO₃)' },
  { inputs: [{ id: 'NO' }, { id: 'O2' }], outputs: ['NO2'], conditions: {}, log: '2NO + O₂ → 2NO₂↑ (Hóa nâu đỏ trong không khí)' },
  { inputs: [{ id: 'NH3' }, { id: 'HCl' }], outputs: ['NH4Cl'], conditions: {}, log: 'NH₃ + HCl → NH₄Cl (Khói trắng)' },
  { inputs: [{ id: 'NH3' }, { id: 'HNO3' }], outputs: ['NH4NO3'], conditions: {}, log: 'NH₃ + HNO₃ → NH₄NO₃' },

  // --- 3. METAL + WATER ---
  { inputs: [{ id: 'K' }, { id: 'H2O' }], outputs: ['KOH', 'H2'], conditions: {}, log: '2K + 2H₂O → 2KOH + H₂↑ (Phản ứng mãnh liệt, bốc cháy)' },
  { inputs: [{ id: 'Na' }, { id: 'H2O' }], outputs: ['NaOH', 'H2'], conditions: {}, log: '2Na + 2H₂O → 2NaOH + H₂↑ (Sủi bọt mạnh, chạy trên mặt nước)' },
  { inputs: [{ id: 'Ba' }, { id: 'H2O' }], outputs: ['Ba(OH)2', 'H2'], conditions: {}, log: 'Ba + 2H₂O → Ba(OH)₂ + H₂↑ (Sủi bọt khí)' },
  { inputs: [{ id: 'Ca' }, { id: 'H2O' }], outputs: ['Ca(OH)2', 'H2'], conditions: {}, log: 'Ca + 2H₂O → Ca(OH)₂ + H₂↑ (Dung dịch vẩn đục)' },
  { inputs: [{ id: 'Mg' }, { id: 'H2O' }], outputs: ['MgO', 'H2'], conditions: { heat: true }, log: 'Mg + H₂O(hơi) → MgO + H₂↑' },

  // --- 4. OXIDE + WATER ---
  { inputs: [{ id: 'NO2' }, { id: 'O2' }, { id: 'H2O' }], outputs: ['HNO3'], conditions: {}, log: '4NO₂ + O₂ + 2H₂O → 4HNO₃ (Sản xuất axit nitric)' },
  { inputs: [{ id: 'K2O' }, { id: 'H2O' }], outputs: ['KOH'], conditions: {}, log: 'K₂O + H₂O → 2KOH' },
  { inputs: [{ id: 'Na2O' }, { id: 'H2O' }], outputs: ['NaOH'], conditions: {}, log: 'Na₂O + H₂O → 2NaOH' },
  { inputs: [{ id: 'BaO' }, { id: 'H2O' }], outputs: ['Ba(OH)2'], conditions: {}, log: 'BaO + H₂O → Ba(OH)₂' },
  { inputs: [{ id: 'CaO' }, { id: 'H2O' }], outputs: ['Ca(OH)2'], conditions: {}, log: 'CaO + H₂O → Ca(OH)₂ (Tôi vôi, tỏa nhiệt mạnh)' },
  { inputs: [{ id: 'SO3' }, { id: 'H2O' }], outputs: ['H2SO4'], conditions: {}, log: 'SO₃ + H₂O → H₂SO₄ (Tỏa nhiệt rất mạnh)' },
  { inputs: [{ id: 'P2O5' }, { id: 'H2O' }], outputs: ['H3PO4'], conditions: {}, log: 'P₂O₅ + 3H₂O → 2H₃PO₄' },

  // --- 5. METAL + OXIDIZING ACID (placed BEFORE dilute metal + acid) ---
  { inputs: [{ id: 'Cu' }, { id: 'HNO3' }], outputs: ['Cu(NO3)2', 'NO', 'H2O'], conditions: {}, log: '3Cu + 8HNO₃(loãng) → 3Cu(NO₃)₂ + 2NO↑ + 4H₂O (Khí không màu hóa nâu)' },
  { inputs: [{ id: 'Cu' }, { id: 'H2SO4' }], outputs: ['CuSO4', 'SO2', 'H2O'], conditions: { heat: true }, log: 'Cu + 2H₂SO₄(đặc) → CuSO₄ + SO₂↑ + 2H₂O (Khí mùi hắc)' },
  { inputs: [{ id: 'Fe' }, { id: 'HNO3' }], outputs: ['Fe(NO3)3', 'NO2', 'H2O'], conditions: { heat: true }, log: 'Fe + 6HNO₃(đặc) → Fe(NO₃)₃ + 3NO₂↑ + 3H₂O (Khí màu nâu đỏ)' },
  { inputs: [{ id: 'Fe' }, { id: 'H2SO4' }], outputs: ['Fe2(SO4)3', 'SO2', 'H2O'], conditions: { heat: true }, log: '2Fe + 6H₂SO₄(đặc) → Fe₂(SO₄)₃ + 3SO₂↑ + 6H₂O' },
  { inputs: [{ id: 'Ag' }, { id: 'HNO3' }], outputs: ['AgNO3', 'NO2', 'H2O'], conditions: {}, log: 'Ag + 2HNO₃(đặc) → AgNO₃ + NO₂↑ + H₂O (Khí màu nâu đỏ)' },
  { inputs: [{ id: 'Zn' }, { id: 'HNO3' }], outputs: ['Zn(NO3)2', 'NO', 'H2O'], conditions: {}, log: '3Zn + 8HNO₃(loãng) → 3Zn(NO₃)₂ + 2NO↑ + 4H₂O' },

  // --- 6. METAL + ACID (Dilute/Standard -> H2) ---
  { inputs: [{ id: 'K' }, { id: 'HCl' }], outputs: ['KCl', 'H2'], conditions: {}, log: '2K + 2HCl → 2KCl + H₂↑ (Phản ứng rất mạnh)' },
  { inputs: [{ id: 'Na' }, { id: 'HCl' }], outputs: ['NaCl', 'H2'], conditions: {}, log: '2Na + 2HCl → 2NaCl + H₂↑ (Phản ứng mạnh mẽ)' },
  { inputs: [{ id: 'Ca' }, { id: 'HCl' }], outputs: ['CaCl2', 'H2'], conditions: {}, log: 'Ca + 2HCl → CaCl₂ + H₂↑' },
  { inputs: [{ id: 'Mg' }, { id: 'HCl' }], outputs: ['MgCl2', 'H2'], conditions: {}, log: 'Mg + 2HCl → MgCl₂ + H₂↑' },
  { inputs: [{ id: 'Mg' }, { id: 'H2SO4' }], outputs: ['MgSO4', 'H2'], conditions: {}, log: 'Mg + H₂SO₄ → MgSO₄ + H₂↑' },
  { inputs: [{ id: 'Al' }, { id: 'HCl' }], outputs: ['AlCl3', 'H2'], conditions: {}, log: '2Al + 6HCl → 2AlCl₃ + 3H₂↑' },
  { inputs: [{ id: 'Al' }, { id: 'H2SO4' }], outputs: ['Al2(SO4)3', 'H2'], conditions: {}, log: '2Al + 3H₂SO₄ → Al₂(SO₄)₃ + 3H₂↑' },
  { inputs: [{ id: 'Zn' }, { id: 'HCl' }], outputs: ['ZnCl2', 'H2'], conditions: {}, log: 'Zn + 2HCl → ZnCl₂ + H₂↑' },
  { inputs: [{ id: 'Zn' }, { id: 'H2SO4' }], outputs: ['ZnSO4', 'H2'], conditions: {}, log: 'Zn + H₂SO₄ → ZnSO₄ + H₂↑' },
  { inputs: [{ id: 'Fe' }, { id: 'HCl' }], outputs: ['FeCl2', 'H2'], conditions: {}, log: 'Fe + 2HCl → FeCl₂ + H₂↑' },
  { inputs: [{ id: 'Fe' }, { id: 'H2SO4' }], outputs: ['FeSO4', 'H2'], conditions: {}, log: 'Fe + H₂SO₄(loãng) → FeSO₄ + H₂↑ (Dung dịch xanh lục nhạt)' },

  // --- 7. ACID + BASE (Neutralization) ---
  { inputs: [{ id: 'NaOH' }, { id: 'HCl' }], outputs: ['NaCl', 'H2O'], conditions: {}, log: 'NaOH + HCl → NaCl + H₂O (Phản ứng trung hòa)' },
  { inputs: [{ id: 'KOH' }, { id: 'HCl' }], outputs: ['KCl', 'H2O'], conditions: {}, log: 'KOH + HCl → KCl + H₂O (Phản ứng trung hòa)' },
  { inputs: [{ id: 'Ca(OH)2' }, { id: 'HCl' }], outputs: ['CaCl2', 'H2O'], conditions: {}, log: 'Ca(OH)₂ + 2HCl → CaCl₂ + 2H₂O' },
  { inputs: [{ id: 'Ba(OH)2' }, { id: 'HCl' }], outputs: ['BaCl2', 'H2O'], conditions: {}, log: 'Ba(OH)₂ + 2HCl → BaCl₂ + 2H₂O' },
  { inputs: [{ id: 'NaOH' }, { id: 'H2SO4' }], outputs: ['Na2SO4', 'H2O'], conditions: {}, log: '2NaOH + H₂SO₄ → Na₂SO₄ + 2H₂O' },
  { inputs: [{ id: 'KOH' }, { id: 'H2SO4' }], outputs: ['K2SO4', 'H2O'], conditions: {}, log: '2KOH + H₂SO₄ → K₂SO₄ + 2H₂O' },
  { inputs: [{ id: 'Ba(OH)2' }, { id: 'H2SO4' }], outputs: ['BaSO4', 'H2O'], conditions: {}, log: 'Ba(OH)₂ + H₂SO₄ → BaSO₄↓ + 2H₂O (Kết tủa trắng)' },
  { inputs: [{ id: 'Ca(OH)2' }, { id: 'H2SO4' }], outputs: ['CaSO4', 'H2O'], conditions: {}, log: 'Ca(OH)₂ + H₂SO₄ → CaSO₄↓ + 2H₂O (Ít tan, vẩn đục trắng)' },
  { inputs: [{ id: 'NaOH' }, { id: 'HNO3' }], outputs: ['NaNO3', 'H2O'], conditions: {}, log: 'NaOH + HNO₃ → NaNO₃ + H₂O' },
  { inputs: [{ id: 'KOH' }, { id: 'HNO3' }], outputs: ['KNO3', 'H2O'], conditions: {}, log: 'KOH + HNO₃ → KNO₃ + H₂O' },
  { inputs: [{ id: 'NaOH' }, { id: 'H3PO4' }], outputs: ['Na3PO4', 'H2O'], conditions: {}, log: '3NaOH + H₃PO₄ → Na₃PO₄ + 3H₂O' },
  { inputs: [{ id: 'Cu(OH)2' }, { id: 'HCl' }], outputs: ['CuCl2', 'H2O'], conditions: {}, log: 'Cu(OH)₂ + 2HCl → CuCl₂ + 2H₂O (Kết tủa tan, dung dịch xanh lam)' },
  { inputs: [{ id: 'Cu(OH)2' }, { id: 'H2SO4' }], outputs: ['CuSO4', 'H2O'], conditions: {}, log: 'Cu(OH)₂ + H₂SO₄ → CuSO₄ + 2H₂O (Kết tủa tan, dung dịch xanh lam)' },
  { inputs: [{ id: 'Fe(OH)3' }, { id: 'HCl' }], outputs: ['FeCl3', 'H2O'], conditions: {}, log: 'Fe(OH)₃ + 3HCl → FeCl₃ + 3H₂O (Dung dịch vàng nâu)' },
  { inputs: [{ id: 'Al(OH)3' }, { id: 'HCl' }], outputs: ['AlCl3', 'H2O'], conditions: {}, log: 'Al(OH)₃ + 3HCl → AlCl₃ + 3H₂O' },
  { inputs: [{ id: 'Mg(OH)2' }, { id: 'HCl' }], outputs: ['MgCl2', 'H2O'], conditions: {}, log: 'Mg(OH)₂ + 2HCl → MgCl₂ + 2H₂O' },
  { inputs: [{ id: 'Zn(OH)2' }, { id: 'HCl' }], outputs: ['ZnCl2', 'H2O'], conditions: {}, log: 'Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O' },

  // --- 8. OXIDE + ACID / OXIDE + BASE / AMPHOTERIC / HALOGEN + ALKALI ---
  { inputs: [{ id: 'CuO' }, { id: 'HCl' }], outputs: ['CuCl2', 'H2O'], conditions: {}, log: 'CuO + 2HCl → CuCl₂ + H₂O (Dung dịch xanh)' },
  { inputs: [{ id: 'CuO' }, { id: 'H2SO4' }], outputs: ['CuSO4', 'H2O'], conditions: {}, log: 'CuO + H₂SO₄ → CuSO₄ + H₂O (Dung dịch xanh lam)' },
  { inputs: [{ id: 'Fe2O3' }, { id: 'HCl' }], outputs: ['FeCl3', 'H2O'], conditions: {}, log: 'Fe₂O₃ + 6HCl → 2FeCl₃ + 3H₂O (Dung dịch vàng nâu)' },
  { inputs: [{ id: 'Fe2O3' }, { id: 'H2SO4' }], outputs: ['Fe2(SO4)3', 'H2O'], conditions: {}, log: 'Fe₂O₃ + 3H₂SO₄ → Fe₂(SO₄)₃ + 3H₂O' },
  { inputs: [{ id: 'MgO' }, { id: 'HCl' }], outputs: ['MgCl2', 'H2O'], conditions: {}, log: 'MgO + 2HCl → MgCl₂ + H₂O' },
  { inputs: [{ id: 'ZnO' }, { id: 'HCl' }], outputs: ['ZnCl2', 'H2O'], conditions: {}, log: 'ZnO + 2HCl → ZnCl₂ + H₂O' },
  { inputs: [{ id: 'Al2O3' }, { id: 'HCl' }], outputs: ['AlCl3', 'H2O'], conditions: {}, log: 'Al₂O₃ + 6HCl → 2AlCl₃ + 3H₂O' },
  { inputs: [{ id: 'CaO' }, { id: 'HCl' }], outputs: ['CaCl2', 'H2O'], conditions: {}, log: 'CaO + 2HCl → CaCl₂ + H₂O' },
  { inputs: [{ id: 'CO2' }, { id: 'Ca(OH)2' }], outputs: ['CaCO3', 'H2O'], conditions: {}, log: 'CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O (Làm đục nước vôi trong)' },
  { inputs: [{ id: 'CO2' }, { id: 'Ba(OH)2' }], outputs: ['BaCO3', 'H2O'], conditions: {}, log: 'CO₂ + Ba(OH)₂ → BaCO₃↓ + H₂O (Kết tủa trắng)' },
  { inputs: [{ id: 'CO2' }, { id: 'NaOH' }], outputs: ['Na2CO3', 'H2O'], conditions: {}, log: 'CO₂ + 2NaOH → Na₂CO₃ + H₂O' },
  { inputs: [{ id: 'SO2' }, { id: 'NaOH' }], outputs: ['Na2SO3', 'H2O'], conditions: {}, log: 'SO₂ + 2NaOH → Na₂SO₃ + H₂O' },
  { inputs: [{ id: 'Cl2' }, { id: 'NaOH' }], outputs: ['NaCl', 'NaClO', 'H2O'], conditions: {}, log: 'Cl₂ + 2NaOH → NaCl + NaClO + H₂O (Điều chế nước Javen)' },
  { inputs: [{ id: 'Al2O3' }, { id: 'NaOH' }], outputs: ['NaAlO2', 'H2O'], conditions: {}, log: 'Al₂O₃ + 2NaOH → 2NaAlO₂ + H₂O (Tính lưỡng tính)' },
  { inputs: [{ id: 'Al(OH)3' }, { id: 'NaOH' }], outputs: ['NaAlO2', 'H2O'], conditions: {}, log: 'Al(OH)₃ + NaOH → NaAlO₂ + 2H₂O (Kết tủa keo tan dần)' },

  // --- 9. PRECIPITATION & GAS-FORMING (Double Displacement) ---
  { inputs: [{ id: 'Fe(OH)2' }, { id: 'O2' }, { id: 'H2O' }], outputs: ['Fe(OH)3'], conditions: {}, log: '4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃↓ (Trắng xanh hóa nâu đỏ)' },
  { inputs: [{ id: 'AgNO3' }, { id: 'HCl' }], outputs: ['AgCl', 'HNO3'], conditions: {}, log: 'AgNO₃ + HCl → AgCl↓ + HNO₃ (Kết tủa trắng)' },
  { inputs: [{ id: 'AgNO3' }, { id: 'NaCl' }], outputs: ['AgCl', 'NaNO3'], conditions: {}, log: 'AgNO₃ + NaCl → AgCl↓ + NaNO₃ (Kết tủa trắng)' },
  { inputs: [{ id: 'AgNO3' }, { id: 'KCl' }], outputs: ['AgCl', 'KNO3'], conditions: {}, log: 'AgNO₃ + KCl → AgCl↓ + KNO₃ (Kết tủa trắng)' },
  { inputs: [{ id: 'BaCl2' }, { id: 'H2SO4' }], outputs: ['BaSO4', 'HCl'], conditions: {}, log: 'BaCl₂ + H₂SO₄ → BaSO₄↓ + 2HCl (Kết tủa trắng không tan)' },
  { inputs: [{ id: 'BaCl2' }, { id: 'Na2SO4' }], outputs: ['BaSO4', 'NaCl'], conditions: {}, log: 'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl (Kết tủa trắng)' },
  { inputs: [{ id: 'BaCl2' }, { id: 'CuSO4' }], outputs: ['BaSO4', 'CuCl2'], conditions: {}, log: 'BaCl₂ + CuSO₄ → BaSO₄↓ + CuCl₂ (Kết tủa trắng)' },
  { inputs: [{ id: 'Ba(NO3)2' }, { id: 'H2SO4' }], outputs: ['BaSO4', 'HNO3'], conditions: {}, log: 'Ba(NO₃)₂ + H₂SO₄ → BaSO₄↓ + 2HNO₃ (Kết tủa trắng)' },
  { inputs: [{ id: 'CuSO4' }, { id: 'NaOH' }], outputs: ['Cu(OH)2', 'Na2SO4'], conditions: {}, log: 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄ (Kết tủa xanh lam)' },
  { inputs: [{ id: 'CuCl2' }, { id: 'NaOH' }], outputs: ['Cu(OH)2', 'NaCl'], conditions: {}, log: 'CuCl₂ + 2NaOH → Cu(OH)₂↓ + 2NaCl (Kết tủa xanh lam)' },
  { inputs: [{ id: 'FeCl3' }, { id: 'NaOH' }], outputs: ['Fe(OH)3', 'NaCl'], conditions: {}, log: 'FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl (Kết tủa nâu đỏ)' },
  { inputs: [{ id: 'FeCl2' }, { id: 'NaOH' }], outputs: ['Fe(OH)2', 'NaCl'], conditions: {}, log: 'FeCl₂ + 2NaOH → Fe(OH)₂↓ + 2NaCl (Kết tủa trắng xanh)' },
  { inputs: [{ id: 'AlCl3' }, { id: 'NaOH' }], outputs: ['Al(OH)3', 'NaCl'], conditions: {}, log: 'AlCl₃ + 3NaOH → Al(OH)₃↓ + 3NaCl (Kết tủa keo trắng)' },
  { inputs: [{ id: 'MgCl2' }, { id: 'NaOH' }], outputs: ['Mg(OH)2', 'NaCl'], conditions: {}, log: 'MgCl₂ + 2NaOH → Mg(OH)₂↓ + 2NaCl (Kết tủa trắng)' },
  { inputs: [{ id: 'CaCO3' }, { id: 'HCl' }], outputs: ['CaCl2', 'CO2', 'H2O'], conditions: {}, log: 'CaCO₃ + 2HCl → CaCl₂ + CO₂↑ + H₂O (Sủi bọt khí mạnh)' },
  { inputs: [{ id: 'Na2CO3' }, { id: 'HCl' }], outputs: ['NaCl', 'CO2', 'H2O'], conditions: {}, log: 'Na₂CO₃ + 2HCl → 2NaCl + CO₂↑ + H₂O (Sủi bọt khí)' },
  { inputs: [{ id: 'NaHCO3' }, { id: 'HCl' }], outputs: ['NaCl', 'CO2', 'H2O'], conditions: {}, log: 'NaHCO₃ + HCl → NaCl + CO₂↑ + H₂O (Sủi bọt khí)' },
  { inputs: [{ id: 'Na2CO3' }, { id: 'Ca(OH)2' }], outputs: ['CaCO3', 'NaOH'], conditions: {}, log: 'Na₂CO₃ + Ca(OH)₂ → CaCO₃↓ + 2NaOH (Kết tủa trắng)' },
  { inputs: [{ id: 'Na2CO3' }, { id: 'BaCl2' }], outputs: ['BaCO3', 'NaCl'], conditions: {}, log: 'Na₂CO₃ + BaCl₂ → BaCO₃↓ + 2NaCl (Kết tủa trắng)' },
  { inputs: [{ id: 'FeS' }, { id: 'HCl' }], outputs: ['FeCl2', 'H2S'], conditions: {}, log: 'FeS + 2HCl → FeCl₂ + H₂S↑ (Khí mùi trứng thối)' },
  { inputs: [{ id: 'NH4Cl' }, { id: 'NaOH' }], outputs: ['NaCl', 'NH3', 'H2O'], conditions: { heat: true }, log: 'NH₄Cl + NaOH → NaCl + NH₃↑ + H₂O (Khí mùi khai)' },
  { inputs: [{ id: 'Pb(NO3)2' }, { id: 'H2S' }], outputs: ['PbS', 'HNO3'], conditions: {}, log: 'Pb(NO₃)₂ + H₂S → PbS↓ + 2HNO₃ (Kết tủa đen)' },
  { inputs: [{ id: 'Pb(NO3)2' }, { id: 'HCl' }], outputs: ['PbCl2', 'HNO3'], conditions: {}, log: 'Pb(NO₃)₂ + 2HCl → PbCl₂↓ + 2HNO₃ (Kết tủa trắng)' },

  // --- 10. PYROMETALLURGY & DISPLACEMENT ---
  { inputs: [{ id: 'CuO' }, { id: 'H2' }], outputs: ['Cu', 'H2O'], conditions: { heat: true }, log: 'CuO + H₂ → Cu + H₂O (Khử oxit kim loại)' },
  { inputs: [{ id: 'CuO' }, { id: 'CO' }], outputs: ['Cu', 'CO2'], conditions: { heat: true }, log: 'CuO + CO → Cu + CO₂↑ (Đen chuyển đỏ)' },
  { inputs: [{ id: 'Fe2O3' }, { id: 'H2' }], outputs: ['Fe', 'H2O'], conditions: { heat: true }, log: 'Fe₂O₃ + 3H₂ → 2Fe + 3H₂O (Khử oxit sắt)' },
  { inputs: [{ id: 'Fe2O3' }, { id: 'CO' }], outputs: ['Fe', 'CO2'], conditions: { heat: true }, log: 'Fe₂O₃ + 3CO → 2Fe + 3CO₂↑ (Luyện gang thép)' },
  { inputs: [{ id: 'Al' }, { id: 'Fe2O3' }], outputs: ['Al2O3', 'Fe'], conditions: { heat: true }, log: '2Al + Fe₂O₃ → Al₂O₃ + 2Fe (Phản ứng nhiệt nhôm)' },
  { inputs: [{ id: 'Fe' }, { id: 'CuSO4' }], outputs: ['FeSO4', 'Cu'], conditions: {}, log: 'Fe + CuSO₄ → FeSO₄ + Cu (Kim loại mạnh đẩy yếu)' },
  { inputs: [{ id: 'Zn' }, { id: 'CuSO4' }], outputs: ['ZnSO4', 'Cu'], conditions: {}, log: 'Zn + CuSO₄ → ZnSO₄ + Cu (Đồng đỏ bám ngoài kẽm)' },
  { inputs: [{ id: 'Mg' }, { id: 'CuSO4' }], outputs: ['MgSO4', 'Cu'], conditions: {}, log: 'Mg + CuSO₄ → MgSO₄ + Cu (Dung dịch nhạt màu dần)' },
  { inputs: [{ id: 'Fe' }, { id: 'CuCl2' }], outputs: ['FeCl2', 'Cu'], conditions: {}, log: 'Fe + CuCl₂ → FeCl₂ + Cu' },
  { inputs: [{ id: 'Cu' }, { id: 'AgNO3' }], outputs: ['Cu(NO3)2', 'Ag'], conditions: {}, log: 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag (Tạo tinh thể bạc)' },
  { inputs: [{ id: 'Zn' }, { id: 'AgNO3' }], outputs: ['Zn(NO3)2', 'Ag'], conditions: {}, log: 'Zn + 2AgNO₃ → Zn(NO₃)₂ + 2Ag' },
  { inputs: [{ id: 'Zn' }, { id: 'FeCl2' }], outputs: ['ZnCl2', 'Fe'], conditions: {}, log: 'Zn + FeCl₂ → ZnCl₂ + Fe' },
  { inputs: [{ id: 'Fe' }, { id: 'FeCl3' }], outputs: ['FeCl2'], conditions: {}, log: 'Fe + 2FeCl₃ → 3FeCl₂ (Dung dịch vàng chuyển xanh lục)' },

  // --- 11. DECOMPOSITION (Single-input rules placed LAST to prevent shadowing) ---
  { inputs: [{ id: 'KClO3' }], outputs: ['KCl', 'O2'], conditions: { heat: true, catalyst: 'MnO2' }, log: '2KClO₃ → 2KCl + 3O₂↑ (Điều chế Oxi)' },
  { inputs: [{ id: 'KMnO4' }], outputs: ['K2MnO4', 'MnO2', 'O2'], conditions: { heat: true }, log: '2KMnO₄ → K₂MnO₄ + MnO₂ + O₂↑ (Điều chế Oxi)' },
  { inputs: [{ id: 'CaCO3' }], outputs: ['CaO', 'CO2'], conditions: { heat: true }, log: 'CaCO₃ → CaO + CO₂↑ (Nung vôi)' },
  { inputs: [{ id: 'Cu(OH)2' }], outputs: ['CuO', 'H2O'], conditions: { heat: true }, log: 'Cu(OH)₂ → CuO + H₂O (Xanh lam hóa đen)' },
  { inputs: [{ id: 'Fe(OH)3' }], outputs: ['Fe2O3', 'H2O'], conditions: { heat: true }, log: '2Fe(OH)₃ → Fe₂O₃ + 3H₂O (Nâu đỏ hóa đỏ nâu)' },
  { inputs: [{ id: 'Al(OH)3' }], outputs: ['Al2O3', 'H2O'], conditions: { heat: true }, log: '2Al(OH)₃ → Al₂O₃ + 3H₂O' },
  { inputs: [{ id: 'NaHCO3' }], outputs: ['Na2CO3', 'CO2', 'H2O'], conditions: { heat: true }, log: '2NaHCO₃ → Na₂CO₃ + CO₂↑ + H₂O' },
  { inputs: [{ id: 'H2O2' }], outputs: ['H2O', 'O2'], conditions: { catalyst: 'MnO2' }, log: '2H₂O₂ → 2H₂O + O₂↑ (Sủi bọt khí mạnh)' },
  { inputs: [{ id: 'NH4Cl' }], outputs: ['NH3', 'HCl'], conditions: { heat: true }, log: 'NH₄Cl ⇌ NH₃↑ + HCl↑ (Thăng hoa nhiệt phân)' },
];

export const CATALYSTS = CHEMICALS.filter(c => c.category === 'catalyst');
