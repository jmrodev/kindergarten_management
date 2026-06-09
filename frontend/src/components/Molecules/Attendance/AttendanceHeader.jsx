import React from 'react';
import Text from '../../Atoms/Text';
import Button from '../../Atoms/Button';

const AttendanceHeader = ({
    viewMode,
    reportType,
    onToggleViewMode,
    onSave,
    hasChanges,
    saving,
    setReportType
}) => {
    return (
        <div className="desktop-attendance__header">
            <Text variant="h1">Asistencia</Text>

            <div className="desktop-attendance__actions">
                <Button
                    variant={viewMode === 'register' && reportType === 'daily' ? 'secondary' : 'primary'}
                    onClick={() => {
                        if (reportType !== 'daily' || viewMode === 'view') {
                            setReportType('daily');
                            if (viewMode !== 'register') onToggleViewMode();
                        } else {
                            onToggleViewMode();
                        }
                    }}
                >
                    {viewMode === 'register' && reportType === 'daily' ? 'Ver Registradas' : 'Registrar Asistencia'}
                </Button>
                {viewMode === 'register' && reportType === 'daily' && (
                    <Button
                        variant="primary"
                        onClick={onSave}
                        disabled={!hasChanges || saving}
                    >
                        {saving ? 'Guardando...' : 'Guardar Todo'}
                    </Button>
                )}
            </div>
        </div>
    );
};

export default AttendanceHeader;
