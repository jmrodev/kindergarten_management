import { useState, useEffect, useCallback } from 'react';
import Text from '../components/Atoms/Text';
import Input from '../components/Atoms/Input';
import Loading from '../components/Atoms/Loading';
import Card from '../components/Atoms/Card';
import usersService from '../services/usersService';
import Pagination from '../components/Atoms/Pagination';
import ContactDetailModal from '../components/Organisms/ContactDetailModal';
import './Contacts.css';

const Contacts = () => {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [limit] = useState(12);
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');
    const [selectedContact, setSelectedContact] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(searchTerm);
            setPage(1);
        }, 500);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const loadContacts = useCallback(async () => {
        try {
            setLoading(true);
            const response = await usersService.getDirectory({ page, limit, search: debouncedSearch });

            if (response.data) {
                setContacts(response.data);
                if (response.meta) setTotalPages(response.meta.totalPages);
            } else if (Array.isArray(response)) {
                setContacts(response);
            }
        } catch (err) {
            console.error("Error loading contacts", err);
        } finally {
            setLoading(false);
        }
    }, [page, limit, debouncedSearch]);

    useEffect(() => {
        loadContacts();
    }, [loadContacts]);

    const handleCardClick = (person) => {
        setSelectedContact(person);
        setIsModalOpen(true);
    };

    return (
        <div className="contacts-page">
            <div className="contacts__container">
                <header className="contacts__header">
                    <Text variant="h1">Directorio de Contactos</Text>
                    <Input
                        type="text"
                        placeholder="Buscar por nombre, email o rol..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="contacts__search"
                    />
                </header>

                {loading ? (
                    <Loading message="Cargando directorio..." />
                ) : (
                    <>
                        <div className="contacts__grid">
                            {contacts.map(person => (
                                <Card
                                    key={person.id}
                                    className="contact-card"
                                    onClick={() => handleCardClick(person)}
                                >
                                    <div className="contact-card__header">
                                        <p className="contact-card__name">
                                            {person.first_name} {person.paternal_surname}
                                        </p>
                                    </div>

                                    <span className="contact-card__role">{person.role_name}</span>

                                    <div className="contact-card__details">
                                        {person.email && (
                                            <div className="contact-card__row">
                                                <span className="contact-card__icon" role="img" aria-label="email">📧</span>
                                                <span className="contact-card__email">{person.email}</span>
                                            </div>
                                        )}
                                        {person.phone && (
                                            <div className="contact-card__row">
                                                <span className="contact-card__icon" role="img" aria-label="teléfono">📞</span>
                                                <span className="contact-card__phone">{person.phone}</span>
                                            </div>
                                        )}
                                        {person.classroom_name && (
                                            <div className="contact-card__row">
                                                <span className="contact-card__icon" role="img" aria-label="sala">🏫</span>
                                                <span className="contact-card__classroom">{person.classroom_name}</span>
                                            </div>
                                        )}
                                    </div>
                                </Card>
                            ))}
                        </div>

                        {contacts.length === 0 && (
                            <div className="contacts__empty">
                                <Text color="tertiary">No se encontraron contactos con ese criterio de búsqueda.</Text>
                            </div>
                        )}

                        {totalPages > 1 && (
                            <div className="contacts__pagination">
                                <Pagination
                                    currentPage={page}
                                    totalPages={totalPages}
                                    onPageChange={setPage}
                                />
                            </div>
                        )}
                    </>
                )}
            </div>

            <ContactDetailModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                contact={selectedContact}
            />
        </div>
    );
};

export default Contacts;
