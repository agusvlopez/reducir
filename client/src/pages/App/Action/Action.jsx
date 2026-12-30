// ============================================
// 1. COMPONENTE PRINCIPAL - Action.jsx
// ============================================
import { useNavigate, useParams } from "react-router-dom";
import { useGetActionsQuery } from "../../../api/actionsSlice";

import { Loader } from "../../../components/Base/Loader";
import ActionHeader from "./components/ActionHeader";
import ActionContent from "./components/ActionContent";
import { useAuth } from "../../../hooks/useAuth";
import { useActionData } from "../../../hooks/useActionData";
import { useActionProgress } from "../../../hooks/useActionProgress";

export function Action() {
    const navigate = useNavigate();
    const { id } = useParams();
    const { userId } = useAuth();
    
    const { data: actions = [], isLoading: isLoadingActions, isError: isActionsError } = useGetActionsQuery();
    const action = actions.find(action => action._id === id);
    const progressData = useActionProgress(userId, id, action?.allowedFrequencies);
    
    const actionData = useActionData(userId, id);

    const goBack = () => navigate(-1);

    if (isLoadingActions) {
        return <Loader />;
    }

    if (isActionsError) {
        return <div>No se pudo cargar la acción</div>;
    }

    if (!action) {
        return <div>Acción no encontrada</div>;
    }

    return (
        <div className="flex flex-col min-h-screen bg-[#F5F5F5]">
            <ActionHeader 
                action={action}
                onBack={goBack}
            />
            <ActionContent 
                action={action}
                actionData={actionData}
                progressData={progressData}
                userId={userId}
            />
        </div>
    );
}