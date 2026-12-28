import { frequencyToChecks } from '../constants/frequencyActions.js';
import User from '../models/User.js';

// Mes actual en horario de Argentina, formato "2026-12"
export const getCurrentMonth = () =>
  new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Argentina/Buenos_Aires' }).slice(0, 7);

const habits = { $ifNull: ['$actions_achieved', []] };
const sumReductions = (input) => ({ $sum: { $map: { input, as: 'h', in: '$$h.co2ReductionTotal' } } });

// Veces marcadas según el progreso y el objetivo de la frecuencia
const timesDone = {
  $round: [{
    $divide: [{
      $multiply: [
        { $min: ['$$h.progress', 100] },
        {
          $switch: {
            branches: Object.entries(frequencyToChecks).map(([frequency, target]) => (
              { case: { $eq: ['$$h.frequency', frequency] }, then: target }
            )),
            default: 30
          }
        }
      ]
    }, 100]
  }, 0]
};

/**
 * El progreso de los hábitos es mensual y no se guarda historial:
 * al cambiar de mes vuelve a 0 y la reducción se devuelve a la huella mensual.
 * También corrige registros anteriores: la reducción es CO₂ de la acción × veces.
 */
export const resetMonthlyHabits = (filter = {}) => {
  const month = getCurrentMonth();
  const isStale = { $ne: [{ $ifNull: ['$$h.month', month] }, month] };
  const updated = {
    $map: {
      input: habits,
      as: 'h',
      in: {
        $mergeObjects: ['$$h', {
          $cond: [
            isStale,
            { progress: 0, co2ReductionTotal: 0, month },
            {
              progress: { $min: ['$$h.progress', 100] },
              co2ReductionTotal: { $multiply: ['$$h.co2ReductionPerAction', timesDone] },
              month
            }
          ]
        }]
      }
    }
  };

  return User.updateMany(
    { ...filter, 'actions_achieved.0': { $exists: true } },
    [
      { $set: { updated } },
      {
        $set: {
          // Se devuelve lo descontado antes y se descuenta lo que corresponde
          carbonFootprintMonthly: {
            $subtract: [
              { $add: ['$carbonFootprintMonthly', sumReductions(habits)] },
              sumReductions('$updated')
            ]
          },
          actions_achieved: '$updated'
        }
      },
      { $unset: 'updated' }
    ],
    { timestamps: false }
  );
};

// Todo en una sola operación para que dos guardados seguidos no descuenten dos veces
export const saveHabit = ({ userId, actionId, frequency, progress, times, carbon }) => {
  const month = getCurrentMonth();
  const total = carbon * times;
  const sameId = { $eq: ['$$h.id', { $literal: actionId }] };
  const habit = { id: actionId, frequency, progress, co2ReductionPerAction: carbon, co2ReductionTotal: total, month };

  return User.findByIdAndUpdate(
    userId,
    [
      { $set: { previous: sumReductions({ $filter: { input: habits, as: 'h', cond: sameId } }) } },
      {
        $set: {
          carbonFootprintMonthly: { $subtract: [{ $add: ['$carbonFootprintMonthly', '$previous'] }, total] },
          actions_achieved: {
            $concatArrays: [
              { $filter: { input: habits, as: 'h', cond: { $not: [sameId] } } },
              // Sin días marcados, el hábito se quita
              progress > 0 ? [{ $literal: habit }] : []
            ]
          }
        }
      },
      {
        $set: {
          monthlyFootprints: {
            $map: {
              input: { $ifNull: ['$monthlyFootprints', []] },
              as: 'm',
              in: {
                $cond: [
                  { $eq: ['$$m.month', month] },
                  { $mergeObjects: ['$$m', { value: '$carbonFootprintMonthly' }] },
                  '$$m'
                ]
              }
            }
          }
        }
      },
      { $unset: 'previous' }
    ],
    { new: true }
  ).select('-password -__v');
};
