import { useState } from 'react';
import Card from '../Atoms/Card';
import Text from '../Atoms/Text';
import Modal from '../Atoms/Modal';
import './DataCardList.css';

const DataCardList = ({
  items,
  title,
  fields,
  onEdit,
  onDelete,
  onAdd,
  onItemSelect,
  renderActions = true,
  itemTitleKey = 'name',
  itemSubtitleKey = null,
  showHeader = true,
}) => {
  const [selectedItem, setSelectedItem] = useState(null);

  const handleCardClick = (item) => {
    if (onItemSelect) {
      onItemSelect(item);
    } else {
      setSelectedItem(item);
    }
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  return (
    <>
      <div className={`data-card-container ${showHeader ? 'data-card-container--with-header' : ''}`}>
        {showHeader && (
          <div className="data-card-header">
            <Text variant="h1">{title}</Text>
          </div>
        )}

        <div className="data-card-list">
          {items && items.map((item, index) => (
            <Card
              key={item.id || index}
              className="data-card-item"
              onClick={() => handleCardClick(item)}
            >
              <div className="data-card-content">
                <div className="data-card-header-row">
                  <div className="data-card-title-section">
                    <Text variant="h3" className="data-card-title">
                      {item[itemTitleKey] || `Ítem ${index + 1}`}
                    </Text>
                    {itemSubtitleKey && (
                      <div className="data-card-subtitle">
                        {item[itemSubtitleKey]}
                      </div>
                    )}
                  </div>

                  <div className="data-card-fields data-card-fields--summary">
                    {fields && fields.slice(0, 3).map((field, idx) => {
                      const value = field.valueFn ? field.valueFn(item) : item[field.key];

                      return (
                        <div key={idx} className="data-card-field">
                          <span className="data-card-field__label">{field.label}:</span>
                          <span className={`data-card-field__value ${field.key === 'status' ? `status-badge status-${(value || 'pendiente').toLowerCase()}` : ''}`}>
                            {value || 'N/A'}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {selectedItem && (
        <Modal
          isOpen={!!selectedItem}
          onClose={closeModal}
          title={`Detalle - ${selectedItem[itemTitleKey] || 'Elemento'}`}
        >
          <div className="data-card-detail-modal">
            <div className="data-card-fields">
              {fields && fields.map((field, idx) => {
                const rawValue = field.valueFn ? field.valueFn(selectedItem) : selectedItem[field.key];
                const value = rawValue || '';

                let renderedValue = value;
                if (field.type === 'phone' && value) {
                  renderedValue = (<a href={`tel:${value}`} className="data-card-link">{value}</a>);
                } else if (field.type === 'email' && value) {
                  renderedValue = (<a href={`mailto:${value}`} className="data-card-link">{value}</a>);
                }

                return (
                  <div key={idx} className="data-card-field">
                    <span className="data-card-field__label">{field.label}:</span>
                    <span className="data-card-field__value">{renderedValue || 'N/A'}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

export default DataCardList;