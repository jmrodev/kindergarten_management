import { useReducer, useEffect, useCallback, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import StudentWizard from './StudentWizard';
import parentPortalService from '../../services/parentPortalService';

const USER_KEY = 'user:v1';

const initialState = {
    initialData: {},
    loading: true,
    savingStatus: 'saved',
    user: null,
    registrationYear: ''
};

function reducer(state, action) {
    switch (action.type) {
        case 'INIT_LOAD_SUCCESS':
            return {
                ...state,
                user: action.payload.user,
                initialData: action.payload.initialData,
                loading: false,
                registrationYear: action.payload.year
            };
        case 'SET_LOADING':
            return { ...state, loading: action.payload };
        case 'SET_SAVING_STATUS':
            return { ...state, savingStatus: action.payload };
        case 'SET_USER':
            return { ...state, user: action.payload };
        default:
            return state;
    }
}

const ParentRegistrationWrapper = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [state, dispatch] = useReducer(reducer, initialState);
    const { initialData, loading, savingStatus, user, registrationYear } = state;
    
    const timerRef = useRef(null);

    // Initial Load
    useEffect(() => {
        const loadData = async () => {
            try {
                // Check for token in URL (Google Auth Callback)
                const urlToken = searchParams.get('token');
                let storedUser = JSON.parse(localStorage.getItem(USER_KEY));

                if (urlToken) {
                    localStorage.setItem('token', urlToken);
                    // Fetch user details
                    const authService = await import('../../services/authService');
                    const me = await authService.default.me();

                    const normalized = {
                        id: me.id,
                        email: me.email,
                        firstName: me.name || me.firstName || 'Usuario',
                        paternalSurname: '',
                        role: 'Parent',
                        parentPortalUser: true
                    };

                    localStorage.setItem(USER_KEY, JSON.stringify(normalized));
                    storedUser = normalized;

                    // Clear token from URL
                    setSearchParams({});
                }

                if (!storedUser) {
                    navigate('/login');
                    return;
                }

                // Check enrollment
                const status = await parentPortalService.getEnrollmentStatus();
                if (!status.enrollmentOpen) {
                    alert('Las inscripciones están cerradas en este momento.');
                    navigate('/');
                    return;
                }

                // Load Draft
                const draft = await parentPortalService.getDraft(storedUser.id);
                let draftData = {};
                if (draft && draft.data) {
                    draftData = {
                        ...draft.data.data,
                        currentStep: draft.data.currentStep
                    };
                }

                dispatch({
                    type: 'INIT_LOAD_SUCCESS',
                    payload: {
                        user: storedUser,
                        initialData: draftData,
                        year: new Date().getFullYear().toString()
                    }
                });
            } catch (err) {
                console.error('Error loading parent data:', err);
                if (err.status === 401) navigate('/login');
                dispatch({ type: 'SET_LOADING', payload: false });
            }
        };
        loadData();
    }, [navigate, searchParams, setSearchParams]);

    // Auto-save Handler using Ref to avoid re-renders on every keystroke if we were lifting state
    // Actually Wizard holds the state, but we want to avoid ParentRegistrationWrapper 
    // from needing extra states just for debouncing.
    const onWizardChange = useCallback((data, step) => {
        dispatch({ type: 'SET_SAVING_STATUS', payload: 'saving' });
        
        if (timerRef.current) clearTimeout(timerRef.current);
        
        timerRef.current = setTimeout(async () => {
            try {
                await parentPortalService.saveDraft({
                    data,
                    currentStep: step
                });
                dispatch({ type: 'SET_SAVING_STATUS', payload: 'saved' });
            } catch (err) {
                console.error('Auto-save error:', err);
                dispatch({ type: 'SET_SAVING_STATUS', payload: 'error' });
            }
        }, 2000);
    }, []);

    // Cleanup timer on unmount
    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    const handleSubmit = async (formData) => {
        if (!window.confirm('¿Está seguro de enviar la inscripción? Una vez enviada no podrá modificarla.')) return;

        dispatch({ type: 'SET_LOADING', payload: true });
        try {
            await parentPortalService.submitRegistration(formData);
            await parentPortalService.deleteDraft(user.id);
            alert('¡Inscripción enviada con éxito!');
            navigate('/');
        } catch (err) {
            console.error('Submission error:', err);
            alert('Error al enviar la inscripción. Por favor intente nuevamente.');
            dispatch({ type: 'SET_LOADING', payload: false });
        }
    };

    return (
        <StudentWizard
            initialData={initialData}
            onSaveDraft={onWizardChange}
            onSubmit={handleSubmit}
            isLoading={loading}
            savingStatus={savingStatus}
            title={registrationYear ? `Inscripción ${registrationYear}` : 'Inscripción'}
        />
    );
};

export default ParentRegistrationWrapper;
