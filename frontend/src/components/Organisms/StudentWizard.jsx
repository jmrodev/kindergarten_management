import { useState, useEffect, useReducer, useCallback } from 'react';
import Card from '../Atoms/Card';
import Button from '../Atoms/Button';
import Text from '../Atoms/Text';
import { StepChildInfo, StepAddress, StepMedical, StepAuth, StepFamily, StepReview } from '../Molecules/WizardSteps/index';
import api from '../../utils/api';
import Loading from '../Atoms/Loading';
import './StudentWizard.css';

const STEPS = [
    { id: 1, title: 'Datos Básicos', component: StepChildInfo },
    { id: 2, title: 'Domicilio', component: StepAddress },
    { id: 3, title: 'Salud', component: StepMedical },
    { id: 4, title: 'Autorizaciones', component: StepAuth },
    { id: 5, title: 'Responsables', component: StepFamily },
    { id: 6, title: 'Revisión', component: StepReview }
];

const EMPTY_INITIAL_DATA = {};

const StudentWizard = ({
    initialData = EMPTY_INITIAL_DATA,
    onSaveDraft,
    onSubmit,
    isLoading = false,
    title = "Inscripción de Estudiante",
    savingStatus = "saved"
}) => {
    const [currentStep, setCurrentStep] = useState(initialData.currentStep || 1);
    const [formData, setFormData] = useState({
        ...initialData,
        guardians: initialData.guardians || []
    });

    const [metadata, setMetadata] = useState({
        healthInsurances: [],
        pediatricians: [],
        classrooms: []
    });

    useEffect(() => {
        if (initialData && Object.keys(initialData).length > 0) {
            setFormData(prev => ({
                ...prev,
                ...initialData,
                guardians: initialData.guardians || prev.guardians || []
            }));
            if (initialData.currentStep) {
                setCurrentStep(initialData.currentStep);
            }
        }
    }, [initialData]);

    const updateWizardFormData = useCallback((e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => {
            const newData = {
                ...prev,
                [name]: type === 'checkbox' ? checked : value
            };
            if (onSaveDraft) {
                // Consider debouncing this instead of setTimeout(0)
                setTimeout(() => {
                    onSaveDraft(newData, currentStep);
                }, 0);
            }
            return newData;
        });
    }, [onSaveDraft, currentStep]);

    const handleAddGuardian = (guardian) => {
        setFormData(prev => ({
            ...prev,
            guardians: [...(prev.guardians || []), guardian]
        }));
    };

    const handleRemoveGuardian = (index) => {
        setFormData(prev => ({
            ...prev,
            guardians: (prev.guardians || []).filter((_, i) => i !== index)
        }));
    };

    const handleNext = () => {
        if (currentStep < STEPS.length) {
            const nextStep = currentStep + 1;
            if (currentStep === 5) {
                const autoSaveEvent = new CustomEvent('autoSaveGuardian');
                window.dispatchEvent(autoSaveEvent);
                setTimeout(() => {
                    setFormData(currentFormData => {
                        const invalidGuardians = (currentFormData.guardians || []).filter(g => {
                            return !g.first_name || !g.paternal_surname || !g.dni;
                        });

                        if (invalidGuardians.length > 0) {
                            alert('Datos incompletos en uno o más responsables.');
                            return currentFormData;
                        }

                        Promise.resolve().then(() => {
                            setCurrentStep(nextStep);
                            window.scrollTo(0, 0);
                            if (onSaveDraft) onSaveDraft(currentFormData, nextStep);
                        });

                        return currentFormData;
                    });
                }, 350);
            } else {
                setCurrentStep(nextStep);
                window.scrollTo(0, 0);
                if (onSaveDraft) onSaveDraft(formData, nextStep);
            }
        }
    };

    const handleBack = () => {
        if (currentStep > 1) {
            const prevStep = currentStep - 1;
            setCurrentStep(prevStep);
            if (onSaveDraft) onSaveDraft(formData, prevStep);
        }
    };

    const handleFormSubmit = () => {
        const cleanedGuardians = (formData.guardians || []).filter(g => {
            return (g.first_name?.trim() && g.paternal_surname?.trim() && g.dni?.trim());
        });

        const finalData = { ...formData, guardians: cleanedGuardians };
        if (onSubmit) onSubmit(finalData);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [hiRes, pedRes, classRes] = await Promise.all([
                    api.get('/api/health-insurances'),
                    api.get('/api/pediatricians'),
                    api.get('/api/classrooms')
                ]);
                setMetadata({
                    healthInsurances: hiRes.data || hiRes || [],
                    pediatricians: pedRes.data || pedRes || [],
                    classrooms: classRes.data || classRes || []
                });
            } catch (error) {
                console.error("Error fetching wizard metadata", error);
            }
        };
        fetchData();
    }, []);

    const verifyStudentDni = async (dni) => {
        if (!dni) return null;
        try {
            const data = await api.get(`/api/students?dni=${dni}`);
            const students = data.data || data;
            return (students && students.length > 0) ? students[0] : null;
        } catch (error) { return null; }
    };

    const verifyGuardianDni = async (dni) => {
        if (!dni) return null;
        try {
            const response = await api.get(`/api/guardians?dni=${dni}`);
            const data = response.data || response;
            return (data && data.length > 0) ? data[0] : null;
        } catch (error) { return null; }
    };

    if (isLoading) return <Loading message="Preparando formulario…" />;

    const CurrentStepComponent = STEPS[currentStep - 1].component;

    return (
        <div className="student-wizard">
            <Card className="student-wizard__card">
                <header className="student-wizard__header">
                    <Text variant="h2">{title}</Text>
                    <nav className="student-wizard__stepper" aria-label="Pasos de inscripción">
                        {STEPS.map(step => (
                            <div
                                key={step.id}
                                onClick={() => { if (step.id < currentStep) setCurrentStep(step.id); }}
                                onKeyDown={(e) => {
                                    if ((e.key === 'Enter' || e.key === ' ') && step.id < currentStep) {
                                        setCurrentStep(step.id);
                                    }
                                }}
                                role="button"
                                tabIndex={step.id < currentStep ? 0 : -1}
                                aria-current={step.id === currentStep ? 'step' : undefined}
                                className={`student-wizard__step ${step.id === currentStep ? 'student-wizard__step--active' : ''} ${step.id < currentStep ? 'student-wizard__step--completed student-wizard__step--clickable' : ''}`}
                            >
                                <div className="student-wizard__circle">{step.id}</div>
                                <span className="student-wizard__label">{step.title}</span>
                            </div>
                        ))}
                    </nav>

                    <div className="student-wizard__save-status">
                        {savingStatus === 'saving' && <span className="student-wizard__status--saving">Sincronizando…</span>}
                        {savingStatus === 'saved' && <span className="student-wizard__status--saved">✓ Cambios guardados</span>}
                        {savingStatus === 'error' && <span className="student-wizard__status--error">⚠️ Error de red</span>}
                    </div>
                </header>

                <div className="student-wizard__body">
                    <CurrentStepComponent
                        data={formData}
                        onChange={updateWizardFormData}
                        onAddGuardian={handleAddGuardian}
                        onRemoveGuardian={handleRemoveGuardian}
                        onVerifyGuardian={verifyGuardianDni}
                        onVerifyStudent={verifyStudentDni}
                        healthInsurances={metadata.healthInsurances}
                        pediatricians={metadata.pediatricians}
                        classrooms={metadata.classrooms}
                    />
                </div>

                <footer className="student-wizard__footer">
                    <Button
                        variant="secondary"
                        onClick={handleBack}
                        disabled={currentStep === 1}
                    >
                        Anterior
                    </Button>

                    {currentStep < STEPS.length ? (
                        <Button variant="primary" onClick={handleNext}>
                            Siguiente Paso
                        </Button>
                    ) : (
                        <Button variant="success" onClick={handleFormSubmit}>
                            {initialData?.id ? 'Guardar Cambios' : 'Confirmar e Inscribir'}
                        </Button>
                    )}
                </footer>
            </Card>
        </div>
    );
};

export default StudentWizard;
