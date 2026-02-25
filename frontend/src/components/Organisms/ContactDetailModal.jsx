import React from 'react';
import Modal from '../Atoms/Modal';
import Text from '../Atoms/Text';
import './ContactDetailModal.css';

const ContactDetailModal = ({ contact, isOpen, onClose }) => {
    if (!contact) return null;

    const fullName = `${contact.first_name || ''} ${contact.middle_name_optional || ''} ${contact.paternal_surname || ''} ${contact.maternal_surname || ''}`.replace(/\s+/g, ' ').trim();

    const address = contact.street
        ? `${contact.street} ${contact.number || ''}, ${contact.city || ''} ${contact.provincia ? `(${contact.provincia})` : ''}`
        : null;

    const initials = (contact.first_name?.[0] || '') + (contact.paternal_surname?.[0] || '');

    return (
        <Modal isOpen={isOpen} onClose={onClose} title="Detalles del Contacto" size="md">
            <div className="contact-detail-modal">
                <header className="contact-detail-modal__header">
                    <div className="contact-detail-modal__avatar">
                        {initials}
                    </div>
                    <Text variant="h2" className="contact-detail-modal__name">{fullName}</Text>
                    <span className="badge badge--primary contact-detail-modal__role">
                        {contact.role_name}
                    </span>
                </header>

                <div className="contact-detail-modal__content">
                    <section className="contact-detail-modal__section">
                        <Text variant="h3" className="contact-detail-modal__section-title">Información de Contacto</Text>
                        <div className="contact-detail-modal__info-list">
                            <div className="contact-detail-modal__row">
                                <span className="contact-detail-modal__icon-wrap">📧</span>
                                <div className="contact-detail-modal__field">
                                    <div className="contact-detail-modal__label">Email</div>
                                    <div className="contact-detail-modal__value">
                                        {contact.email ? <a href={`mailto:${contact.email}`} className="link">{contact.email}</a> : '—'}
                                    </div>
                                </div>
                            </div>

                            {contact.email_optional && (
                                <div className="contact-detail-modal__row">
                                    <span className="contact-detail-modal__icon-wrap">✉️</span>
                                    <div className="contact-detail-modal__field">
                                        <div className="contact-detail-modal__label">Email Secundario</div>
                                        <div className="contact-detail-modal__value">
                                            <a href={`mailto:${contact.email_optional}`} className="link">{contact.email_optional}</a>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <div className="contact-detail-modal__row">
                                <span className="contact-detail-modal__icon-wrap">📞</span>
                                <div className="contact-detail-modal__field">
                                    <div className="contact-detail-modal__label">Teléfono</div>
                                    <div className="contact-detail-modal__value">
                                        {contact.phone ? <a href={`tel:${contact.phone}`} className="link-inherit">{contact.phone}</a> : '—'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="contact-detail-modal__section">
                        <Text variant="h3" className="contact-detail-modal__section-title">Datos Laborales y Personales</Text>
                        <div className="contact-detail-modal__info-list">
                            <div className="contact-detail-modal__row">
                                <span className="contact-detail-modal__icon-wrap">🆔</span>
                                <div className="contact-detail-modal__field">
                                    <div className="contact-detail-modal__label">DNI</div>
                                    <div className="contact-detail-modal__value">{contact.dni || '—'}</div>
                                </div>
                            </div>

                            <div className="contact-detail-modal__row">
                                <span className="contact-detail-modal__icon-wrap">🏫</span>
                                <div className="contact-detail-modal__field">
                                    <div className="contact-detail-modal__label">Sala Asignada</div>
                                    <div className="contact-detail-modal__value">{contact.classroom_name || 'Sin asignar'}</div>
                                </div>
                            </div>

                            <div className="contact-detail-modal__row">
                                <span className="contact-detail-modal__icon-wrap">📍</span>
                                <div className="contact-detail-modal__field">
                                    <div className="contact-detail-modal__label">Dirección</div>
                                    <div className="contact-detail-modal__value">{address || 'No registrada'}</div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </Modal>
    );
};

export default ContactDetailModal;
