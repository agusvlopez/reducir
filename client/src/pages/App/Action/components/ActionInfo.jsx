import CarbonImpactCard from "./CarbonImpactCard";
import ActionButtons from "./ActionButtons";
import FrequencySelector from "./FrequencySelector";
import ProgressTracker from "./ProgressTracker";
import CompletionMessage from "./CompletionMessage";
import TipsCard from "./TipsCard";

export default function ActionInfo({ action, actionData, progressData }) {
    
    const { 
        isActionSaved, 
        isActionSavedLoading,
        isActionAddedToHabit,
        isActionAchieved,
        handleToggleSaved,
        handleAddNewHabit
    } = actionData;

    const {
        frequency,
        days,
        target,
        progressPercentage,
        saveStatus,
        isLoaded,
        handleFrequencyChange,
        handleCheckToggle
    } = progressData;

    return (
        <div className="lg:col-span-7 flex flex-col justify-center">
            <CarbonImpactCard 
                carbon={action.carbon}
                isActionAchieved={isActionAchieved}
            />

            <div className="space-y-4">
                <ActionButtons
                    isActionSaved={isActionSaved}
                    isActionSavedLoading={isActionSavedLoading}
                    isActionAchieved={isActionAchieved}
                    isActionAddedToHabit={isActionAddedToHabit}
                    onToggleSaved={handleToggleSaved}
                    onAddNewHabit={handleAddNewHabit}
                    actionId={action._id}
                />

                {!isActionAddedToHabit && (
                    <>
                        <FrequencySelector
                            allowed={action.allowedFrequencies} 
                            frequency={frequency}
                            onFrequencyChange={handleFrequencyChange}
                        />

                        <ProgressTracker
                            days={days}
                            target={target}
                            progressPercentage={progressPercentage}
                            saveStatus={saveStatus}
                            isLoaded={isLoaded}
                            onCheckToggle={handleCheckToggle}
                        />
                    </>
                )}

                {isActionAchieved && (
                    <CompletionMessage days={days} />
                )}

                <TipsCard isActionAchieved={isActionAchieved} />
            </div>
        </div>
    );
}