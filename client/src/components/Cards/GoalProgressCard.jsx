import { getGoalProgressInfo } from "../../helpers/getGoalProgress";
import { Link } from "react-router-dom";
import { DonutProgress } from "../DonutProgress";
import { CarbonIcon } from "../Icons/Carbon";
import ButtonLink from "../Base/ButtonLink";

export function GoalProgressCard({ goal, isOwnProgress = false }) {
  const { savedKg, totalKg, remaining, goalAchieved, daysRemaining, progressPercentage } = getGoalProgressInfo(goal);
  const targetReductionPercentage = goal?.targetReductionPercentage ?? 0;
  const isExpired = goal?.startDate && daysRemaining === 0;

  return (
    <div className="flex items-center justify-around gap-2">
      <div className="text-xs text-[#383838] flex flex-col gap-1 md:p-2">
        <h3>Objetivo</h3>
        <span className="bg-[#ED6C1D] p-1 px-2 rounded-[30px] text-xs md:text-sm md:px-4 text-white w-fit mb-2">Reducir la huella un {targetReductionPercentage}%</span>

      {goalAchieved || isExpired ? (
          <>
            <div className="p-2 rounded-lg">
              <p className="text-dark-green font-semibold">{goalAchieved ? '¡Meta alcanzada! 🎉' : 'La meta venció'}</p>
              {/* TODO: HACER ESTA LOGICA */}
              compartir logro
            </div>
            <Link to={"/app/emissions/goals"}
              className="bg-[#005840] text-white py-2 rounded-[30px] flex items-center justify-center mt-2">
              <span>Agregar otra meta</span>
              
              <svg className="inline-block ml-2 w-[15px] h-[15px]" width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g clipPath="url(#clip0_2878_85)">
              <circle cx="7.5" cy="7.5" r="7.5" fill="#F1EDEC"/>
              <path d="M6 5L9 7.5L6 10" stroke="#005840" strokeLinecap="round" strokeLinejoin="round"/>
              </g>
              <defs>
              <clipPath id="clip0_2878_85">
              <rect width="15" height="15" rx="7.5" fill="white"/>
              </clipPath>
              </defs>
              </svg>
            </Link>
          </>
        )
        :
        <>
          <div className="flex items-center gap-2 pl-0.5 text-[#005840] font-semibold mb-0.5">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="9" cy="9" r="9" fill="#005840"/>
            <path d="M9 6V9.75L11.25 12.75" stroke="#F1EDEC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Días restantes: {daysRemaining}</span>
          </div>
          <p>Ahorraste {Math.round(savedKg)} de {Math.round(totalKg)} kg</p>
          <div className="flex items-center gap-1 text-[#005840] font-semibold">
              <CarbonIcon />
              <span>Faltan {Math.round(remaining)} kg</span>
          </div>
        {isOwnProgress &&  
          <ButtonLink 
            withArrow
            size="sm"
            to={"/app/actions"}
            className="mt-4">
              Continuar progreso
          </ButtonLink>
        }
        </>
      } 
    </div>
    <div>
        {/* PROGRESS DONUT */}
        <DonutProgress value={progressPercentage} />
    </div> 
    </div>
  )
}