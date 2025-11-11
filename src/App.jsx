import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [selectedCar, setSelectedCar] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cars = [
    {
      id: 1,
      name: 'Toyota Corolla',
      type: 'Sedan',
      price: 120,
      image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=500&q=80',
      features: ['Ar Condicionado', 'GPS', 'Automático']
    },
    {
      id: 2,
      name: 'Honda Civic',
      type: 'Sedan',
      price: 130,
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&q=80',
      features: ['Automático', 'Bluetooth', '5 Lugares']
    },
    {
      id: 3,
      name: 'Ford Mustang',
      type: 'Esportivo',
      price: 250,
      image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&q=80',
      features: ['Conversível', 'Potente', '2 Portas']
    },
    {
      id: 4,
      name: 'Jeep Compass',
      type: 'SUV',
      price: 180,
      image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=500&q=80',
      features: ['4x4', 'Espaçoso', '7 Lugares']
    },
    {
      id: 5,
      name: 'Fiat Argo',
      type: 'Hatch',
      price: 90,
      image: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?w=500&q=80',
      features: ['Econômico', 'Compacto', '5 Portas']
    },
    {
      id: 6,
      name: 'BMW X1',
      type: 'SUV Premium',
      price: 300,
      image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&q=80',
      features: ['Luxo', 'Teto Solar', 'Assistente']
    }
  ];

  const handleRentCar = (car) => {
    setSelectedCar(car);
  };

  const handleCloseModal = () => {
    setSelectedCar(null);
  };

  const handleSubmitRental = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const rentalData = {
      name: formData.get('name'),
      email: formData.get('email'),
      startDate: formData.get('startDate'),
      endDate: formData.get('endDate')
    };

    if (rentalData.name && rentalData.email && rentalData.startDate && rentalData.endDate) {
      alert(`Reserva confirmada!\n\nVeículo: ${selectedCar.name}\nCliente: ${rentalData.name}\nPeríodo: ${rentalData.startDate} até ${rentalData.endDate}`);
      handleCloseModal();
    }
  };

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <h1 className="logo">JM Locações</h1>
            <button 
              className="mobile-menu-button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
              <button onClick={() => scrollToSection('home')}>Início</button>
              <button onClick={() => scrollToSection('cars')}>Veículos</button>
              <button onClick={() => scrollToSection('features')}>Vantagens</button>
              <button onClick={() => scrollToSection('contact')}>Contato</button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Aluguel de Veículos</h1>
            <p>Encontre o carro perfeito para sua próxima aventura</p>
            <div className="hero-buttons">
              <button 
                className="cta-button primary"
                onClick={() => scrollToSection('cars')}
              >
                Ver Veículos
              </button>
              <button className="cta-button secondary">
                Fale Conosco
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Cars Section */}
      <section id="cars" className="cars-section">
        <div className="container">
          <div className="section-header">
            <h2>Nossa Frota</h2>
            <p>Escolha entre nossos veículos</p>
          </div>
          <div className="cars-grid">
            {cars.map(car => (
              <div key={car.id} className="car-card">
                <div className="car-image-container">
                  <img 
                    src={car.image} 
                    alt={car.name}
                    loading="lazy"
                  />
                  <div className="car-badge">{car.type}</div>
                </div>
                <div className="car-info">
                  <h3>{car.name}</h3>
                  <div className="car-features">
                    {car.features.map((feature, index) => (
                      <span key={index} className="feature-tag">
                        {feature}
                      </span>
                    ))}
                  </div>
                  <div className="car-footer">
                    <div className="price-section">
                      <span className="car-price">R$ {car.price}</span>
                      <span className="price-label">/dia</span>
                    </div>
                    <button 
                      className="rent-button"
                      onClick={() => handleRentCar(car)}
                    >
                      Alugar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Vantagens</h2>
            <p>Por que escolher a JM Locações?</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">●</div>
              <h3>Frota Diversificada</h3>
              <p>Carros para todos os gostos</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">●</div>
              <h3>Pagamento Fácil</h3>
              <p>Diversas formas de pagamento</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">●</div>
              <h3>Seguro Incluso</h3>
              <p>Proteção completa</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">●</div>
              <h3>Atendimento Rápido</h3>
              <p>Processo ágil</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="container">
          <div className="section-header">
            <h2>Contato</h2>
            <p>Entre em contato conosco</p>
          </div>
          <div className="contact-info">
            <div className="contact-item">
              <strong>Telefone:</strong>
              <span>(11) 9999-9999</span>
            </div>
            <div className="contact-item">
              <strong>Email:</strong>
              <span>contato@jmlocacoes.com</span>
            </div>
            <div className="contact-item">
              <strong>Horário:</strong>
              <span>Seg - Sex: 8h às 18h</span>
            </div>
          </div>
        </div>
      </section>

      {/* Rental Modal */}
      {selectedCar && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Alugar {selectedCar.name}</h2>
              <button className="close-button" onClick={handleCloseModal}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmitRental} className="rental-form">
              <div className="form-group">
                <label>Nome Completo</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Digite seu nome"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="seu@email.com"
                  required
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Data de Início</label>
                  <input
                    type="date"
                    name="startDate"
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Data de Término</label>
                  <input
                    type="date"
                    name="endDate"
                    required
                  />
                </div>
              </div>
              <div className="rental-summary">
                <h4>Resumo</h4>
                <div className="summary-item">
                  <span>Veículo:</span>
                  <span>{selectedCar.name}</span>
                </div>
                <div className="summary-item">
                  <span>Preço/dia:</span>
                  <span>R$ {selectedCar.price}</span>
                </div>
              </div>
              <button type="submit" className="submit-button">
                Confirmar Reserva
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 JM Locações. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;