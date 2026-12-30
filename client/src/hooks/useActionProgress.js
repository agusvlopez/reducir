import { useState, useEffect, useRef } from "react";
import { toast } from "sonner";
import { frequencyToChecks } from "../constants/frequencyActions";
import { useAddActionToAchievedMutation, useCheckActionProgressQuery } from "../api/actionsSlice";

const SAVE_DELAY = 500;

export function useActionProgress(userId, actionId, allowedFrequencies) {
    const [chosenFrequency, setFrequency] = useState(null);
    const frequency = chosenFrequency || allowedFrequencies?.[0] || 'EveryDay';
    const [days, setDays] = useState(0);
    const [loadedId, setLoadedId] = useState(null);
    const [saveStatus, setSaveStatus] = useState('idle');
    const pending = useRef(null);

    const [saveProgress] = useAddActionToAchievedMutation();
    const { currentData, isFetching, isError } = useCheckActionProgressQuery(
        { userId, actionId },
        { skip: !userId || !actionId, refetchOnMountOrArgChange: true }
    );

    // Se carga una sola vez por acción, para no pisar lo que se está marcando
    useEffect(() => {
        if (isFetching || isError || currentData === undefined || loadedId === actionId) return;

        const savedFrequency = currentData?.frequency || null;
        setFrequency(savedFrequency);
        const savedProgress = Math.min(currentData?.progress || 0, 100);
        setDays(Math.round((savedProgress / 100) * (frequencyToChecks[savedFrequency] || 0)));
        setSaveStatus('idle');
        setLoadedId(actionId);
    }, [currentData, isFetching, isError, actionId, loadedId]);

    const flush = () => {
        const save = pending.current;
        if (!save) return;
        clearTimeout(save.timer);
        pending.current = null;
        save.run();
    };

    // Si se sale de la pantalla antes de que se guarde, se guarda en ese momento
    useEffect(() => flush, [actionId]);

    const scheduleSave = (newDays, newFrequency) => {
        clearTimeout(pending.current?.timer);
        setSaveStatus('saving');

        const run = async () => {
            const result = await saveProgress({ userId, actionId, days: newDays, frequency: newFrequency });
            if (result.error) {
                setSaveStatus('error');
                toast.error('No se pudo guardar tu progreso.');
            } else {
                setSaveStatus('saved');
            }
        };

        pending.current = { run, timer: setTimeout(flush, SAVE_DELAY) };
    };

    const isLoaded = loadedId === actionId;
    const target = frequencyToChecks[frequency];

    // Tocar una casilla marca hasta ahí; tocar la última marcada la desmarca
    const handleCheckToggle = (index) => {
        if (!isLoaded) return;
        const newDays = index + 1 === days ? index : index + 1;
        setDays(newDays);
        scheduleSave(newDays, frequency);
    };

    const handleFrequencyChange = (newFrequency) => {
        if (!isLoaded || newFrequency === frequency) return;
        const newDays = Math.min(days, frequencyToChecks[newFrequency]);
        setFrequency(newFrequency);
        setDays(newDays);
        if (days > 0) scheduleSave(newDays, newFrequency);
    };

    return {
        frequency,
        days,
        target,
        progressPercentage: (days / target) * 100,
        saveStatus,
        isLoaded,
        handleCheckToggle,
        handleFrequencyChange
    };
}
