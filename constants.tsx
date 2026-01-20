
import React from 'react';
import { Ruler, Scale, CupSoda, Map, Info } from 'lucide-react';
import { ConverterConfig } from './types';

export const CONVERTERS: ConverterConfig[] = [
  {
    id: 'distance',
    label: 'Distancia',
    inputUnit: 'Metros',
    outputs: [
      { unit: 'Migueletes', factor: 1 / 51 },
      { unit: 'Paellas', factor: 1 / 0.5 } // 1 Paella ≈ 50cm diameter
    ],
    icon: 'Ruler',
    description: '¿Mide más que el Micalet o que una paella de boda?',
    fact: 'El Miguelete (Micalet) mide 51m. Por otro lado, una paella estándar de unos 50cm de diámetro es nuestra "regla" favorita. ¡A vore cuántas paellas mide tu pasillo!'
  },
  {
    id: 'weight',
    label: 'Peso',
    inputUnit: 'Kilogramos',
    outputs: [
      { unit: 'Raciones de Paella', factor: 1 / 0.5 }
    ],
    icon: 'Scale',
    description: 'Peso medido en felicidad dominguera.',
    fact: 'Calculamos que una ración generosa de paella (con su garrofó, bajoqueta y carret de pollo) pesa unos 500g una vez cocinada. ¡El socarrat no se pesa, se disfruta!'
  },
  {
    id: 'volume',
    label: 'Volumen',
    inputUnit: 'Litros',
    outputs: [
      { unit: 'Vasos de Horchata', factor: 1 / 0.25 }
    ],
    icon: 'CupSoda',
    description: 'Oro blanco líquido en unidades estándar.',
    fact: 'Un vaso de horchata bien fresquita de Alboraya suele ser de 250ml. Si te bebes más de 4 "unidades", ya puedes considerarte un experto de la terreta.'
  },
  {
    id: 'area',
    label: 'Superficie',
    inputUnit: 'Metros Cuadrados',
    outputs: [
      { unit: 'Hanegadas', factor: 1 / 831 }
    ],
    icon: 'Map',
    description: 'Midiendo el huerto como hacían los yayos.',
    fact: 'La hanegada (fanecada) es la unidad de superficie agraria por excelencia en el Reino de Valencia. Equivale exactamente a 831,09 metros cuadrados.'
  }
];

export const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Ruler': return <Ruler className="w-6 h-6" />;
    case 'Scale': return <Scale className="w-6 h-6" />;
    case 'CupSoda': return <CupSoda className="w-6 h-6" />;
    case 'Map': return <Map className="w-6 h-6" />;
    default: return <Info className="w-6 h-6" />;
  }
};
